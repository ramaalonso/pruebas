/* =========================================================
   YERBAZO · Página de detalle de producto
   - Cada producto tiene su link: ?producto=<nombre>&v=<formato/color>
     (funciona en cualquier hosting, sin reglas del servidor)
   - Galería con swipe, miniaturas, flechas y teclado
   - Visor a pantalla completa con zoom (rueda, clic, pellizco,
     doble toque) y arrastre
   Se carga después de app.js y mejoras.js y reemplaza la ficha
   emergente (openProductModal) por esta página.
   ========================================================= */
(function () {
  'use strict';

  // Navegadores viejos (iPhone con iOS 14 o anterior, Chrome < 88) no entienden
  // aspect-ratio: con esta clase producto.css usa otra forma de dar la proporción.
  try {
    if (!(window.CSS && CSS.supports && CSS.supports('aspect-ratio', '1 / 1'))) document.documentElement.className += ' no-ar';
  } catch (e) { document.documentElement.className += ' no-ar'; }

  var PARAM = 'producto';
  var WA = '5491134863026';
  var cloudDone = false;
  var current = null;        // { g, p, imgs, idx }
  var listScrollY = 0;
  var pdpEl = null;

  /* ---------- Utilidades ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function money(n) { return '$' + Number(n || 0).toLocaleString('es-AR'); }
  function priceOf(p) { return (p.isSale && p.salePrice > 0) ? p.salePrice : p.price; }
  function slugify(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'producto';
  }
  // Las fotos vienen achicadas. Para la ficha pedimos el tamaño que haga falta:
  // window.yzImg (mejoras.js) sabe qué versiones hay en img/opt.
  function Y() { return window.yzImg; }
  function sized(url, w) {
    if (typeof url !== 'string') return url;
    if (Y()) return Y().at(url, w);
    if (/wsrv\.nl/.test(url)) return url.replace(/([?&])w=\d+/, '$1w=' + w);
    return url;
  }
  function original(url) {
    if (typeof url !== 'string') return url;
    if (Y()) return Y().full(url);
    var m = url.match(/wsrv\.nl\/\?url=([^&]+)/);
    return m ? decodeURIComponent(m[1]) : url;
  }
  // Para el visor: la versión de 1600 px (rápida y nítida a pantalla completa).
  // La original se pide recién cuando la persona hace zoom.
  function big(url) { return sized(url, 1600); }
  function blurOf(url) { var r = Y() && Y().lookup(url); return r ? r.e.b : ''; }
  var FALLBACK = 'img/logo.webp';

  function groups() { return buildProductGroups(PRODUCTS); }

  // Nombre único por grupo para la URL
  function slugMap() {
    var map = {}, used = {};
    groups().forEach(function (g) {
      var base = slugify(g.baseTitle);
      var s = base, i = 2;
      while (used[s]) { s = base + '-' + (i++); }
      used[s] = true;
      map[s] = g;
      g.__slug = s;
    });
    return map;
  }
  function slugForGroup(g) {
    var map = slugMap();
    for (var k in map) { if (map[k].groupKey === g.groupKey) return k; }
    return slugify(g.baseTitle);
  }
  function findById(id) {
    var p = PRODUCTS.find(function (x) { return String(x.id) === String(id); });
    if (!p) return null;
    var key = getProductGroupKey(p);
    var g = groups().find(function (x) { return x.groupKey === key; });
    return g ? { g: g, p: p } : null;
  }
  function variantKeyOf(g, p) {
    if (!g.isYerba && !g.isColorGroup) return 'single';
    for (var k in g.variants) { if (g.variants[k] && g.variants[k].id === p.id) return k; }
    return getVariantSizeKey(p);
  }
  function categoryLabel(g, p) {
    if (g.isYerba) return { key: 'yerbas', label: 'Yerbas' };
    var c = p.category;
    var labels = { yerberas: 'Yerberas', mates: 'Mates', bombillas: 'Bombillas', materas: 'Materas', accesorios: 'Accesorios', otros: 'Accesorios' };
    return { key: c === 'otros' ? 'accesorios' : c, label: labels[c] || 'Accesorios' };
  }
  function imagesOf(p) {
    var list = (Array.isArray(p.images) && p.images.length ? p.images : (p.image ? [p.image] : []))
      .filter(function (u) { return typeof u === 'string' && u.trim(); });
    var seen = {};
    list = list.filter(function (u) { if (seen[u]) return false; seen[u] = true; return true; });
    return list.length ? list : [FALLBACK];
  }
  function isFallbackImg(u) { var d = String(u); try { d = decodeURIComponent(d); } catch (e) {} return /img\/(opt\/)?logo(-\d+)?\.webp/.test(d); }

  /* ---------- Rutas ---------- */
  function readRoute() {
    var q = new URLSearchParams(window.location.search);
    var s = q.get(PARAM);
    return s ? { slug: s, v: q.get('v') } : null;
  }
  function listUrl(hash) {
    return window.location.pathname + (hash || '');
  }
  function productUrl(slug, v) {
    return window.location.pathname + '?' + PARAM + '=' + encodeURIComponent(slug) + (v ? '&v=' + encodeURIComponent(v) : '');
  }
  function resolve(route) {
    var map = slugMap();
    var g = map[route.slug];
    if (!g && /^\d+$/.test(route.slug)) { var f = findById(route.slug); if (f) g = f.g; }
    if (!g) return null;
    var p = (route.v && g.variants[route.v]) ? g.variants[route.v] : getActiveVariantForGroup(g);
    return { g: g, p: p };
  }

  // Abrir la ficha desde cualquier lugar de la tienda
  function goToProduct(id) {
    var f = findById(id);
    if (!f) return;
    var slug = slugForGroup(f.g);
    var vKey = variantKeyOf(f.g, f.p);
    var def = getActiveVariantForGroup(f.g);
    var v = (vKey !== 'single' && def && def.id !== f.p.id) ? vKey : null;
    var fromPdp = !!readRoute();
    if (!fromPdp) {
      listScrollY = window.scrollY;
      try { history.replaceState(Object.assign({}, history.state || {}, { scrollY: listScrollY }), ''); } catch (e) {}
    }
    history.pushState({ pdp: slug, fromList: !fromPdp || !!(history.state && history.state.fromList), scrollY: listScrollY }, '', productUrl(slug, v));
    if (typeof closeCartDrawer === 'function') closeCartDrawer();
    route(true);
  }
  window.openProductPage = goToProduct;
  window.openProductModal = function (id) { goToProduct(id); };

  function backToList() {
    if (history.state && history.state.fromList) { history.back(); return; }
    history.pushState({ scrollY: 0 }, '', listUrl('#products'));
    route();
    var sec = document.getElementById('products');
    if (sec) sec.scrollIntoView();
  }
  window.pdpBack = backToList;

  /* ---------- Vista ---------- */
  function ensureView() {
    if (pdpEl) return pdpEl;
    pdpEl = document.createElement('section');
    pdpEl.id = 'product-page';
    pdpEl.className = 'pdp';
    pdpEl.setAttribute('aria-live', 'polite');
    pdpEl.hidden = true;
    var hero = document.getElementById('hero');
    if (hero && hero.parentNode) hero.parentNode.insertBefore(pdpEl, hero);
    else document.body.appendChild(pdpEl);
    return pdpEl;
  }

  var baseTitle = document.title;

  // Dirección oficial de cada ficha para Google: /producto/<nombre>/ si existe
  // (lista en paginas-producto.js), y si no, la propia ficha.
  function setCanonical(slug) {
    var base = 'https://yerbazo.com.ar/';
    var paginas = window.YERBAZO_PAGINAS || [];
    var href = !slug ? base : (paginas.indexOf(slug) >= 0 ? base + 'producto/' + slug + '/' : base + '?' + PARAM + '=' + encodeURIComponent(slug));
    var l = document.querySelector('link[rel="canonical"]');
    if (!l) { l = document.createElement('link'); l.rel = 'canonical'; document.head.appendChild(l); }
    l.href = href;
  }

  function route(isNew) {
    var r = readRoute();
    setCanonical(r && r.slug);
    var el = ensureView();
    if (!r) {
      if (!el.hidden) {
        el.hidden = true;
        document.body.classList.remove('pdp-open');
        document.title = baseTitle;
        current = null;
        var y = (history.state && typeof history.state.scrollY === 'number') ? history.state.scrollY : listScrollY;
        requestAnimationFrame(function () { window.scrollTo(0, y); });
      }
      return;
    }
    var found = resolve(r);
    var hd = document.getElementById('main-header');
    if (hd) document.documentElement.style.setProperty('--pdp-top', (hd.offsetHeight + 16) + 'px');
    document.body.classList.add('pdp-open');
    el.hidden = false;
    if (!found) {
      if (!cloudDone) { renderSkeleton(); }
      else { renderNotFound(); }
    } else {
      var same = current && current.g.groupKey === found.g.groupKey;
      render(found.g, found.p, same && !isNew);
    }
    if (isNew || !same) window.scrollTo(0, 0);
  }

  function renderSkeleton() {
    pdpEl.innerHTML =
      '<div class="pdp-wrap"><div class="pdp-grid">' +
      '<div class="pdp-gallery"><div class="pdp-main skel"></div></div>' +
      '<div class="pdp-info"><div class="skel skel-line w40"></div><div class="skel skel-line w80 tall"></div>' +
      '<div class="skel skel-line w30"></div><div class="skel skel-line w100"></div><div class="skel skel-line w90"></div></div>' +
      '</div></div>';
    document.title = 'Cargando… | YERBAZO';
  }

  function renderNotFound() {
    current = null;
    document.title = 'Producto no encontrado | YERBAZO';
    pdpEl.innerHTML =
      '<div class="pdp-wrap pdp-404">' +
      '<div class="pdp-404-icon" aria-hidden="true">🧉</div>' +
      '<h1>No encontramos este producto</h1>' +
      '<p>Puede que ya no esté a la venta o que el link esté incompleto.</p>' +
      '<div class="pdp-404-actions">' +
      '<button type="button" class="btn btn-dark" onclick="pdpBack()">Ver todos los productos</button>' +
      '<a class="btn btn-outline" href="https://wa.me/' + WA + '" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> Consultar por WhatsApp</a>' +
      '</div></div>';
    var h = pdpEl.querySelector('h1'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  }

  function stockHtml(p) {
    if (p.stockStatus === 'sinstock') return '<span class="pdp-stock out"><i class="fa-solid fa-ban"></i> Sin stock</span>';
    if (p.stockStatus === 'ultimas' || (p.isUrgent && !p.stockStatus)) return '<span class="pdp-stock low"><i class="fa-solid fa-fire"></i> Últimas unidades</span>';
    return '<span class="pdp-stock ok"><i class="fa-solid fa-circle-check"></i> En stock</span>';
  }

  function priceHtml(p) {
    var sale = p.isSale && p.salePrice > 0;
    if (!p.price && !sale) return '<div class="pdp-price"><span class="pdp-price-now">Consultar precio</span></div>';
    return '<div class="pdp-price">' +
      (sale ? '<s class="pdp-price-old">' + money(p.price) + '</s>' : '') +
      '<span class="pdp-price-now' + (sale ? ' is-sale' : '') + '">' + money(priceOf(p)) + '</span>' +
      (sale ? '<span class="pdp-sale-tag">Oferta</span>' : '') +
      '</div>';
  }

  function variantsHtml(g, p) {
    if (!g.isYerba && !g.isColorGroup) return '';
    var active = variantKeyOf(g, p);
    var label = g.isColorGroup ? 'Color' : 'Formato';
    var meta = g.variantMeta || {};
    var activeLabel = (meta[active] && meta[active].label) || active;
    return '<div class="pdp-opt"><span class="pdp-opt-label">' + label + ': <strong>' + esc(activeLabel) + '</strong></span>' +
      '<div class="pdp-variants" role="radiogroup" aria-label="' + label + '">' +
      g.availableSizes.map(function (k) {
        var v = g.variants[k]; if (!v) return '';
        var m = meta[k] || { label: k };
        var out = v.stockStatus === 'sinstock';
        var dot = g.isColorGroup ? '<span class="pdp-swatch" style="background:' + esc(m.hex || '#ccc') + '"></span>' : '';
        return '<button type="button" role="radio" aria-checked="' + (k === active) + '" class="pdp-variant' + (k === active ? ' active' : '') + (out ? ' is-out' : '') + '" data-v="' + esc(k) + '">' +
          dot + esc(m.label) + (g.isYerba ? '<small>' + money(priceOf(v)) + '</small>' : '') + (out ? '<small>Sin stock</small>' : '') + '</button>';
      }).join('') + '</div></div>';
  }

  function slideHtml(u, i, name, n) {
    var fb = isFallbackImg(u);
    var src = sized(u, 1200);
    var set = fb ? '' : (Y() ? Y().srcset(u) : '');
    var srcset = set ? ' srcset="' + esc(set) + '" sizes="(max-width: 900px) 100vw, 560px"' : '';
    var lq = fb ? '' : blurOf(u);
    return '<div class="pdp-slide' + (fb ? ' is-fallback' : '') + '" role="group" aria-roledescription="foto" aria-label="Foto ' + (i + 1) + ' de ' + n + '" data-idx="' + i + '">' +
      (lq ? '<span class="pdp-lqip" aria-hidden="true" style="background-image:url(\'' + lq + '\')"></span>' : '') +
      '<img src="' + esc(src) + '"' + srcset + ' alt="' + esc(name) + (n > 1 ? ' – foto ' + (i + 1) : '') + '" ' + (i === 0 ? 'fetchpriority="high"' : 'loading="lazy"') +
      ' decoding="async" draggable="false" onload="this.parentNode.classList.add(\'loaded\')" onerror="pdpImgError(this)">' +
      '</div>';
  }

  window.pdpImgError = function (img) {
    img.onerror = null;
    img.removeAttribute('srcset');
    img.src = FALLBACK;
    img.parentNode.classList.add('is-fallback', 'loaded');
  };

  function relatedHtml(g, p) {
    var cat = categoryLabel(g, p).key;
    var list = groups().filter(function (x) {
      if (x.groupKey === g.groupKey) return false;
      var v = getActiveVariantForGroup(x);
      if (!v) return false;
      return categoryLabel(x, v).key === cat;
    });
    if (list.length < 2) {
      list = groups().filter(function (x) { return x.groupKey !== g.groupKey && getActiveVariantForGroup(x); });
    }
    list.sort(function (a, b) {
      var sa = getActiveVariantForGroup(a).stockStatus === 'sinstock' ? 1 : 0;
      var sb = getActiveVariantForGroup(b).stockStatus === 'sinstock' ? 1 : 0;
      return sa - sb;
    });
    list = list.slice(0, 4);
    if (!list.length) return '';
    return '<div class="pdp-related"><h2>También te puede gustar</h2><div class="pdp-related-row">' +
      list.map(function (x) {
        var v = getActiveVariantForGroup(x);
        var img = imagesOf(v)[0];
        return '<button type="button" class="pdp-rel-card" data-pdp-id="' + v.id + '" aria-label="Ver ' + esc(x.baseTitle) + '">' +
          '<span class="pdp-rel-img"><img src="' + esc(sized(img, 480)) + '"' + (Y() ? Y().attrs(img, '(max-width: 600px) 45vw, 220px', { maxW: 480 }) : '') + ' alt="' + esc(x.baseTitle) + '" loading="lazy" decoding="async" onerror="handleProductImgError(this)"></span>' +
          '<span class="pdp-rel-name">' + esc(x.baseTitle) + '</span>' +
          '<span class="pdp-rel-price">' + money(priceOf(v)) + '</span></button>';
      }).join('') + '</div></div>';
  }

  /* Cartel discreto en la ficha de los mates: cada pieza natural es distinta */
  function unicoHtml(p) {
    var txt = ((p.title || '') + ' ' + (p.fullDesc || '') + ' ' + (p.shortDesc || '')).toLowerCase();
    var madera = /madera|algarrobo|palo santo/.test(txt) && !/calabaza/.test(txt);
    var cuerpo = madera
      ? 'Está hecho en madera natural, y cada pieza tiene su propia veta y color. Por eso el tuyo es único y puede variar un poco respecto de la foto.'
      : 'La calabaza es un fruto y cada una crece a su manera. Por eso cada mate tiene su propia forma, veta y color: el tuyo es único y puede variar un poco respecto de la foto.';
    return '<aside class="mate-unico">' +
      '<i class="fa-solid fa-seedling" aria-hidden="true"></i>' +
      '<div><strong>No hay dos mates iguales</strong><p>' + cuerpo + '</p></div>' +
    '</aside>';
  }

  function render(g, p, keepGallery) {
    var name = (g.isYerba || g.isColorGroup) ? g.baseTitle : (p.title || g.baseTitle || 'Producto');
    var imgs = imagesOf(p);
    var n = imgs.length;
    var cat = categoryLabel(g, p);
    var desc = p.fullDesc || p.shortDesc || '';
    var out = p.stockStatus === 'sinstock';
    var vKey = variantKeyOf(g, p);
    var vLabel = (g.variantMeta && g.variantMeta[vKey] && g.variantMeta[vKey].label) || '';
    var waText = encodeURIComponent('¡Hola Yerbazo! Tengo una consulta sobre ' + name + (vLabel ? ' (' + vLabel + ')' : '') + ' 🧉');
    var prevIdx = (keepGallery && current && current.imgs.join('|') === imgs.join('|')) ? current.idx : 0;
    current = { g: g, p: p, imgs: imgs, idx: prevIdx };
    window.__pdpQty = 1;
    document.title = name + (vLabel ? ' ' + vLabel : '') + ' | YERBAZO';

    pdpEl.innerHTML =
      '<div class="pdp-wrap">' +
      '<nav class="pdp-crumbs" aria-label="Ruta">' +
        '<button type="button" class="pdp-back" onclick="pdpBack()" aria-label="Volver a la tienda"><i class="fa-solid fa-arrow-left"></i> Volver</button>' +
        '<span class="pdp-crumb-trail"><a href="' + esc(listUrl('#products')) + '" data-pdp-list="all">Tienda</a> / ' +
        '<a href="' + esc(listUrl('#products')) + '" data-pdp-list="' + esc(cat.key) + '">' + esc(cat.label) + '</a> / <span aria-current="page">' + esc(name) + '</span></span>' +
      '</nav>' +
      '<div class="pdp-grid">' +
        '<div class="pdp-gallery' + (n > 1 ? ' has-thumbs' : '') + '">' +
          (n > 1 ? '<div class="pdp-thumbs" role="tablist" aria-label="Fotos">' + imgs.map(function (u, i) {
            return '<button type="button" role="tab" class="pdp-thumb' + (i === prevIdx ? ' active' : '') + '" aria-selected="' + (i === prevIdx) + '" aria-label="Ver foto ' + (i + 1) + '" data-go="' + i + '"><img src="' + esc(sized(u, 160)) + '" alt="" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=\'' + FALLBACK + '\'"></button>';
          }).join('') + '</div>' : '') +
          '<div class="pdp-main">' +
            '<div class="pdp-track" tabindex="0" aria-label="Fotos de ' + esc(name) + '. Usá las flechas para cambiar y Enter para ampliar.">' +
              imgs.map(function (u, i) { return slideHtml(u, i, name, n); }).join('') +
            '</div>' +
            (n > 1 ? '<button type="button" class="pdp-arrow prev" aria-label="Foto anterior"><i class="fa-solid fa-chevron-left"></i></button>' +
                     '<button type="button" class="pdp-arrow next" aria-label="Foto siguiente"><i class="fa-solid fa-chevron-right"></i></button>' : '') +
            '<button type="button" class="pdp-expand" aria-label="Ver foto en pantalla completa"><i class="fa-solid fa-expand"></i></button>' +
            (n > 1 ? '<div class="pdp-dots" aria-hidden="true">' + imgs.map(function (_, i) { return '<span class="' + (i === prevIdx ? 'active' : '') + '"></span>'; }).join('') + '</div>' : '') +
            (p.stockStatus === 'sinstock' || (p.isSale && p.salePrice > 0) ? '<span class="pdp-flag ' + (out ? 'out' : 'sale') + '">' + (out ? 'Sin stock' : 'Oferta') + '</span>' : '') +
          '</div>' +
        '</div>' +
        '<div class="pdp-info">' +
          '<span class="pdp-cat">' + esc(cat.label) + '</span>' +
          '<h1 class="pdp-title" tabindex="-1">' + esc(name) + '</h1>' +
          priceHtml(p) +
          stockHtml(p) +
          variantsHtml(g, p) +
          (out ? '' :
          '<div class="pdp-buy">' +
            '<div class="pdp-qty" role="group" aria-label="Cantidad">' +
              '<button type="button" data-qty="-1" aria-label="Restar uno">−</button>' +
              '<output aria-live="polite">1</output>' +
              '<button type="button" data-qty="1" aria-label="Sumar uno">+</button>' +
            '</div>' +
            '<button type="button" class="btn btn-dark pdp-add" onclick="if (!pdpAddedClick(this)) { addToCart(' + p.id + ', window.__pdpQty || 1); pdpMarkAdded(this); }">' +
              '<i class="fa-solid fa-cart-plus"></i> <span>Agregar al carrito</span></button>' +
          '</div>') +
          (out ? '<a class="btn btn-dark pdp-add pdp-wa-out" href="https://wa.me/' + WA + '?text=' + encodeURIComponent('¡Hola Yerbazo! Avisame cuando vuelva ' + name + ' 🧉') + '" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> Avisame cuando vuelva</a>' : '') +
          (desc ? '<div class="pdp-desc"><h2>Descripción</h2><p>' + esc(desc) + '</p></div>' : '') +
          (cat.key === 'mates' ? unicoHtml(p) : '') +
          '<ul class="pdp-perks">' +
            '<li><i class="fa-solid fa-truck-fast"></i> Envío gratis en Devoto, V. del Parque, V. Pueyrredón y alrededores</li>' +
            '<li><i class="fa-solid fa-store"></i> Retiro gratis en Devoto o UADE</li>' +
            '<li><i class="fa-solid fa-hand-holding-dollar"></i> Pagás al recibir: Mercado Pago, transferencia, efectivo o tarjeta</li>' +
          '</ul>' +
          '<a class="pdp-wa" href="https://wa.me/' + WA + '?text=' + waText + '" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> ¿Dudas? Consultanos por WhatsApp</a>' +
        '</div>' +
      '</div>' +
      relatedHtml(g, p) +
      '</div>';

    wireGallery();
    wireInfo(g, p);
    if (prevIdx) goToSlide(prevIdx, false);
  }

  /* ---------- Galería ---------- */
  function track() { return pdpEl && pdpEl.querySelector('.pdp-track'); }
  function goToSlide(i, smooth) {
    var t = track(); if (!t || !current) return;
    var n = current.imgs.length;
    i = (i + n) % n;
    current.idx = i;
    // Safari/Chrome viejos no tienen scrollTo con opciones en elementos
    if (typeof t.scrollTo === 'function' && 'scrollBehavior' in document.documentElement.style) {
      t.scrollTo({ left: i * t.clientWidth, behavior: smooth === false ? 'auto' : 'smooth' });
    } else {
      t.scrollLeft = i * t.clientWidth;
    }
    syncIndicators();
  }
  function syncIndicators() {
    if (!current) return;
    var i = current.idx;
    pdpEl.querySelectorAll('.pdp-thumb').forEach(function (b, k) {
      b.classList.toggle('active', k === i); b.setAttribute('aria-selected', k === i);
    });
    pdpEl.querySelectorAll('.pdp-dots span').forEach(function (d, k) { d.classList.toggle('active', k === i); });
  }

  function wireGallery() {
    var t = track(); if (!t) return;
    var raf = null;
    t.addEventListener('scroll', function () {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        if (!current || !t.clientWidth) return;
        var i = Math.round(t.scrollLeft / t.clientWidth);
        if (i !== current.idx) { current.idx = i; syncIndicators(); }
      });
    }, { passive: true });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); goToSlide(current.idx + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); goToSlide(current.idx - 1); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(current.idx, t); }
    });
    var prev = pdpEl.querySelector('.pdp-arrow.prev'), next = pdpEl.querySelector('.pdp-arrow.next');
    if (prev) prev.addEventListener('click', function () { goToSlide(current.idx - 1); });
    if (next) next.addEventListener('click', function () { goToSlide(current.idx + 1); });
    pdpEl.querySelectorAll('.pdp-thumb').forEach(function (b) {
      b.addEventListener('click', function () { goToSlide(+b.getAttribute('data-go')); });
      b.addEventListener('mouseenter', function () { if (matchMedia('(hover: hover)').matches) goToSlide(+b.getAttribute('data-go')); });
    });
    var exp = pdpEl.querySelector('.pdp-expand');
    if (exp) exp.addEventListener('click', function () { openLightbox(current.idx, exp); });

    // Toque/clic en la foto: abre el visor. En compu, al pasar el mouse hace zoom.
    var canHover = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
    t.querySelectorAll('.pdp-slide').forEach(function (s) {
      var img = s.querySelector('img');
      s.addEventListener('click', function () { openLightbox(+s.getAttribute('data-idx'), s); });
      if (canHover && !s.classList.contains('is-fallback')) {
        s.addEventListener('mousemove', function (e) {
          if (s.classList.contains('is-fallback')) return;
          var r = s.getBoundingClientRect();
          img.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + '% ' + ((e.clientY - r.top) / r.height * 100) + '%';
          s.classList.add('zooming');
        });
        s.addEventListener('mouseleave', function () { s.classList.remove('zooming'); });
      }
    });
  }
  function onResize() { if (current && track()) goToSlide(current.idx, false); }
  window.addEventListener('resize', onResize);

  function wireInfo(g, p) {
    pdpEl.querySelectorAll('.pdp-variant').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-v');
        var v = g.variants[k]; if (!v || v.id === p.id) return;
        selectedSizeByGroup[g.groupKey] = k;
        var slug = slugForGroup(g);
        try { history.replaceState(history.state, '', productUrl(slug, k)); } catch (e) {}
        render(g, v, true);
      });
    });
    pdpEl.querySelectorAll('[data-qty]').forEach(function (b) {
      b.addEventListener('click', function () {
        var q = Math.min(20, Math.max(1, (window.__pdpQty || 1) + (+b.getAttribute('data-qty'))));
        window.__pdpQty = q;
        var o = pdpEl.querySelector('.pdp-qty output'); if (o) o.textContent = q;
        resetAdd();
      });
    });
    pdpEl.querySelectorAll('[data-pdp-list]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var f = a.getAttribute('data-pdp-list');
        var tab = document.querySelector('.tab-btn[data-filter="' + f + '"]');
        history.pushState({ scrollY: 0 }, '', listUrl('#products'));
        route();
        if (tab) tab.click();
        var sec = document.getElementById('products');
        if (sec) setTimeout(function () { sec.scrollIntoView({ behavior: 'smooth' }); }, 30);
      });
    });
    var h = pdpEl.querySelector('.pdp-title');
    if (h && document.activeElement === document.body) h.focus({ preventScroll: true });
  }

  window.pdpAddedClick = function (btn) {
    if (btn.classList.contains('is-added')) { if (typeof openCartDrawer === 'function') openCartDrawer(); return true; }
    return false;
  };
  window.pdpMarkAdded = function (btn) {
    btn.classList.add('is-added');
    var s = btn.querySelector('span'); if (s) s.textContent = '¡Agregado! Ver carrito';
    var i = btn.querySelector('i'); if (i) i.className = 'fa-solid fa-check';
  };
  function resetAdd() {
    var btn = pdpEl && pdpEl.querySelector('.pdp-add.is-added');
    if (!btn) return;
    btn.classList.remove('is-added');
    var s = btn.querySelector('span'); if (s) s.textContent = 'Agregar al carrito';
    var i = btn.querySelector('i'); if (i) i.className = 'fa-solid fa-cart-plus';
  }

  /* ---------- Visor a pantalla completa ---------- */
  var lb = null, lbState = null, lbOpener = null, lbIsOpen = false, ignoreNextPop = false;

  function buildLightbox() {
    if (lb) return lb;
    lb = document.createElement('div');
    lb.className = 'lb';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Visor de fotos');
    lb.hidden = true;
    lb.innerHTML =
      '<div class="lb-top">' +
        '<span class="lb-count" aria-live="polite"></span>' +
        '<div class="lb-tools">' +
          '<button type="button" class="lb-btn" data-lb="out" aria-label="Alejar"><i class="fa-solid fa-magnifying-glass-minus"></i></button>' +
          '<button type="button" class="lb-btn" data-lb="reset" aria-label="Restablecer zoom"><i class="fa-solid fa-arrows-to-circle"></i></button>' +
          '<button type="button" class="lb-btn" data-lb="in" aria-label="Acercar"><i class="fa-solid fa-magnifying-glass-plus"></i></button>' +
          '<button type="button" class="lb-btn lb-close" data-lb="close" aria-label="Cerrar visor"><i class="fa-solid fa-xmark"></i></button>' +
        '</div>' +
      '</div>' +
      '<div class="lb-stage"><div class="lb-spinner" aria-hidden="true"></div><img class="lb-img" alt="" draggable="false"></div>' +
      '<button type="button" class="lb-btn lb-nav prev" data-lb="prev" aria-label="Foto anterior"><i class="fa-solid fa-chevron-left"></i></button>' +
      '<button type="button" class="lb-btn lb-nav next" data-lb="next" aria-label="Foto siguiente"><i class="fa-solid fa-chevron-right"></i></button>' +
      '<p class="lb-hint">Pellizcá o tocá dos veces para hacer zoom</p>';
    document.body.appendChild(lb);

    lb.querySelectorAll('[data-lb]').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        var a = b.getAttribute('data-lb');
        if (a === 'close') closeLightbox();
        else if (a === 'prev') lbGo(-1);
        else if (a === 'next') lbGo(1);
        else if (a === 'in') zoomAtCenter(1.6);
        else if (a === 'out') zoomAtCenter(1 / 1.6);
        else if (a === 'reset') setZoom(1, 0, 0, true);
      });
    });
    wireStage();
    document.addEventListener('keydown', function (e) { if (lbIsOpen) onLbKey(e); });
    return lb;
  }

  function openLightbox(idx, opener) {
    if (!current) return;
    if (current.imgs.length === 1 && isFallbackImg(current.imgs[0])) return; // sin foto real
    buildLightbox();
    lbOpener = opener || document.activeElement;
    lbState = { idx: idx, s: 1, x: 0, y: 0 };
    lbIsOpen = true;
    lb.hidden = false;
    lb.classList.toggle('single', current.imgs.length < 2);
    document.documentElement.classList.add('lb-lock');
    requestAnimationFrame(function () { lb.classList.add('open'); });
    loadLbImage(0);
    var c = lb.querySelector('.lb-close'); if (c) c.focus();
    try { history.pushState(Object.assign({}, history.state || {}, { lb: true }), '', window.location.href); } catch (e) {}
  }

  function closeLightbox(fromPop) {
    if (!lb || !lbIsOpen) return;
    lbIsOpen = false;
    lb.classList.remove('open');
    document.documentElement.classList.remove('lb-lock');
    setTimeout(function () { if (!lbIsOpen) lb.hidden = true; }, 200);
    if (current && lbState) goToSlide(lbState.idx, false);
    if (lbOpener && lbOpener.focus) { try { lbOpener.focus({ preventScroll: true }); } catch (e) {} }
    if (!fromPop && history.state && history.state.lb) { ignoreNextPop = true; history.back(); }
  }

  function lbGo(d) {
    if (!current || current.imgs.length < 2) return;
    var n = current.imgs.length;
    lbState.idx = (lbState.idx + d + n) % n;
    loadLbImage(d);
  }

  function loadLbImage(dir) {
    var img = lb.querySelector('.lb-img');
    var u = current.imgs[lbState.idx];
    var full = big(u);
    lbState.hiRes = original(u) === full;
    lb.querySelector('.lb-count').textContent = current.imgs.length > 1 ? (lbState.idx + 1) + ' / ' + current.imgs.length : '';
    lb.classList.add('loading');
    setZoom(1, 0, 0, false);
    img.classList.remove('in'); img.style.setProperty('--from', (dir || 0) * 40 + 'px');
    img.onload = function () { lb.classList.remove('loading'); void img.offsetWidth; img.classList.add('in'); };
    img.onerror = function () { img.onerror = null; img.src = sized(u, 1400) !== full ? sized(u, 1400) : FALLBACK; };
    img.alt = (current.g.baseTitle || 'Producto') + (current.imgs.length > 1 ? ' – foto ' + (lbState.idx + 1) : '');
    img.src = full;
    // precargar las vecinas
    [1, -1].forEach(function (k) {
      var n = current.imgs.length; if (n < 2) return;
      var pre = new Image(); pre.src = big(current.imgs[(lbState.idx + k + n) % n]);
    });
  }

  function stageRect() { return lb.querySelector('.lb-stage').getBoundingClientRect(); }
  function clampPan(s, x, y) {
    var img = lb.querySelector('.lb-img');
    var r = stageRect();
    var w = img.offsetWidth * s, h = img.offsetHeight * s;
    var mx = Math.max(0, (w - r.width) / 2), my = Math.max(0, (h - r.height) / 2);
    return { x: Math.min(mx, Math.max(-mx, x)), y: Math.min(my, Math.max(-my, y)) };
  }
  function setZoom(s, x, y, animate) {
    s = Math.min(5, Math.max(1, s));
    var c = s === 1 ? { x: 0, y: 0 } : clampPan(s, x, y);
    lbState.s = s; lbState.x = c.x; lbState.y = c.y;
    var img = lb.querySelector('.lb-img');
    img.style.transition = animate ? 'transform .25s ease' : 'none';
    img.style.transform = 'translate(' + c.x + 'px,' + c.y + 'px) scale(' + s + ')';
    lb.classList.toggle('zoomed', s > 1.01);
    // Con zoom fuerte se cambia a la foto original (máxima nitidez)
    if (s > 1.6 && !lbState.hiRes && current) {
      lbState.hiRes = true;
      var hi = original(current.imgs[lbState.idx]), idxNow = lbState.idx;
      var pre = new Image();
      pre.onload = function () { if (lbIsOpen && lbState && lbState.idx === idxNow) img.src = hi; };
      pre.src = hi;
    }
    var outB = lb.querySelector('[data-lb="out"]'), rB = lb.querySelector('[data-lb="reset"]'), inB = lb.querySelector('[data-lb="in"]');
    if (outB) outB.disabled = s <= 1.01; if (rB) rB.disabled = s <= 1.01; if (inB) inB.disabled = s >= 4.99;
  }
  // Zoom manteniendo fijo el punto (cx, cy) de la pantalla
  function zoomAt(newS, cx, cy, animate) {
    var r = stageRect();
    var px = cx - (r.left + r.width / 2), py = cy - (r.top + r.height / 2);
    newS = Math.min(5, Math.max(1, newS));
    var k = newS / lbState.s;
    setZoom(newS, px - (px - lbState.x) * k, py - (py - lbState.y) * k, animate);
  }
  function zoomAtCenter(f) { var r = stageRect(); zoomAt(lbState.s * f, r.left + r.width / 2, r.top + r.height / 2, true); }

  function wireStage() {
    var stage = lb.querySelector('.lb-stage');
    var img = lb.querySelector('.lb-img');
    var pts = new Map();
    var start = null, pinch = null, lastTap = 0, lastTapPos = null, moved = false, swipeDx = 0;

    stage.addEventListener('pointerdown', function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      try { stage.setPointerCapture(e.pointerId); } catch (err) {}
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      moved = false;
      if (pts.size === 1) {
        start = { x: e.clientX, y: e.clientY, tx: lbState.x, ty: lbState.y, t: Date.now(), onImg: e.target === img };
        swipeDx = 0;
      } else if (pts.size === 2) {
        var a = Array.from(pts.values());
        pinch = { d: dist(a[0], a[1]), s: lbState.s, mx: (a[0].x + a[1].x) / 2, my: (a[0].y + a[1].y) / 2, tx: lbState.x, ty: lbState.y };
        moved = true;
      }
    });
    stage.addEventListener('pointermove', function (e) {
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size >= 2 && pinch) {
        var a = Array.from(pts.values());
        var ns = Math.min(5, Math.max(1, pinch.s * dist(a[0], a[1]) / pinch.d));
        var r = stageRect();
        var px = pinch.mx - (r.left + r.width / 2), py = pinch.my - (r.top + r.height / 2);
        var k = ns / pinch.s;
        var mx = (a[0].x + a[1].x) / 2 - pinch.mx, my = (a[0].y + a[1].y) / 2 - pinch.my;
        setZoom(ns, px - (px - pinch.tx) * k + mx, py - (py - pinch.ty) * k + my, false);
        return;
      }
      if (!start) return;
      var dx = e.clientX - start.x, dy = e.clientY - start.y;
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) moved = true;
      if (lbState.s > 1.01) {
        setZoom(lbState.s, start.tx + dx, start.ty + dy, false);
      } else if (current.imgs.length > 1) {
        swipeDx = dx;
        img.style.transition = 'none';
        img.style.transform = 'translateX(' + dx + 'px)';
      }
    });
    function end(e) {
      if (!pts.has(e.pointerId)) return;
      pts.delete(e.pointerId);
      if (pts.size === 1) { // de pellizco a un dedo: seguir arrastrando
        var p = Array.from(pts.values())[0];
        start = { x: p.x, y: p.y, tx: lbState.x, ty: lbState.y, t: Date.now() };
        pinch = null; return;
      }
      if (pts.size > 0) return;
      pinch = null;
      if (!start) return;
      var wasOnImg = start.onImg;
      var quick = Date.now() - start.t < 300;
      if (lbState.s <= 1.01 && current.imgs.length > 1 && Math.abs(swipeDx) > 60) {
        lbGo(swipeDx < 0 ? 1 : -1);
      } else if (lbState.s <= 1.01 && swipeDx) {
        setZoom(1, 0, 0, true);
      } else if (!moved && quick) {
        var now = Date.now();
        var isMouse = e.pointerType === 'mouse';
        var near = lastTapPos && Math.abs(lastTapPos.x - e.clientX) < 30 && Math.abs(lastTapPos.y - e.clientY) < 30;
        if (isMouse) {
          if (wasOnImg) zoomAt(lbState.s > 1.01 ? 1 : 2.5, e.clientX, e.clientY, true);
          else closeLightbox();
        } else if (now - lastTap < 300 && near) {
          zoomAt(lbState.s > 1.01 ? 1 : 2.5, e.clientX, e.clientY, true);
          lastTap = 0;
        } else {
          lastTap = now; lastTapPos = { x: e.clientX, y: e.clientY };
          if (!wasOnImg && lbState.s <= 1.01) {
            setTimeout(function () { if (lastTap === now) closeLightbox(); }, 300);
          }
        }
      }
      start = null; swipeDx = 0;
    }
    stage.addEventListener('pointerup', end);
    stage.addEventListener('pointercancel', end);
    lb.addEventListener('wheel', function (e) {
      e.preventDefault();
      zoomAt(lbState.s * (e.deltaY < 0 ? 1.15 : 1 / 1.15), e.clientX, e.clientY, false);
    }, { passive: false });
  }
  function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y) || 1; }

  function onLbKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
    else if (e.key === 'ArrowRight' && lbState.s <= 1.01) { e.preventDefault(); lbGo(1); }
    else if (e.key === 'ArrowLeft' && lbState.s <= 1.01) { e.preventDefault(); lbGo(-1); }
    else if (e.key === '+' || e.key === '=') { e.preventDefault(); zoomAtCenter(1.6); }
    else if (e.key === '-') { e.preventDefault(); zoomAtCenter(1 / 1.6); }
    else if (e.key === '0') { e.preventDefault(); setZoom(1, 0, 0, true); }
    else if (e.key === 'Tab') { // mantener el foco dentro del visor
      var f = Array.from(lb.querySelectorAll('button:not([disabled])')).filter(function (b) { return b.offsetParent !== null; });
      if (!f.length) return;
      var i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  }

  /* ---------- Conexión con el resto de la tienda ---------- */
  // Cualquier elemento con data-pdp-id abre su ficha (más pedida, asesor, carrito, relacionados)
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-pdp-id]');
    if (!el) return;
    if (e.target.closest('button') && e.target.closest('button') !== el) return;
    e.preventDefault();
    goToProduct(el.getAttribute('data-pdp-id'));
  });
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-pdp-id]:not(button)')) {
      e.preventDefault(); goToProduct(e.target.getAttribute('data-pdp-id'));
    }
  });
  // Toda la tarjeta (foto, nombre, descripción, precio) abre la ficha, salvo botones y selectores
  function idFromCard(card) {
    var src = card.querySelector('[onclick*="openProductModal("]');
    var m = src && src.getAttribute('onclick').match(/openProductModal\((\d+)/);
    if (m) return m[1];
    if (card.getAttribute('data-id')) return card.getAttribute('data-id');
    var box = card.querySelector('[id^="action-box-"]');
    return box ? box.id.replace('action-box-', '') : null;
  }
  document.addEventListener('click', function (e) {
    var card = e.target.closest && e.target.closest('.product-item, .bs-card');
    if (!card || card.closest('#product-page')) return;
    if (e.target.closest('button, a, input, select, label, .size-pills-group, .card-qty-pill, [id^="action-box-"]')) return;
    var id = idFromCard(card);
    if (!id) return;
    e.preventDefault();
    e.stopPropagation();
    goToProduct(id);
  }, true);

  // Los links del menú (#products, #quiz…) cierran la ficha y van a la sección
  document.addEventListener('click', function (e) {
    if (!document.body.classList.contains('pdp-open')) return;
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || a.closest('#product-page')) return;
    var hash = a.getAttribute('href');
    if (hash.length < 2) return;
    e.preventDefault();
    history.pushState({ scrollY: 0 }, '', listUrl(hash));
    route();
    var target = document.querySelector(hash);
    if (target) setTimeout(function () { target.scrollIntoView({ behavior: 'smooth' }); }, 30);
  });

  window.addEventListener('popstate', function (e) {
    if (ignoreNextPop) { ignoreNextPop = false; return; }
    if (lbIsOpen && !(e.state && e.state.lb)) { closeLightbox(true); return; }
    route(false);
  });

  // Cuando llegan los datos de la nube, se vuelve a dibujar la ficha con lo último
  var origLoad = window.loadFirebaseCloudData;
  if (typeof origLoad === 'function') {
    window.loadFirebaseCloudData = function () {
      var pr;
      try { pr = origLoad.apply(this, arguments); } catch (err) { pr = null; }
      Promise.resolve(pr).catch(function () {}).then(function () {
        cloudDone = true;
        if (readRoute()) route(false);
      });
      return pr;
    };
  } else { cloudDone = true; }
  setTimeout(function () { if (!cloudDone) { cloudDone = true; if (readRoute()) route(false); } }, 10000);

  function start() {
    ensureView();
    if (readRoute()) {
      try { history.replaceState(Object.assign({}, history.state || {}, { pdp: readRoute().slug }), ''); } catch (e) {}
      route(true);
    }
    window.__yerbazoPdpReady = true;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
