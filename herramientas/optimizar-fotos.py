#!/usr/bin/env python3
"""Genera versiones livianas de las fotos de img/ para que la web cargue rápido.

Uso (desde la carpeta del repo):  python3 herramientas/optimizar-fotos.py

Por cada foto img/<nombre>.webp crea img/opt/<slug>-<ancho>.webp en varios anchos
(320, 480, 800, 1200, 1600; nunca más grande que la original) y una vista previa
borrosa diminuta. Escribe img-tamanos.js, que la web usa para elegir el tamaño justo.
Las fotos que no estén en ese archivo se siguen mostrando como antes (no se rompe nada).
Requiere Pillow:  pip install pillow
"""
import base64, io, json, os, re, sys, unicodedata
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, 'img')
OUT = os.path.join(IMG, 'opt')
WIDTHS = [320, 480, 800, 1200, 1600]
EXTRA = {'logo.webp': [160]}  # el logo se ve chiquito en el encabezado
SKIP = {'favicon.png', 'og-logo.jpg', 'logo_original_a4.webp',
        'Logo Yerbazo en alta sin fondo.webp', 'Palabra Yerbazo aplicable en alta.webp'}

def slug(s):
    s = unicodedata.normalize('NFD', s).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')

def main():
    os.makedirs(OUT, exist_ok=True)
    manifest, keep = {}, set()
    for name in sorted(os.listdir(IMG)):
        path = os.path.join(IMG, name)
        if name in SKIP or not os.path.isfile(path) or not name.lower().endswith('.webp'):
            continue
        im = ImageOps.exif_transpose(Image.open(path))
        alpha = im.mode in ('RGBA', 'LA') or 'transparency' in im.info
        im = im.convert('RGBA' if alpha else 'RGB')
        W, H = im.size
        s = slug(name[:-5])
        widths = [w for w in EXTRA.get(name, []) + WIDTHS if w < W * 0.92]
        for w in widths:
            fn = '%s-%d.webp' % (s, w)
            keep.add(fn)
            dst = os.path.join(OUT, fn)
            if os.path.exists(dst) and os.path.getmtime(dst) >= os.path.getmtime(path):
                continue
            h = round(H * w / W)
            im.resize((w, h), Image.LANCZOS).save(dst, 'WEBP', quality=82 if w >= 800 else 80, method=6)
        # vista previa borrosa (~200 bytes)
        tiny = im.resize((12, max(1, round(H * 12 / W))), Image.LANCZOS)
        b = io.BytesIO(); tiny.save(b, 'WEBP', quality=40)
        entry = {'s': s, 'w': widths, 'W': W, 'H': H,
                 'b': 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()}
        manifest['img/' + name] = entry
    for fn in os.listdir(OUT):
        if fn not in keep:
            os.remove(os.path.join(OUT, fn))
    js = ('/* Generado por herramientas/optimizar-fotos.py. No editar a mano. */\n'
          'window.YERBAZO_IMG = ' + json.dumps(manifest, ensure_ascii=False, separators=(',', ':')) + ';\n')
    with open(os.path.join(ROOT, 'img-tamanos.js'), 'w', encoding='utf-8') as f:
        f.write(js)
    print('%d fotos, %d archivos en img/opt' % (len(manifest), len(keep)))

if __name__ == '__main__':
    sys.exit(main())
