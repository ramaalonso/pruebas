/* Precios y stock al día en las páginas de categoría y de producto.
   El HTML ya trae los datos; esto los corrige si cambiaron en el panel. */
(function () {
  'use strict';
  if (!window.fetch) return;
  function pesos(n) { return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g, '.'); }
  function precio(p) { return p.isSale && p.salePrice > 0 ? p.salePrice : p.price; }
  function poner(el, texto) { if (el && el.textContent !== texto) el.textContent = texto; }

  fetch('https://yerbazo-default-rtdb.firebaseio.com/store/products.json').then(function (r) {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }).then(function (lista) {
    var porId = {};
    Object.keys(lista || {}).forEach(function (k) { if (lista[k]) porId[lista[k].id] = lista[k]; });

    document.querySelectorAll('[data-id]').forEach(function (fila) {
      var p = porId[fila.getAttribute('data-id')];
      if (!p || !precio(p)) return;
      var hay = p.stockStatus !== 'sinstock', caja = fila.querySelector('.precio');
      var cambio = caja.querySelector('b').textContent !== pesos(precio(p));
      poner(caja.querySelector('b'), pesos(precio(p)));
      if (cambio) caja.querySelectorAll('s, small').forEach(function (x) { x.remove(); });
      if (fila.hasAttribute('data-kg')) {
        poner(fila.querySelector('.kilo'), pesos(precio(p) / Number(fila.getAttribute('data-kg'))));
        fila.hidden = !hay;
      } else {
        fila.classList.toggle('agotada', !hay);
        poner(fila.querySelector('.boton'), hay ? 'Comprar' : 'Sin stock');
      }
    });

    document.querySelectorAll('[data-ids]').forEach(function (t) {
      var ps = t.getAttribute('data-ids').split(',').map(function (id) { return porId[id]; }).filter(Boolean);
      if (!ps.length) return;
      var con = ps.filter(function (p) { return p.stockStatus !== 'sinstock'; });
      var montos = (con.length ? con : ps).map(precio).filter(Boolean);
      if (montos.length) poner(t.querySelector('.precio b'), pesos(Math.min.apply(null, montos)));
      t.classList.toggle('agotada', !con.length);
      t.querySelector('.aviso').hidden = con.length > 0;
    });
  }).catch(function () { /* quedan los precios que trae la página */ });
})();
