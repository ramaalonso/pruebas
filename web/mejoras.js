/* =========================================================
   YERBAZO · Capa de mejoras (versión de prueba)
   Se carga DESPUÉS de app.js y no lo modifica: reemplaza o
   envuelve algunas funciones globales.
   ========================================================= */
(function () {
  'use strict';

  const SITE = 'https://yerbazo.com.ar/';
  const WA = '5491134863026';
  const CART_KEY = 'yerbazo_cart_v1';

  /* ---------- 1. Fotos livianas ----------
     Las fotos originales pesan ~400 KB (hasta 1,2 MB). img-tamanos.js trae la
     lista de versiones ya achicadas en img/opt (320 a 1600 px de ancho, WebP)
     y una vista previa borrosa de cada una: cada lugar pide el tamaño justo
     desde nuestro propio servidor. Una foto que no esté en la lista (por
     ejemplo, una nueva cargada desde el panel) se achica con wsrv.nl como antes. */
  const OPT = 'img/opt/';
  function catalog() { return window.YERBAZO_IMG || {}; }
  let bySlug = null, bySlugFor = null;
  function slugIndex() {
    const c = catalog();
    if (bySlugFor !== c) {
      bySlug = {}; bySlugFor = c;
      Object.keys(c).forEach(k => { bySlug[c[k].s] = k; });
    }
    return bySlug;
  }
  // Devuelve { key: 'img/Baldo 1kg.webp', e: {...} } para cualquier forma de la
  // dirección: ruta original, ruta en img/opt o dirección de wsrv.nl.
  function lookup(url) {
    if (!url || typeof url !== 'string' || url.startsWith('data:')) return null;
    let u = url;
    const m = u.match(/wsrv\.nl\/\?url=([^&]+)/);
    if (m) { try { u = decodeURIComponent(m[1]); } catch (e) { return null; } }
    u = u.split('#')[0].split('?')[0];
    if (u.startsWith(SITE)) u = u.slice(SITE.length);
    else if (/^https?:\/\//.test(u)) {
      const i = u.indexOf('/img/');
      if (i < 0) return null;
      u = u.slice(i + 1);
    }
    u = u.replace(/^\.?\//, '');
    try { u = decodeURI(u); } catch (e) {}
    const c = catalog();
    if (c[u]) return { key: u, e: c[u] };
    const o = u.match(/^img\/opt\/(.+)-\d+\.webp$/);
    if (o) { const k = slugIndex()[o[1]]; if (k) return { key: k, e: c[k] }; }
    return null;
  }
  function encPath(path) { return path.split('/').map(encodeURIComponent).join('/'); }
  function wsrv(src, w) {
    const abs = SITE + src.replace(/^\//, '').split('/').map(encodeURIComponent).join('/');
    return 'https://wsrv.nl/?url=' + encodeURIComponent(abs) + '&w=' + (w || 480) + '&output=webp&q=78';
  }
  // La versión más chica que tenga al menos w píxeles de ancho
  function atWidth(url, w) {
    const r = lookup(url);
    if (!r) return (typeof url === 'string' && /wsrv\.nl/.test(url)) ? url.replace(/([?&])w=\d+/, '$1w=' + w) : url;
    const ws = r.e.w;
    for (let i = 0; i < ws.length; i++) if (ws[i] >= w) return OPT + r.e.s + '-' + ws[i] + '.webp';
    return encPath(r.key); // ninguna alcanza: la original
  }
  function srcsetOf(url, maxW) {
    const r = lookup(url);
    if (!r) {
      if (typeof url === 'string' && /wsrv\.nl/.test(url)) {
        return [480, 800, 1200, 1600].filter(w => !maxW || w <= maxW).map(w => atWidth(url, w) + ' ' + w + 'w').join(', ');
      }
      return '';
    }
    const parts = r.e.w.filter(w => !maxW || w <= maxW).map(w => OPT + r.e.s + '-' + w + '.webp ' + w + 'w');
    if (!maxW || r.e.W <= maxW || !parts.length) parts.push(encPath(r.key) + ' ' + r.e.W + 'w');
    return parts.join(', ');
  }
  function fullOf(url) {
    const r = lookup(url);
    if (r) return encPath(r.key);
    const m = typeof url === 'string' && url.match(/wsrv\.nl\/\?url=([^&]+)/);
    return m ? decodeURIComponent(m[1]) : url;
  }
  // Atributos listos para un <img>: srcset, sizes, proporción y vista previa borrosa
  function imgAttrs(url, sizes, opts) {
    opts = opts || {};
    const r = lookup(url);
    const set = srcsetOf(url, opts.maxW);
    let out = set ? ' srcset="' + set + '" sizes="' + sizes + '"' : '';
    if (r) {
      const st = [];
      if (opts.ratio) st.push('aspect-ratio:' + r.e.W + '/' + r.e.H);
      if (opts.blur !== false) st.push("background:url('" + r.e.b + "') center/contain no-repeat");
      if (st.length) out += ' style="' + st.join(';') + '"' + (opts.blur !== false ? ' data-lqip' : '');
    }
    return out;
  }
  function ratioOf(url) { const r = lookup(url); return r ? r.e.W / r.e.H : 0.75; }

  function lightImg(src, w) {
    if (!src || typeof src !== 'string') src = 'img/logo.webp';
    if (src.startsWith('data:')) return src;
    if (lookup(src)) return atWidth(src, w || 480);
    if (/^https?:\/\//.test(src)) return src;
    return wsrv(src, w);
  }
  window.lightImg = lightImg;
  window.yzImg = { lookup, at: atWidth, srcset: srcsetOf, full: fullOf, attrs: imgAttrs, ratio: ratioOf };

  // La vista previa borrosa se quita apenas llega la foto (por si tiene transparencias)
  document.addEventListener('load', function (e) {
    const t = e.target;
    if (t && t.tagName === 'IMG' && t.hasAttribute('data-lqip')) {
      t.style.background = ''; t.removeAttribute('data-lqip');
    }
  }, true);
  document.addEventListener('error', function (e) {
    const t = e.target;
    if (t && t.tagName === 'IMG' && t.hasAttribute('srcset') && !/logo\.webp/.test(t.src)) t.removeAttribute('srcset');
    if (t && t.tagName === 'IMG' && t.hasAttribute('data-lqip')) { t.style.background = ''; t.removeAttribute('data-lqip'); }
  }, true);

  // Foto de las tarjetas del catálogo: alto fijo (210 px; 130 px en el celular),
  // así que el ancho que se ve depende de la proporción de la foto.
  window.createProductSVG = function (p) {
    const rawSrc = (p.images && p.images.length > 0) ? p.images[0] : (p.image || 'img/logo.webp');
    const src = typeof rawSrc === 'string' ? rawSrc.replace(/\.(jpg|jpeg|png)$/i, '.webp') : 'img/logo.webp';
    const ar = ratioOf(src);
    const sizes = '(max-width: 768px) ' + Math.ceil(130 * ar) + 'px, ' + Math.ceil(210 * ar) + 'px';
    return '<img src="' + atWidth(src, 480) + '"' + imgAttrs(src, sizes, { ratio: true, maxW: 800 }) +
      ' alt="' + String(p.title || '').replace(/"/g, '&quot;') + '" class="product-real-img" loading="lazy" decoding="async" onerror="handleProductImgError(this);">';
  };

  /* ---------- 2. Correcciones de texto ---------- */
  const FIXES = [
    [/Jenjibre/g, 'Jengibre'],
    [/\bTe Verde\b/g, 'Té Verde'],
    [/\bedicion\b/g, 'edición'],
    [/\bEdicion\b/g, 'Edición'],
    [/\bPindare\b/g, 'Pindaré'],
    [/\bPadron\b/g, 'Padrón'],
    [/Canarias serena/g, 'Canarias Serena'],
    [/Canarias edición especial/g, 'Canarias Edición Especial'],
    [/Canarias tradicional/g, 'Canarias Tradicional'],
    [/ReiVerde premium/g, 'ReiVerde Premium'],
    [/Lata baldo/gi, 'Lata Baldo'],
    [/Sara coco/gi, 'Sara Coco'],
    [/\bmarron\b/g, 'marrón'],
    [/identica/g, 'idéntica'],
    [/termos stanley/gi, 'termos Stanley'],
    [/^Deja tu mate/, 'Dejá tu mate'],
    [/\b1KG\b/g, '1kg']
  ];
  function fixText(s) {
    if (typeof s !== 'string') return s;
    return FIXES.reduce((acc, [rx, rep]) => acc.replace(rx, rep), s);
  }

  const origSanitize = window.sanitizeProducts;
  window.sanitizeProducts = function (prods) {
    return origSanitize(prods).map(p => {
      p.title = fixText(p.title);
      if (p.baseTitle) p.baseTitle = fixText(p.baseTitle);
      p.shortDesc = fixText(p.shortDesc);
      p.fullDesc = fixText(p.fullDesc);
      // La yerbera negra decía "gamuza marrón" en la descripción corta
      if (p.color && p.shortDesc && /gamuza/i.test(p.shortDesc)) {
        p.shortDesc = 'Yerbera de gamuza ' + String(p.color).toLowerCase() + ' con capacidad de 400 g.';
      }
      if (p.image) p.image = lightImg(p.image);
      if (Array.isArray(p.images)) p.images = p.images.map(i => lightImg(i, lookup(i) ? 480 : 720));
      return p;
    });
  };

  window.handleProductImgError = function (img) {
    if (!img) return;
    img.onerror = null;
    img.src = SITE + 'img/logo.webp';
  };

  /* ---------- 3. El carrito no se pierde al recargar ---------- */
  const origUpdateCartUI = window.updateCartUI;
  window.updateCartUI = function () {
    origUpdateCartUI.apply(this, arguments);
    // No guardar hasta haber recuperado el carrito anterior (si no, se pisa con uno vacío al cargar)
    if (cartRestored) {
      try { localStorage.setItem(CART_KEY, JSON.stringify(cart.map(i => ({ id: i.id, qty: i.qty })))); } catch (e) {}
    }
    renderBestsellers();
    renderPromoStrip();
    syncClearBtn();
    if (cart.length && undoSnap) hideUndo();
  };

  let cartRestored = false;
  function restoreCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
      if (!Array.isArray(saved) || !saved.length || cart.length) { cartRestored = true; return; }
      saved.forEach(s => {
        const p = PRODUCTS.find(x => x.id === s.id);
        if (!p || p.stockStatus === 'sinstock' || !(s.qty > 0)) return;
        const price = (p.isSale && p.salePrice > 0) ? p.salePrice : p.price;
        cart.push({ ...p, title: getCartProductTitle(p), price, qty: s.qty });
      });
      cartRestored = true;
      updateCartUI();
      renderProducts();
    } catch (e) { cartRestored = true; }
  }

  /* ---------- 3a. Carrito: abrir y cerrar fluido ----------
     La animación está en mejoras.css. Acá: la página de atrás queda quieta
     mientras el carrito está abierto, Esc lo cierra y el foco va y vuelve. */
  function setupCartDrawerFeel() {
    const drawer = document.getElementById('cart-drawer');
    if (!drawer || drawer.__feel) return;
    drawer.__feel = true;
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-label', 'Tu carrito');
    let opener = null, wasOpen = drawer.classList.contains('active');
    const sync = () => {
      const open = drawer.classList.contains('active');
      if (open === wasOpen) return;
      wasOpen = open;
      const html = document.documentElement;
      if (open) html.classList.toggle('cart-gutter', window.innerWidth - html.clientWidth > 0);
      html.classList.toggle('cart-locked', open);
      if (open) {
        opener = document.activeElement;
        drawer.scrollTop = 0;
        const x = document.getElementById('close-cart');
        // Esperar a que arranque el deslizamiento para no cortarlo
        if (x) setTimeout(() => { if (drawer.classList.contains('active')) x.focus({ preventScroll: true }); }, 60);
      } else if (opener && drawer.contains(document.activeElement)) {
        try { opener.focus({ preventScroll: true }); } catch (e) {}
        opener = null;
      }
    };
    new MutationObserver(sync).observe(drawer, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && drawer.classList.contains('active') && typeof closeCartDrawer === 'function') closeCartDrawer();
    });
    sync();
  }

  /* ---------- 3b. Botón "Vaciar carrito" con Deshacer ----------
     Aparece solo cuando hay productos. Vacía al toque y durante unos
     segundos ofrece "Deshacer", por si se tocó sin querer. */
  let undoSnap = null, undoTimer = null;
  function setupClearCart() {
    const header = document.querySelector('#cart-drawer .cart-drawer-header');
    if (!header || document.getElementById('cart-clear-btn')) return;
    const btn = document.createElement('button');
    btn.type = 'button'; btn.id = 'cart-clear-btn'; btn.className = 'cart-clear-btn'; btn.hidden = true;
    btn.innerHTML = '<i class="fa-regular fa-trash-can" aria-hidden="true"></i> Vaciar carrito';
    btn.addEventListener('click', clearCart);
    header.insertBefore(btn, document.getElementById('close-cart'));
    const bar = document.createElement('div');
    bar.id = 'cart-undo'; bar.className = 'cart-undo'; bar.hidden = true;
    bar.setAttribute('role', 'status');
    bar.innerHTML = '<span>Vaciaste el carrito.</span><button type="button">Deshacer</button>';
    bar.querySelector('button').addEventListener('click', undoClear);
    header.insertAdjacentElement('afterend', bar);
    syncClearBtn();
  }
  function syncClearBtn() {
    const btn = document.getElementById('cart-clear-btn');
    if (btn) btn.hidden = !(typeof cart !== 'undefined' && cart.length);
  }
  function hideUndo() {
    clearTimeout(undoTimer); undoTimer = null; undoSnap = null;
    const bar = document.getElementById('cart-undo'); if (bar) bar.hidden = true;
  }
  function refreshAfterCartChange() {
    updateCartUI();
    if (typeof renderProducts === 'function') { try { renderProducts(); } catch (e) {} }
  }
  function clearCart() {
    if (!cart.length) return;
    undoSnap = {
      items: cart.map(i => ({ ...i })),
      discount: appliedDiscount,
      promos: Array.from(claimedPromoIds)
    };
    cart.length = 0;
    appliedDiscount = 0;
    claimedPromoIds.clear();
    refreshAfterCartChange();
    const bar = document.getElementById('cart-undo');
    if (bar) { bar.hidden = false; bar.querySelector('button').focus(); }
    clearTimeout(undoTimer);
    undoTimer = setTimeout(hideUndo, 8000);
  }
  function undoClear() {
    const snap = undoSnap;
    hideUndo();
    if (!snap) return;
    // Si mientras tanto agregó algo, se suma a lo que había
    snap.items.forEach(it => {
      const ex = cart.find(c => c.id === it.id);
      if (ex) ex.qty += it.qty; else cart.push(it);
    });
    appliedDiscount = snap.discount;
    snap.promos.forEach(id => claimedPromoIds.add(id));
    refreshAfterCartChange();
    const btn = document.getElementById('cart-clear-btn'); if (btn && !btn.hidden) btn.focus();
  }
  window.clearCart = clearCart;

  /* ---------- 4. "Los más pedidos" arriba de todo ---------- */
  // Según la planilla, lo que más sale es Baldo 1 kg.
  const BESTSELLER_KEYS = ['baldo'];

  function findGroup(key) {
    const groups = buildProductGroups(PRODUCTS);
    return groups.find(g => g.isYerba && normalizeVariantSlug(g.baseTitle) === key)
        || groups.find(g => normalizeVariantSlug(g.baseTitle).includes(key));
  }

  function pickVariant(g, size) {
    if (!g) return null;
    if (!g.isYerba) return getActiveVariantForGroup(g);
    const want = g.variants[size];
    if (want && want.stockStatus !== 'sinstock') return want;
    return getActiveVariantForGroup(g);
  }

  function priceOf(p) { return (p.isSale && p.salePrice > 0) ? p.salePrice : p.price; }
  function money(n) { return '$' + Number(n).toLocaleString('es-AR'); }

  function renderBestsellers() {
    const row = document.getElementById('bestsellers-row');
    if (!row || typeof PRODUCTS === 'undefined') return;
    const items = BESTSELLER_KEYS.map(k => pickVariant(findGroup(k), '1kg')).filter(Boolean);
    if (!items.length) { row.closest('.bestsellers').hidden = true; return; }
    row.innerHTML = items.map(p => {
      const name = getBaseProductTitle(p);
      const size = isYerbaProduct(p) ? (getVariantSizeKey(p) === '500g' ? '500 g' : '1 kg') : '';
      const sale = p.isSale && p.salePrice > 0;
      return `
        <div class="bs-card" data-id="${p.id}">
          <button type="button" class="bs-img" onclick="openProductModal(${p.id})" aria-label="Ver ${name}">
            <img src="${atWidth(p.image, 320)}"${imgAttrs(p.image, '96px', { maxW: 480 })} alt="${name}" width="96" height="96" loading="eager" decoding="async" onerror="handleProductImgError(this)">
          </button>
          <div class="bs-info">
            <span class="bs-name" data-pdp-id="${p.id}" role="link" tabindex="0">${name}</span>
            <span class="bs-size">${size}</span>
            <span class="bs-price">${sale ? `<s>${money(p.price)}</s> ` : ''}${money(priceOf(p))}</span>
          </div>
          <div class="bs-action">${buildActionHtml(p)}</div>
        </div>`;
    }).join('');
  }

  /* ---------- 5. Promo vigente visible (no solo dentro del carrito) ---------- */
  function renderPromoStrip() {
    const el = document.getElementById('promo-strip');
    if (!el) return;
    let promos = [];
    try { promos = JSON.parse(localStorage.getItem('yerbazo_promos') || '[]'); } catch (e) {}
    const pr = (Array.isArray(promos) ? promos : []).find(x => x && x.active !== false);
    if (!pr) { el.hidden = true; return; }
    const gift = PRODUCTS.find(p => Number(p.id) === Number(pr.giftProductId));
    const giftName = gift ? getBaseProductTitle(gift) : (pr.name || 'un regalo');
    const kg = Number(pr.minKg) || 4;
    el.innerHTML = `<i class="fa-solid fa-gift"></i><span>Llevá <strong>${String(kg).replace('.', ',')} kg de yerba</strong> y te regalamos un <strong>${giftName}</strong></span><i class="fa-solid fa-chevron-right"></i>`;
    el.hidden = false;
  }

  /* ---------- 6. Checkout sin ventanitas del navegador ----------
     El original pedía nombre y forma de entrega con prompt(). Acá se
     pide en el mismo carrito y después se arma el mismo mensaje. */
  function setupCheckoutForm() {
    const btn = document.getElementById('checkout-btn');
    if (!btn) return;
    const form = document.createElement('div');
    form.className = 'checkout-form';
    form.innerHTML = `
      <label class="co-label" for="co-name">Tu nombre</label>
      <input id="co-name" class="co-input" type="text" autocomplete="name" placeholder="Nombre y apellido">
      <span class="co-label">¿Cómo lo querés?</span>
      <div class="co-options" role="radiogroup">
        <label class="co-opt"><input type="radio" name="co-del" value="2" checked><span><i class="fa-solid fa-truck-fast"></i> Envío</span></label>
        <label class="co-opt"><input type="radio" name="co-del" value="1"><span><i class="fa-solid fa-location-dot"></i> Retiro</span></label>
      </div>
      <div class="co-address" id="co-address-box">
        <label class="co-label" for="co-address">Dirección de entrega</label>
        <input id="co-address" class="co-input" type="text" autocomplete="street-address" placeholder="Calle, número, piso/depto y barrio">
      </div>
      <p class="co-pickup" id="co-pickup-box" hidden><i class="fa-solid fa-circle-info"></i> Retirás gratis en Devoto o UADE. Coordinamos día y hora por WhatsApp.</p>`;
    btn.parentNode.insertBefore(form, btn);

    // Recordar nombre y dirección para la próxima compra
    const nameIn = form.querySelector('#co-name');
    const addrIn = form.querySelector('#co-address');
    try {
      nameIn.value = localStorage.getItem('yerbazo_co_name') || '';
      addrIn.value = localStorage.getItem('yerbazo_co_address') || '';
    } catch (e) {}

    const addrBox = form.querySelector('#co-address-box');
    const pickupBox = form.querySelector('#co-pickup-box');
    const syncDelivery = () => {
      const envio = (form.querySelector('input[name="co-del"]:checked') || {}).value === '2';
      addrBox.hidden = !envio;
      pickupBox.hidden = envio;
      if (envio) { addrBox.classList.remove('co-in'); void addrBox.offsetWidth; addrBox.classList.add('co-in'); }
    };
    form.querySelectorAll('input[name="co-del"]').forEach(r => r.addEventListener('change', syncDelivery));

    // Reemplazo el listener original clonando el botón
    const clone = btn.cloneNode(true);
    btn.replaceWith(clone);
    clone.addEventListener('click', () => {
      if (!cart.length) { showToast('Tu carrito está vacío.'); return; }
      const nameEl = document.getElementById('co-name');
      const name = nameEl.value.trim();
      if (!name) { nameEl.classList.add('co-error'); nameEl.focus(); showToast('Poné tu nombre para el pedido.'); return; }
      nameEl.classList.remove('co-error');
      const del = (document.querySelector('input[name="co-del"]:checked') || {}).value || '';
      let delivery = 'Retiro';
      if (del === '2') {
        const addrEl = document.getElementById('co-address');
        const addr = addrEl.value.trim();
        if (!addr) { addrEl.classList.add('co-error'); addrEl.focus(); showToast('Poné la dirección de entrega.'); return; }
        addrEl.classList.remove('co-error');
        delivery = 'Envío a ' + addr;
        try { localStorage.setItem('yerbazo_co_address', addr); } catch (e) {}
      }
      try { localStorage.setItem('yerbazo_co_name', name); } catch (e) {}
      const answers = [name, delivery];
      const origPrompt = window.prompt;
      window.prompt = () => { const v = answers.shift(); return v == null ? '' : v; };
      // El pedido se abre con wa.me, igual que antes: así WhatsApp respeta
      // los emojis y los saltos de línea (api.whatsapp.com los rompía en iPhone).
      try { handleCheckout(); } finally { window.prompt = origPrompt; }
    });
  }

  /* ---------- 7. Nuevo test "¿Qué yerba elegir?" ----------
     Puntúa cada yerba según 5 respuestas, muestra la mejor con el
     motivo, el tamaño sugerido y 2 alternativas. */
  const PROFILES = [
    { key: 'canarias_tradicional', palo: 'sin', int: 3, sabor: 'pura', tags: ['rinde', 'clasica'],
      why: 'Es la uruguaya más intensa y rendidora: el mate no se lava en horas.' },
    { key: 'canarias_edicion_especial', palo: 'sin', int: 3, sabor: 'pura', tags: ['refinada', 'rinde'],
      why: 'Tiene la fuerza de la Canarias pero más redonda y bien estacionada.' },
    { key: 'pindare', palo: 'sin', int: 2.5, sabor: 'pura', tags: ['clasica', 'rinde'],
      why: 'Corte tradicional con notas ahumadas y amargor parejo.' },
    { key: 'baldo', palo: 'sin', int: 2, sabor: 'pura', tags: ['liviana', 'clasica', 'rinde'],
      why: 'El clásico uruguayo equilibrado, suave con el estómago.' },
    { key: 'esmeralda', palo: 'sin', int: 2, sabor: 'pura', tags: ['rinde', 'liviana'],
      why: 'Rinde mucho y es nada amarga, ideal para mates largos.' },
    { key: 'reiverde_premium', palo: 'sin', int: 1.5, sabor: 'pura', tags: ['refinada', 'liviana'],
      why: 'Pura hoja seleccionada: espuma densa y sabor suave pero persistente.' },
    { key: 'canarias_te_verde_y_jengibre', palo: 'sin', int: 2.5, sabor: 'con', tags: ['liviana'],
      why: 'Potencia uruguaya con un toque cítrico y picante, más liviana.' },
    { key: 'canarias_serena', palo: 'sin', int: 2, sabor: 'con', tags: ['noche', 'liviana'],
      why: 'Lleva hierbas relajantes: ideal para la tarde o la noche.' },
    { key: 'sara_coco', palo: 'sin', int: 1, sabor: 'con', tags: ['liviana'],
      why: 'Suave y con aroma a coco, para salir de lo clásico.' },
    { key: 'verdecita', palo: 'sin', int: 1, sabor: 'pura', tags: ['liviana', 'diaria'],
      why: 'Fresca y liviana, para tomar mate todo el día sin pesadez.', exact: true },
    { key: 'verdecita_con_palo', palo: 'con', int: 1, sabor: 'pura', tags: ['liviana', 'diaria'],
      why: 'Suave y fácil de cebar, con palo.' },
    { key: 'reiverde_padron_argentino', palo: 'con', int: 2, sabor: 'pura', tags: ['rinde', 'clasica'],
      why: 'Corte clásico con palo, rendidor y noble.' }
  ];

  const QUESTIONS = [
    { id: 'palo', title: '¿Cómo la tomás?', hint: 'La uruguaya es sin palo y más intensa.',
      options: [
        { v: 'sin', icon: '<svg class="nq-flag" viewBox="0 0 27 18" aria-hidden="true"><rect width="27" height="18" fill="#fff"/><g fill="#0038a8"><rect y="2" width="27" height="2"/><rect y="6" width="27" height="2"/><rect y="10" width="27" height="2"/><rect y="14" width="27" height="2"/></g><rect width="10" height="10" fill="#fff"/><circle cx="5" cy="5" r="3" fill="#fcd116" stroke="#7b3f00" stroke-width=".4"/></svg>', t: 'Sin palo', s: 'Estilo uruguayo' },
        { v: 'con', icon: '<svg class="nq-flag" viewBox="0 0 27 18" aria-hidden="true"><rect width="27" height="18" fill="#74acdf"/><rect y="6" width="27" height="6" fill="#fff"/><circle cx="13.5" cy="9" r="2" fill="#f6b40e" stroke="#85340a" stroke-width=".4"/></svg>', t: 'Con palo', s: 'Estilo argentino' },
        { v: 'any', icon: '🤷', t: 'No sé / me da igual', s: 'Quiero probar' }
      ] },
    { id: 'int', title: '¿Qué tan intensa la querés?',
      options: [
        { v: 1, icon: '🌱', t: 'Suave', s: 'Liviana, poco amarga' },
        { v: 2, icon: '⚖️', t: 'Equilibrada', s: 'Ni mucho ni poco' },
        { v: 3, icon: '🔥', t: 'Fuerte', s: 'Bien amarga, que no se lave' }
      ] },
    { id: 'sabor', title: '¿Pura o con algo?',
      options: [
        { v: 'pura', icon: '🧉', t: 'Pura', s: 'Solo yerba' },
        { v: 'con', icon: '🌿', t: 'Con un toque', s: 'Hierbas, té verde o coco' },
        { v: 'any', icon: '✨', t: 'Me da igual', s: '' }
      ] },
    { id: 'prio', title: '¿Qué es lo que más te importa?',
      options: [
        { v: 'liviana', icon: '💚', t: 'Que no me caiga pesada', s: 'Cuidar el estómago' },
        { v: 'rinde', icon: '⏱️', t: 'Que rinda horas', s: 'Mates largos' },
        { v: 'refinada', icon: '🏆', t: 'El mejor sabor', s: 'Algo más premium' },
        { v: 'noche', icon: '🌙', t: 'Tomar a la noche', s: 'Algo que relaje' }
      ] },
    { id: 'cant', title: '¿Cuánto mate tomás?', hint: 'Así te sugerimos el tamaño.',
      options: [
        { v: 'mucho', icon: '📅', t: 'Todos los días', s: 'Te conviene 1 kg' },
        { v: 'medio', icon: '🗓️', t: 'Algunas veces por semana', s: '' },
        { v: 'probar', icon: '🧪', t: 'Es para probar', s: 'Arrancá con 500 g' }
      ] }
  ];

  const quiz = { step: 0, answers: {} };

  function scoreProfile(pr, a) {
    let s = 0;
    if (a.palo !== 'any') s += pr.palo === a.palo ? 6 : -8;
    s -= Math.abs(pr.int - a.int) * 2.2;
    if (a.sabor !== 'any') s += pr.sabor === a.sabor ? 3 : -3;
    if (pr.tags.includes(a.prio)) s += 3;
    if (a.prio === 'noche' && pr.key === 'canarias_serena') s += 3;
    if (a.cant === 'mucho' && pr.tags.includes('rinde')) s += 0.5;
    return s;
  }

  function groupForProfile(pr) {
    const groups = buildProductGroups(PRODUCTS);
    return groups.find(g => normalizeVariantSlug(g.baseTitle) === pr.key)
        || (!pr.exact && groups.find(g => normalizeVariantSlug(g.baseTitle).includes(pr.key)));
  }

  function rankResults(a) {
    return PROFILES
      .map(pr => ({ pr, g: groupForProfile(pr), s: scoreProfile(pr, a) }))
      .filter(x => x.g && Object.values(x.g.variants).some(v => v.stockStatus !== 'sinstock'))
      .sort((x, y) => y.s - x.s);
  }

  function reasonsFor(pr, a) {
    const out = [];
    const intTxt = { 1: 'suave', 2: 'equilibrada', 3: 'intensa' };
    if (a.palo === 'sin' && pr.palo === 'sin') out.push('Sin palo, estilo uruguayo');
    if (a.palo === 'con' && pr.palo === 'con') out.push('Con palo, como la buscabas');
    const pInt = Math.round(pr.int);
    if (Math.abs(pr.int - a.int) <= 0.5) out.push('Intensidad ' + intTxt[pInt]);
    if (a.sabor === 'con' && pr.sabor === 'con') out.push('Con un toque distinto');
    if (a.sabor === 'pura' && pr.sabor === 'pura') out.push('Yerba pura');
    const prioTxt = { liviana: 'Liviana para el estómago', rinde: 'Muy rendidora', refinada: 'Sabor premium', noche: 'Ideal para la noche' };
    if (pr.tags.includes(a.prio) || (a.prio === 'noche' && pr.key === 'canarias_serena')) out.push(prioTxt[a.prio]);
    return out.slice(0, 3);
  }

  function renderQuiz() {
    const box = document.getElementById('quiz-container');
    if (!box) return;
    if (quiz.step >= QUESTIONS.length) return renderQuizResults(box);
    const q = QUESTIONS[quiz.step];
    const pct = Math.round((quiz.step / QUESTIONS.length) * 100);
    box.innerHTML = `
      <div class="nq">
        <div class="nq-top">
          ${quiz.step > 0 ? '<button type="button" class="nq-back" data-act="back"><i class="fa-solid fa-arrow-left"></i> Atrás</button>' : '<span></span>'}
          <span class="nq-count">${quiz.step + 1} de ${QUESTIONS.length}</span>
        </div>
        <div class="nq-bar"><span style="width:${pct}%"></span></div>
        <h3 class="nq-title">${q.title}</h3>
        ${q.hint ? `<p class="nq-hint">${q.hint}</p>` : ''}
        <div class="nq-options ${q.options.length === 4 ? 'nq-grid4' : ''}">
          ${q.options.map((o, i) => `
            <button type="button" class="nq-opt ${quiz.answers[q.id] === o.v ? 'is-selected' : ''}" data-i="${i}">
              <span class="nq-icon" aria-hidden="true">${o.icon}</span>
              <span class="nq-text"><strong>${o.t}</strong>${o.s ? `<small>${o.s}</small>` : ''}</span>
            </button>`).join('')}
        </div>
      </div>`;
    box.querySelectorAll('.nq-opt').forEach(b => b.addEventListener('click', () => {
      quiz.answers[q.id] = q.options[+b.dataset.i].v;
      b.classList.add('is-selected');
      setTimeout(() => { quiz.step++; renderQuiz(); scrollQuizIntoView(); }, 160);
    }));
    const back = box.querySelector('[data-act="back"]');
    if (back) back.addEventListener('click', () => { quiz.step--; renderQuiz(); });
  }

  function scrollQuizIntoView() {
    const card = document.querySelector('.quiz-card');
    if (!card) return;
    const top = card.getBoundingClientRect().top;
    const header = document.getElementById('main-header');
    const h = header ? header.offsetHeight : 0;
    if (top < h || top > window.innerHeight * 0.4) {
      window.scrollTo({ top: window.pageYOffset + top - h - 12, behavior: 'smooth' });
    }
  }

  function resultCard(x, a, main) {
    const size = a.cant === 'probar' ? '500g' : '1kg';
    const p = pickVariant(x.g, size);
    const name = getBaseProductTitle(p);
    const sizeLabel = getVariantSizeKey(p) === '500g' ? '500 g' : '1 kg';
    const sale = p.isSale && p.salePrice > 0;
    if (!main) {
      return `
        <div class="nq-alt">
          <img src="${atWidth(p.image, 320)}"${imgAttrs(p.image, '56px', { maxW: 480 })} alt="${name}" loading="lazy" decoding="async" onerror="handleProductImgError(this)" data-pdp-id="${p.id}" role="link" tabindex="0">
          <div class="nq-alt-info">
            <strong data-pdp-id="${p.id}" role="link" tabindex="0">${name}</strong>
            <small>${x.pr.why}</small>
            <span class="nq-alt-price">${money(priceOf(p))} · ${sizeLabel}</span>
          </div>
          <button type="button" class="nq-alt-add" data-id="${p.id}" aria-label="Añadir ${name}"><i class="fa-solid fa-plus"></i></button>
        </div>`;
    }
    const reasons = reasonsFor(x.pr, a);
    const sizeTip = a.cant === 'probar' ? 'Para probar te sugerimos 500 g.' : a.cant === 'mucho' ? 'Si tomás todos los días, el de 1 kg te sale más barato por mate.' : '';
    return `
      <div class="nq-main">
        <span class="nq-badge">🏆 Tu yerba ideal</span>
        <div class="nq-main-body">
          <img src="${atWidth(p.image, 320)}"${imgAttrs(p.image, '(max-width: 768px) 92px, 120px', { maxW: 480, blur: false })} alt="${name}" decoding="async" onerror="handleProductImgError(this)" data-pdp-id="${p.id}" role="link" tabindex="0">
          <div>
            <h3 data-pdp-id="${p.id}" role="link" tabindex="0">${name}</h3>
            <p>${x.pr.why}</p>
            ${reasons.length ? `<ul class="nq-reasons">${reasons.map(r => `<li><i class="fa-solid fa-check"></i> ${r}</li>`).join('')}</ul>` : ''}
          </div>
        </div>
        ${x.g.isYerba && x.g.availableSizes.length > 1 ? `
          <div class="nq-sizes">
            ${x.g.availableSizes.map(k => {
              const v = x.g.variants[k];
              const dis = v.stockStatus === 'sinstock';
              return `<button type="button" class="nq-size ${v.id === p.id ? 'active' : ''}" ${dis ? 'disabled' : ''} data-id="${v.id}">${k === '500g' ? '500 g' : '1 kg'} · ${money(priceOf(v))}</button>`;
            }).join('')}
          </div>` : `<div class="nq-price">${sale ? `<s>${money(p.price)}</s> ` : ''}${money(priceOf(p))} · ${sizeLabel}</div>`}
        ${sizeTip ? `<p class="nq-tip"><i class="fa-regular fa-lightbulb"></i> ${sizeTip}</p>` : ''}
        <button type="button" class="btn btn-dark nq-add" data-id="${p.id}"><i class="fa-solid fa-cart-plus" style="margin-right:8px;"></i>Añadir al carrito</button>
      </div>`;
  }

  function renderQuizResults(box) {
    const a = quiz.answers;
    const ranked = rankResults(a);
    if (!ranked.length) {
      box.innerHTML = `<div class="nq"><p class="nq-hint">No encontramos una yerba con stock para esas respuestas.</p>
        <a class="btn btn-dark" target="_blank" rel="noopener" href="https://wa.me/${WA}">Preguntanos por WhatsApp</a></div>`;
      return;
    }
    const [best, ...rest] = ranked;
    // Alternativas: si eligió con o sin palo, no sugerir del otro estilo
    const alts = rest.filter(x => a.palo === 'any' || x.pr.palo === a.palo).slice(0, 2);
    const summary = QUESTIONS.map(q => (q.options.find(o => o.v === a[q.id]) || {}).t).filter(Boolean).join(', ');
    const waText = encodeURIComponent(`¡Hola Yerbazo! Hice el test y me salió ${getBaseProductTitle(getActiveVariantForGroup(best.g))}. Mis respuestas: ${summary}. ¿Me asesoran?`);
    box.innerHTML = `
      <div class="nq nq-results">
        ${resultCard(best, a, true)}
        ${alts.length ? `<h4 class="nq-alts-title">También te pueden gustar</h4>${alts.map(x => resultCard(x, a, false)).join('')}` : ''}
        <div class="nq-foot">
          <button type="button" class="nq-back" data-act="restart"><i class="fa-solid fa-rotate-left"></i> Hacer el test de nuevo</button>
          <a class="nq-wa" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${waText}"><i class="fa-brands fa-whatsapp"></i> ¿Dudas? Preguntanos</a>
        </div>
      </div>`;
    const addBtn = box.querySelector('.nq-add');
    const ADD_HTML = addBtn.innerHTML;
    const resetMain = () => { addBtn.classList.remove('is-added', 'nq-pop'); addBtn.innerHTML = ADD_HTML; };
    box.querySelectorAll('.nq-size').forEach(b => b.addEventListener('click', () => {
      box.querySelectorAll('.nq-size').forEach(x => x.classList.toggle('active', x === b));
      addBtn.dataset.id = b.dataset.id;
      resetMain();
    }));
    addBtn.addEventListener('click', () => {
      if (addBtn.classList.contains('is-added')) { openCartDrawer(); return; }
      addToCart(Number(addBtn.dataset.id), 1);
      flyToCart(addBtn, box.querySelector('.nq-main-body img'));
      markAdded(addBtn, '<span class="nq-check"><i class="fa-solid fa-check"></i></span>¡Agregada! Ver carrito');
    });
    box.querySelectorAll('.nq-alt-add').forEach(b => {
      b.removeAttribute('onclick');
      b.addEventListener('click', () => {
        if (b.classList.contains('is-added')) { openCartDrawer(); return; }
        addToCart(Number(b.dataset.id), 1);
        flyToCart(b, b.closest('.nq-alt') && b.closest('.nq-alt').querySelector('img'));
        markAdded(b, '<i class="fa-solid fa-check"></i>');
        b.setAttribute('aria-label', 'Agregada. Ver carrito');
      });
    });
    box.querySelector('[data-act="restart"]').addEventListener('click', () => {
      quiz.step = 0; quiz.answers = {}; renderQuiz(); scrollQuizIntoView();
    });
  }

  /* Animación de "agregado": el botón cambia con un pop y un puntito vuela al carrito */
  function markAdded(btn, html) {
    btn.classList.remove('nq-pop');
    void btn.offsetWidth; // reinicia la animación
    btn.classList.add('is-added', 'nq-pop');
    btn.innerHTML = html;
  }

  function flyToCart(fromEl, imgEl) {
    const cartBtn = document.getElementById('cart-toggle-btn');
    if (!cartBtn || !fromEl) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const src = imgEl && imgEl.currentSrc ? imgEl.currentSrc : (imgEl && imgEl.src);
    const startEl = (imgEl && imgEl.getBoundingClientRect().width > 0) ? imgEl : fromEl;
    const a = startEl.getBoundingClientRect();
    const b = cartBtn.getBoundingClientRect();
    const size = src ? Math.min(90, Math.max(56, a.width * 0.6)) : 18;

    const fly = document.createElement('span');
    fly.className = src ? 'fly-thumb' : 'fly-dot';
    if (src) fly.innerHTML = `<img src="${src}" alt="">`;
    fly.style.width = fly.style.height = size + 'px';
    fly.style.left = (a.left + a.width / 2 - size / 2) + 'px';
    fly.style.top = (a.top + a.height / 2 - size / 2) + 'px';
    document.body.appendChild(fly);

    const dx = (b.left + b.width / 2) - (a.left + a.width / 2);
    const dy = (b.top + b.height / 2) - (a.top + a.height / 2);
    const end = 22 / size;
    const anim = fly.animate(reduce ? [
      { opacity: 1 }, { opacity: 0 }
    ] : [
      { transform: 'translate(0,0) scale(0.6) rotate(0deg)', opacity: 0 },
      { transform: 'translate(0,-14px) scale(1.08) rotate(-6deg)', opacity: 1, offset: 0.18 },
      { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 90}px) scale(0.85) rotate(8deg)`, opacity: 1, offset: 0.55 },
      { transform: `translate(${dx}px, ${dy}px) scale(${end}) rotate(0deg)`, opacity: 0.85 }
    ], { duration: reduce ? 200 : 800, easing: 'cubic-bezier(.45,0,.55,1)' });

    // Si el teléfono frena las animaciones (modo ahorro), igual se termina a tiempo
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      fly.remove();
      cartBtn.classList.remove('cart-bump'); void cartBtn.offsetWidth; cartBtn.classList.add('cart-bump');
      const badge = document.getElementById('cart-count');
      if (badge) { badge.classList.remove('badge-pop'); void badge.offsetWidth; badge.classList.add('badge-pop'); }
      // anillo que se expande desde el carrito
      const ring = document.createElement('span');
      ring.className = 'cart-ring';
      ring.style.left = (b.left + b.width / 2 - 20) + 'px';
      ring.style.top = (b.top + b.height / 2 - 20) + 'px';
      document.body.appendChild(ring);
      // "+1" que sube y se desvanece
      const plus = document.createElement('span');
      plus.className = 'cart-plus1';
      plus.textContent = '+1';
      plus.style.left = (b.left + b.width / 2 - 10) + 'px';
      plus.style.top = (b.top + b.height) + 'px';
      document.body.appendChild(plus);
      setTimeout(() => { ring.remove(); plus.remove(); }, 900);
    };
    anim.onfinish = finish;
    setTimeout(finish, (reduce ? 200 : 800) + 120);
  }

  // Animación para todos los "Añadir" del catálogo, "La más pedida" y la ficha
  let lastAddTrigger = null;
  document.addEventListener('click', e => {
    const btn = e.target.closest && e.target.closest('button');
    lastAddTrigger = (btn && /addToCart\(/.test(btn.getAttribute('onclick') || '')) ? btn : null;
  }, true);

  function visibleImgIn(container) {
    if (!container) return null;
    const box = container.getBoundingClientRect();
    const imgs = [...container.querySelectorAll('img')];
    return imgs.find(im => { const r = im.getBoundingClientRect(); return r.width > 0 && r.left >= box.left - 2 && r.right <= box.right + 2; }) || imgs[0] || null;
  }

  const origAddToCart = window.addToCart;
  window.addToCart = function (id, qty) {
    const trigger = lastAddTrigger;
    lastAddTrigger = null;
    const p = PRODUCTS.find(x => x.id === id);
    let card = trigger && trigger.closest('.product-item, .bs-card, .modal-card');
    const img = visibleImgIn(card);
    const startRect = trigger ? trigger.getBoundingClientRect() : null;
    origAddToCart.apply(this, arguments);
    if (!trigger || !p || p.stockStatus === 'sinstock') return;
    // el botón se reemplaza por el selector de cantidad: lo hacemos aparecer con un rebote
    const ghost = document.createElement('span');
    ghost.style.cssText = `position:fixed;left:${startRect.left}px;top:${startRect.top}px;width:${startRect.width}px;height:${startRect.height}px;pointer-events:none;`;
    document.body.appendChild(ghost);
    flyToCart(ghost, img);
    ghost.remove();
    if (card && !card.isConnected && card.classList.contains('bs-card')) card = document.querySelector(`.bs-card[data-id="${id}"]`);
    const scope = card || document;
    const pill = scope.querySelector(`#action-box-${id} .card-qty-pill`) || (card && card.querySelector('.card-qty-pill'));
    if (pill) { pill.classList.remove('pill-pop'); void pill.offsetWidth; pill.classList.add('pill-pop'); }
    if (card) { card.classList.remove('card-glow'); void card.offsetWidth; card.classList.add('card-glow'); }
  };

  // El test original se arma desde el panel; en esta prueba lo reemplaza el nuevo.
  window.syncQuizData = function () {};
  window.renderQuizStep = function () { renderQuiz(); };

  /* ---------- 8. Encabezado: el contenido arranca justo debajo ---------- */
  function fitHeaderOffset() {
    const header = document.getElementById('main-header');
    if (!header) return;
    const h = header.offsetHeight;
    document.body.style.paddingTop = h + 'px';
    document.documentElement.style.scrollPaddingTop = (h + 8) + 'px';
    document.querySelectorAll('section[id]').forEach(s => { s.style.scrollMarginTop = (h + 8) + 'px'; });
  }

  /* ---------- Menú del celular animado ---------- */
  function setupMenuAnimation() {
    const nav = document.getElementById('nav-menu');
    const btn = document.getElementById('mobile-toggle');
    const overlay = document.getElementById('nav-overlay');
    if (!nav || !btn) return;
    // el overlay va dentro del body para cubrir toda la página
    if (overlay) document.body.appendChild(overlay);
    nav.querySelectorAll('.nav-item').forEach((it, i) => it.style.setProperty('--i', i));
    const sync = () => {
      const open = nav.classList.contains('active');
      btn.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      if (overlay) overlay.classList.toggle('active', open);
    };
    new MutationObserver(sync).observe(nav, { attributes: true, attributeFilter: ['class'] });
    if (overlay) overlay.addEventListener('click', () => nav.classList.remove('active'));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') nav.classList.remove('active'); });
    sync();
  }

  /* ---------- Arranque ---------- */
  const origRenderProducts = window.renderProducts;
  window.renderProducts = function () {
    origRenderProducts.apply(this, arguments);
    safe(renderBestsellers);
    safe(renderPromoStrip);
    safe(toggleComingSoon);
    safe(toggleMateUnico);
  };

  // Un error en una mejora no debe frenar el resto de la tienda
  function safe(fn) {
    try { fn(); } catch (e) { console.warn('Mejora con error:', e); }
  }

  /* Cuando se carguen mates o bombillas desde el panel, se oculta el aviso "Próximamente" */
  function toggleComingSoon() {
    const box = document.getElementById('coming-soon-mates');
    if (!box || typeof PRODUCTS === 'undefined') return;
    const hay = PRODUCTS.some(p => p.category === 'mates' || p.category === 'bombillas');
    box.style.display = hay ? 'none' : '';
  }

  /* En la pestaña Mates, un cartel chico: no hay dos mates iguales */
  function toggleMateUnico() {
    const grid = document.getElementById('products-grid');
    if (!grid) return;
    let box = document.getElementById('mate-unico-catalogo');
    const filtro = (typeof currentFilter !== 'undefined') ? currentFilter : 'all';
    const hayMates = typeof PRODUCTS !== 'undefined' && PRODUCTS.some(p => p.category === 'mates');
    const ver = filtro === 'mates' && hayMates;
    if (!ver) { if (box) box.hidden = true; return; }
    if (!box) {
      box = document.createElement('aside');
      box.id = 'mate-unico-catalogo';
      box.className = 'mate-unico mate-unico--catalogo';
      box.innerHTML = '<i class="fa-solid fa-seedling" aria-hidden="true"></i>' +
        '<div><strong>No hay dos mates iguales</strong>' +
        '<p>La calabaza es un fruto y cada una crece a su manera, igual que la veta de la madera. Por eso cada mate es único.</p></div>';
      grid.parentNode.insertBefore(box, grid);
    }
    box.hidden = false;
  }

  function startMejoras() {
    safe(fitHeaderOffset);
    window.addEventListener('resize', fitHeaderOffset);
    safe(setupCheckoutForm);
    safe(setupClearCart);
    safe(setupCartDrawerFeel);
    safe(restoreCart);
    safe(renderBestsellers);
    safe(renderPromoStrip);
    safe(renderQuiz);
    safe(setupMenuAnimation);
    // Cerrar el menú del celular al tocar una opción
    document.querySelectorAll('#nav-menu .nav-item').forEach(a => a.addEventListener('click', () => {
      const nm = document.getElementById('nav-menu');
      if (nm) nm.classList.remove('active');
    }));
    window.__yerbazoMejorasReady = true;
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startMejoras);
  } else {
    startMejoras();
  }
})();
