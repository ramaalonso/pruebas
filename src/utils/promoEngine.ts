// ============================================================================
// Yerbazo promo engine
// Core idea: yerbas leave a thin margin (~13-18% of price), accessories and
// mates leave a wide one (30-66%). So discounts go on the accessory/mate,
// never on a best-selling yerba alone. Every promo is compared against what
// Yerbazo would earn WITHOUT the promo, and must keep >= 7% margin.
// ============================================================================
import { CatalogProduct, MateBombillaItem, ProductPerformance, SaleTransaction, WebStoreData } from '../types';
import { normalizeProductName } from './dataParser';

export const MIN_PROMO_MARGIN = 7; // % of promo price (Rama's rule: below this, don't even show it)
const RECENT_DAYS = 60;

export type PromoTipo = 'ticket' | 'regalo' | 'stock';

export interface PromoItem {
  nombre: string;
  cantidad: number;
  precioUnit: number;
  costoUnit: number;
  imagen?: string;
  esRegalo?: boolean;
}

export interface SmartPromo {
  id: string;
  tipo: PromoTipo;
  titulo: string;
  bajada: string;            // what the customer gets, in one line
  items: PromoItem[];
  precioLista: number;       // sum of regular prices
  costo: number;             // sum of costs
  descuento: number;         // $ off the list price (gift price for "regalo")
  descuentoMax: number;      // largest $ discount that keeps the promo worth it
  pasoDescuento: number;     // stepper increment (0 = not adjustable)
  gananciaBase: number;      // what you'd earn without the promo
  baseLabel: string;         // explains gananciaBase
  alcanzaPara: number;       // how many promos current stock allows
  porque: string;            // why it's recommended, one line
  condicion?: string;        // extra condition (break-even for gifts)
  capitalParado?: number;    // stock at cost being freed (stock promos)
  descuentoSobre: string;    // name of the product that carries the discount
  activaEnWeb?: boolean;     // promo already configured in yerbazo.com.ar admin
  desglose?: DesgloseYerba[]; // cost & margin depending on which yerba the customer picks
}

export interface DesgloseYerba {
  nombre: string;
  paquetes: number;
  precio: number;
  costo: number;
  ganancia: number;
  margen: number;
}

export interface PromoMath {
  precioPromo: number;
  ganancia: number;
  margen: number;
  gananciaExtra: number;
  ahorroCliente: number;
  viable: boolean;
}

export interface NoPromoItem {
  nombre: string;
  motivo: string;
  detalle: string;
}

export interface PromoContext {
  margenYerbas: number;        // avg margin % on price for yerbas with sales
  margenAccesorios: number;    // avg margin % for accessories + mates with stock
  pedidoPromedioKg: number;
  capitalParadoTotal: number;
  diasAnalizados: number;
  fechaReferencia: string;
}

export interface PromoPlan {
  promos: SmartPromo[];
  noPromocionar: NoPromoItem[];
  contexto: PromoContext;
}

const floorTo = (n: number, step: number) => Math.max(0, Math.floor(n / step) * step);

export function computePromoMath(p: SmartPromo, descuento: number = p.descuento): PromoMath {
  const precioPromo = p.precioLista - descuento;
  const ganancia = precioPromo - p.costo;
  const margen = precioPromo > 0 ? (ganancia / precioPromo) * 100 : 0;
  const gananciaExtra = ganancia - p.gananciaBase;
  const viable = margen >= MIN_PROMO_MARGIN && (p.tipo === 'stock' || gananciaExtra > 0);
  return { precioPromo, ganancia, margen, gananciaExtra, ahorroCliente: descuento, viable };
}

/** Margin left if the customer also applies a web coupon of `couponPct` on top of the promo price. */
export function marginWithCoupon(p: SmartPromo, descuento: number, couponPct: number): number {
  const precio = (p.precioLista - descuento) * (1 - couponPct / 100);
  return precio > 0 ? ((precio - p.costo) / precio) * 100 : 0;
}

interface Producto {
  key: string;
  nombre: string;
  grupo: 'yerba' | 'accesorio' | 'mate';
  precio: number;
  costo: number;
  stock: number;
  vendidasTotal: number;
  recientes: number;     // units sold in the recent window
  imagen?: string;
  kg: number;            // 1, 0.5 or 0 (non-yerba)
}

const ganancia = (p: Producto) => p.precio - p.costo;
const margenPct = (p: Producto) => (p.precio > 0 ? (ganancia(p) / p.precio) * 100 : 0);
const diasCobertura = (p: Producto, dias: number) =>
  p.recientes > 0 ? Math.round(p.stock / (p.recientes / dias)) : Infinity;

function kgFromName(norm: string): number {
  if (/1\s?kg/.test(norm)) return 1;
  if (/500\s?g/.test(norm)) return 0.5;
  return 0;
}

function prettyName(nombre: string): string {
  const clean = nombre.replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
  return clean.charAt(0).toUpperCase() + clean.slice(1);
}

export function buildPromoPlan(params: {
  ventas: SaleTransaction[];
  catalog: CatalogProduct[];
  matesBombillas: MateBombillaItem[];
  performances: ProductPerformance[];
  webStore?: WebStoreData;
}): PromoPlan {
  const { ventas, catalog, matesBombillas, performances } = params;

  // ---- Reference date = latest sale (robust if the sheet stops being updated)
  const fechas = ventas
    .map(v => (v.fechaObj ? new Date(v.fechaObj).getTime() : NaN))
    .filter(t => !isNaN(t));
  const ref = fechas.length > 0 ? Math.max(...fechas) : Date.now();
  const desde = ref - RECENT_DAYS * 24 * 60 * 60 * 1000;

  // ---- Units sold recently, and average kg per order
  const recientes = new Map<string, number>();
  let kgTotal = 0;
  let pedidosConYerba = 0;
  for (const v of ventas) {
    const t = v.fechaObj ? new Date(v.fechaObj).getTime() : NaN;
    const esReciente = !isNaN(t) && t >= desde && t <= ref;
    let kgPedido = 0;
    for (const it of v.items) {
      const norm = normalizeProductName(it.producto);
      kgPedido += kgFromName(norm) * it.cantidad;
      if (esReciente) recientes.set(norm, (recientes.get(norm) || 0) + it.cantidad);
    }
    if (esReciente && kgPedido > 0) {
      kgTotal += kgPedido;
      pedidosConYerba += 1;
    }
  }
  const pedidoPromedioKg = pedidosConYerba > 0 ? kgTotal / pedidosConYerba : 1.5;

  const imagenDe = (norm: string) => performances.find(p => p.producto === norm)?.imagenUrl;

  // ---- Unified product list
  const productos: Producto[] = [];
  for (const c of catalog) {
    if (!(c.precioVenta > 0) || !(c.precioCompra > 0)) continue;
    const grupo = c.categoria === 'Yerbas' ? 'yerba' : c.categoria === 'Accesorios' ? 'accesorio' : 'mate';
    productos.push({
      key: c.nombreNormalizado,
      nombre: prettyName(c.nombre),
      grupo,
      precio: c.precioVenta,
      costo: c.precioCompra,
      stock: Math.max(0, c.restantes),
      vendidasTotal: c.vendidas,
      recientes: recientes.get(c.nombreNormalizado) || 0,
      imagen: imagenDe(c.nombreNormalizado),
      kg: grupo === 'yerba' ? kgFromName(c.nombreNormalizado) : 0
    });
  }
  for (const m of matesBombillas) {
    const norm = normalizeProductName(m.producto);
    if (productos.some(p => p.key === norm)) continue;
    if (!(m.precioVenta > 0) || !(m.precioCompra > 0)) continue;
    productos.push({
      key: norm,
      nombre: prettyName(m.producto),
      grupo: 'mate',
      precio: m.precioVenta,
      costo: m.precioCompra,
      stock: Math.max(0, m.restantes),
      vendidasTotal: m.vendidas,
      recientes: recientes.get(norm) || 0,
      kg: 0
    });
  }

  const yerbas = productos.filter(p => p.grupo === 'yerba');
  const complementos = productos.filter(p => p.grupo !== 'yerba');

  // Best sellers = yerbas people buy anyway (recent units), with enough stock to promote
  const yerbasTop = yerbas
    .filter(y => y.recientes > 0 && y.kg === 1)
    .sort((a, b) => b.recientes - a.recientes);
  const yerbaGancho = yerbasTop.filter(y => y.stock >= 4);

  // Weighted avg gain per kg of what actually sells (for gift break-even)
  const kgVendidos = yerbasTop.reduce((s, y) => s + y.recientes, 0);
  const gananciaPorKg = kgVendidos > 0
    ? yerbasTop.reduce((s, y) => s + ganancia(y) * y.recientes, 0) / kgVendidos
    : 1500;

  const promos: SmartPromo[] = [];
  const usados = new Set<string>(); // avoid repeating the same complement across promos

  // ========================================================================
  // 1) SUBIR EL TICKET: best-selling yerba at full price + accessory with a
  //    discount paid from the accessory's own margin.
  // ========================================================================
  const accesoriosTicket = complementos
    .filter(a => a.grupo === 'accesorio' && a.stock >= 3 && margenPct(a) >= 25)
    .sort((a, b) => ganancia(b) - ganancia(a));

  for (let i = 0; i < Math.min(3, yerbaGancho.length); i++) {
    const y = yerbaGancho[i];
    const acc = accesoriosTicket.find(a => !usados.has(a.key));
    if (!acc) break;
    usados.add(acc.key);

    // Customer sees a real saving on the accessory (~30%), Yerbazo keeps at least half of the accessory gain
    const paso = 250;
    const maxPorGanancia = floorTo(ganancia(acc) * 0.75, paso);
    const descuentoMax = Math.min(floorTo(acc.precio * 0.5, paso), maxPorGanancia);
    const descuento = Math.min(descuentoMax, Math.max(paso, floorTo(Math.min(acc.precio * 0.3, ganancia(acc) * 0.5), paso)));

    promos.push({
      id: `ticket-${y.key}-${acc.key}`,
      tipo: 'ticket',
      titulo: `${y.nombre} + ${acc.nombre} con descuento`,
      bajada: `Quien compra ${y.nombre} se lleva ${acc.nombre} más barato.`,
      items: [
        { nombre: y.nombre, cantidad: 1, precioUnit: y.precio, costoUnit: y.costo, imagen: y.imagen },
        { nombre: acc.nombre, cantidad: 1, precioUnit: acc.precio, costoUnit: acc.costo, imagen: acc.imagen }
      ],
      precioLista: y.precio + acc.precio,
      costo: y.costo + acc.costo,
      descuento,
      descuentoMax,
      pasoDescuento: paso,
      gananciaBase: ganancia(y),
      baseLabel: `vender solo la ${y.nombre}`,
      alcanzaPara: Math.min(y.stock, acc.stock),
      porque: `${y.nombre} es de lo que más sale (${y.recientes} u. en ${RECENT_DAYS} días). El descuento sale del margen del accesorio (${Math.round(margenPct(acc))}%), no de la yerba (${Math.round(margenPct(y))}%).`,
      descuentoSobre: acc.nombre
    });
  }

  // ========================================================================
  // 2) REGALO POR CANTIDAD: buy N kg (any yerba) and get a cheap-to-us,
  //    high-perceived-value accessory. N is set just above the average order.
  // ========================================================================
  const kgObjetivo = Math.max(2, Math.ceil(pedidoPromedioKg + 0.5));
  // Cheapest-to-us gift first (that's what decides if it pays off), not already used in another promo
  const regalables = complementos
    .filter(a => a.grupo === 'accesorio' && a.stock >= 3 && a.precio / a.costo >= 2 && !usados.has(a.key))
    .map(a => ({ a, lento: diasCobertura(a, RECENT_DAYS) > 75 }))
    .sort((x, y) => x.a.costo - y.a.costo);

  const ejemploYerba = yerbaGancho[0];

  // Share of historical orders reaching a kg threshold (how many get the gift "for free")
  const kgPorPedido = ventas
    .map(v => v.items.reduce((s, it) => s + kgFromName(normalizeProductName(it.producto)) * it.cantidad, 0))
    .filter(k => k > 0);
  const pctPedidos = (cond: (k: number) => boolean) =>
    kgPorPedido.length > 0 ? (kgPorPedido.filter(cond).length / kgPorPedido.length) * 100 : 0;

  // ---- Gift promos already live on the web (Firebase store.promos) take priority over suggestions
  const webPromos = (params.webStore?.promos || []).filter(pr => pr.active !== false && pr.giftProductId);
  const webProducts = params.webStore?.products || [];
  for (const wp of webPromos) {
    const giftWeb = webProducts.find(p => Number(p.id) === Number(wp.giftProductId));
    if (!giftWeb) continue;
    const tituloNorm = normalizeProductName(giftWeb.title);
    // Match web product to the sheet: exact name, else same name prefix with the same price, else the costliest (conservative)
    const candidatos = complementos.filter(c => c.key === tituloNorm || c.key.startsWith(tituloNorm) || tituloNorm.startsWith(c.key));
    const regalo =
      candidatos.find(c => c.key === tituloNorm) ||
      candidatos.find(c => c.precio === giftWeb.price) ||
      [...candidatos].sort((a, b) => b.costo - a.costo)[0];
    if (!regalo) continue;

    const qty = wp.giftQty;
    const costoRegalo = regalo.costo * qty;
    const desglose: DesgloseYerba[] = yerbas
      .filter(y => y.stock > 0 && y.kg > 0)
      .map(y => {
        const paquetes = Math.ceil(wp.minKg / y.kg);
        const precio = y.precio * paquetes;
        const costo = y.costo * paquetes + costoRegalo;
        const gan = precio - costo;
        return { nombre: y.nombre, paquetes, precio, costo, ganancia: gan, margen: precio > 0 ? (gan / precio) * 100 : 0 };
      })
      .sort((a, b) => a.margen - b.margen);

    const ej = ejemploYerba || yerbas.find(y => y.kg === 1 && y.stock > 0);
    if (!ej) continue;
    const paquetesEj = Math.ceil(wp.minKg / ej.kg);
    const yaLlegan = pctPedidos(k => k >= wp.minKg);
    const cerca = pctPedidos(k => k >= wp.minKg - 1 && k < wp.minKg);
    const peor = desglose[0];

    promos.push({
      id: `web-regalo-${wp.id}`,
      tipo: 'regalo',
      titulo: `Llevá ${wp.minKg} kg y te regalamos ${qty > 1 ? `${qty} ` : ''}${regalo.nombre}`,
      bajada: `Promo activa en yerbazo.com.ar: con ${wp.minKg} kg de cualquier yerba, ${regalo.nombre} de regalo.`,
      items: [
        { nombre: `${ej.nombre} (ejemplo: vale cualquier yerba)`, cantidad: paquetesEj, precioUnit: ej.precio, costoUnit: ej.costo, imagen: ej.imagen },
        { nombre: regalo.nombre, cantidad: qty, precioUnit: regalo.precio, costoUnit: regalo.costo, imagen: giftWeb.image || regalo.imagen, esRegalo: true }
      ],
      precioLista: ej.precio * paquetesEj + regalo.precio * qty,
      costo: ej.costo * paquetesEj + costoRegalo,
      descuento: regalo.precio * qty,
      descuentoMax: regalo.precio * qty,
      pasoDescuento: 0,
      gananciaBase: Math.round(pedidoPromedioKg * gananciaPorKg),
      baseLabel: `un pedido promedio (${pedidoPromedioKg.toFixed(1)} kg)`,
      alcanzaPara: Math.floor(regalo.stock / qty),
      porque: `El ${yaLlegan.toFixed(0)}% de tus pedidos ya llega a ${wp.minKg} kg: esos clientes se llevan el regalo sin comprar más. Los que más pueden subir son el ${cerca.toFixed(0)}% que pide entre ${wp.minKg - 1} y ${wp.minKg} kg.`,
      condicion: peor
        ? `Peor caso: con ${peor.paquetes}× ${peor.nombre} ganás ${'$' + Math.round(peor.ganancia).toLocaleString('es-AR')} (${peor.margen.toFixed(1)}% de margen)${peor.margen < MIN_PROMO_MARGIN ? ', debajo de tu mínimo del 7%' : ''}.`
        : undefined,
      descuentoSobre: regalo.nombre,
      activaEnWeb: true,
      desglose
    });
    usados.add(regalo.key);
  }

  if (ejemploYerba && webPromos.length === 0) {
    for (const { a: regalo, lento } of regalables.slice(0, 2)) {
      const costoPedido = ejemploYerba.costo * kgObjetivo + regalo.costo;
      const listaPedido = ejemploYerba.precio * kgObjetivo + regalo.precio;
      const gananciaBase = Math.round(pedidoPromedioKg * gananciaPorKg);
      const kgExtraEquilibrio = regalo.costo / gananciaPorKg;
      promos.push({
        id: `regalo-${regalo.key}`,
        tipo: 'regalo',
        titulo: `Llevá ${kgObjetivo} kg y te regalamos ${regalo.nombre}`,
        bajada: `Con ${kgObjetivo} yerbas de 1 kg (cualquier marca) el ${regalo.nombre} va de regalo.`,
        items: [
          { nombre: `${ejemploYerba.nombre} (ejemplo: vale cualquier yerba de 1 kg)`, cantidad: kgObjetivo, precioUnit: ejemploYerba.precio, costoUnit: ejemploYerba.costo, imagen: ejemploYerba.imagen },
          { nombre: regalo.nombre, cantidad: 1, precioUnit: regalo.precio, costoUnit: regalo.costo, imagen: regalo.imagen, esRegalo: true }
        ],
        precioLista: listaPedido,
        costo: costoPedido,
        descuento: regalo.precio,
        descuentoMax: regalo.precio,
        pasoDescuento: 0,
        gananciaBase,
        baseLabel: `un pedido promedio (${pedidoPromedioKg.toFixed(1)} kg)`,
        alcanzaPara: regalo.stock,
        porque: `Para el cliente vale $${regalo.precio.toLocaleString('es-AR')}, a vos te cuesta $${regalo.costo.toLocaleString('es-AR')}.${lento ? ` Además tenés ${regalo.stock} u. que casi no rotan.` : ''}`,
        condicion: `Se paga sola si el cliente suma ${kgExtraEquilibrio <= 1 ? '1 kg' : `${Math.ceil(kgExtraEquilibrio)} kg`} más de lo que iba a llevar. Hoy el pedido promedio es de ${pedidoPromedioKg.toFixed(1)} kg.`,
        descuentoSobre: regalo.nombre
      });
      usados.add(regalo.key);
    }
  }

  // ========================================================================
  // 3) MOVER STOCK PARADO: items with stock and little/no recent rotation.
  //    Mates/accessories go in a kit with a best-selling yerba (visibility),
  //    slow yerbas get a moderate price cut that keeps the minimum margin.
  // ========================================================================
  const parados = productos
    .filter(p => {
      if (usados.has(p.key)) return false;
      const minStock = p.grupo === 'mate' ? 1 : 2;
      if (p.stock < minStock) return false;
      return p.recientes === 0 || diasCobertura(p, RECENT_DAYS) > 90;
    })
    .sort((a, b) => b.stock * b.costo - a.stock * a.costo);

  const ganchoKit = yerbaGancho[0];
  for (const p of parados.slice(0, 5)) {
    const capital = p.stock * p.costo;
    if (p.grupo === 'yerba') {
      // Largest price cut (step $100, max 15%) that keeps >= MIN margin
      const paso = 100;
      const maxPorMargen = floorTo(p.precio - p.costo / (1 - (MIN_PROMO_MARGIN + 0.5) / 100), paso);
      const descuentoMax = Math.min(maxPorMargen, floorTo(p.precio * 0.15, paso));
      if (descuentoMax < paso) continue;
      const descuento = descuentoMax;
      promos.push({
        id: `stock-${p.key}`,
        tipo: 'stock',
        titulo: `${p.nombre} a precio de liquidación`,
        bajada: `${p.nombre} con $${descuento.toLocaleString('es-AR')} de descuento hasta agotar stock.`,
        items: [{ nombre: p.nombre, cantidad: 1, precioUnit: p.precio, costoUnit: p.costo, imagen: p.imagen }],
        precioLista: p.precio,
        costo: p.costo,
        descuento,
        descuentoMax,
        pasoDescuento: paso,
        gananciaBase: 0,
        baseLabel: 'hoy no se vende',
        alcanzaPara: p.stock,
        porque: p.recientes === 0
          ? `No se vendió en ${RECENT_DAYS} días y tenés ${p.stock} u. paradas.`
          : `Se vende muy lento (${p.recientes} u. en ${RECENT_DAYS} días) para las ${p.stock} u. que tenés.`,
        capitalParado: capital,
        descuentoSobre: p.nombre
      });
    } else if (ganchoKit) {
      // Kit: slow mate/accessory + best-selling yerba; discount comes from the slow item's margin
      const paso = p.precio >= 15000 ? 1000 : 250;
      const descuentoMax = Math.min(floorTo(p.precio * 0.3, paso), floorTo(ganancia(p) * 0.7, paso));
      if (descuentoMax < paso) continue;
      const descuento = Math.min(descuentoMax, Math.max(paso, floorTo(p.precio * 0.2, paso)));
      promos.push({
        id: `stock-kit-${p.key}`,
        tipo: 'stock',
        titulo: `Kit ${p.nombre} + ${ganchoKit.nombre}`,
        bajada: `${p.nombre} junto a ${ganchoKit.nombre}, con descuento en el ${p.grupo === 'mate' ? 'mate/bombilla' : 'accesorio'}.`,
        items: [
          { nombre: p.nombre, cantidad: 1, precioUnit: p.precio, costoUnit: p.costo, imagen: p.imagen },
          { nombre: ganchoKit.nombre, cantidad: 1, precioUnit: ganchoKit.precio, costoUnit: ganchoKit.costo, imagen: ganchoKit.imagen }
        ],
        precioLista: p.precio + ganchoKit.precio,
        costo: p.costo + ganchoKit.costo,
        descuento,
        descuentoMax,
        pasoDescuento: paso,
        gananciaBase: 0,
        baseLabel: 'hoy no se vende',
        alcanzaPara: Math.min(p.stock, ganchoKit.stock),
        porque: p.recientes === 0
          ? `${p.nombre} no se vendió en ${RECENT_DAYS} días: hay $${capital.toLocaleString('es-AR')} parados al costo. Va con la yerba que más sale para que se vea.`
          : `${p.nombre} rota lento y tiene $${capital.toLocaleString('es-AR')} parados al costo.`,
        capitalParado: capital,
        descuentoSobre: p.nombre
      });
    }
  }

  // ========================================================================
  // 4) NO PROMOCIONAR: yerbas that will run out anyway or whose margin is too thin
  // ========================================================================
  const noPromocionar: NoPromoItem[] = [];
  for (const y of yerbas) {
    if (y.recientes === 0) continue;
    const cob = diasCobertura(y, RECENT_DAYS);
    if (y.stock <= 0) {
      noPromocionar.push({ nombre: y.nombre, motivo: 'Sin stock', detalle: 'Tiene demanda pero no hay unidades. Reponer antes de cualquier promo.' });
    } else if (cob < 14) {
      noPromocionar.push({
        nombre: y.nombre,
        motivo: 'Se agota sola',
        detalle: `Quedan ${y.stock} u. y al ritmo actual duran ≈${Math.max(1, cob)} días. No hace falta empujarla.`
      });
    } else if (y.stock <= 3) {
      noPromocionar.push({
        nombre: y.nombre,
        motivo: 'Poco stock',
        detalle: `Quedan solo ${y.stock} u. Una promo la dejaría sin stock para tus clientes de siempre.`
      });
    } else if (margenPct(y) < 13) {
      noPromocionar.push({
        nombre: y.nombre,
        motivo: 'Margen muy fino',
        detalle: `Te deja $${ganancia(y).toLocaleString('es-AR')} (${margenPct(y).toFixed(0)}%). Cualquier descuento se lo come.`
      });
    }
  }

  // ---- Context numbers for the header
  const avgMargin = (list: Producto[]) => {
    const venta = list.reduce((s, p) => s + p.precio, 0);
    const gan = list.reduce((s, p) => s + ganancia(p), 0);
    return venta > 0 ? (gan / venta) * 100 : 0;
  };
  const capitalParadoTotal = parados.reduce((s, p) => s + p.stock * p.costo, 0);

  return {
    // Live web promos are always shown (they're already running), suggestions only if they pay off
    promos: promos.filter(p => p.activaEnWeb || computePromoMath(p).viable),
    noPromocionar,
    contexto: {
      margenYerbas: avgMargin(yerbasTop.length > 0 ? yerbasTop : yerbas),
      margenAccesorios: avgMargin(complementos.filter(c => c.stock > 0)),
      pedidoPromedioKg,
      capitalParadoTotal,
      diasAnalizados: RECENT_DAYS,
      fechaReferencia: new Date(ref).toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' })
    }
  };
}

export function buildWhatsAppMessage(p: SmartPromo, descuento: number): string {
  const m = computePromoMath(p, descuento);
  const $ = (n: number) => `$${Math.round(n).toLocaleString('es-AR')}`;
  if (p.tipo === 'ticket') {
    const [y, acc] = p.items;
    return `🧉 ¡Promo Yerbazo! Llevando tu ${y.nombre}, sumá un ${acc.nombre} a solo ${$(acc.precioUnit - descuento)} (precio normal ${$(acc.precioUnit)}). Todo por ${$(m.precioPromo)}. ¿Te lo agrego al pedido?`;
  }
  if (p.tipo === 'regalo' && p.activaEnWeb) {
    const regalo = p.items.find(i => i.esRegalo);
    const kg = p.titulo.match(/Llevá ([\d.,]+) kg/)?.[1] || '';
    return `🎁 Promo Yerbazo: llevando ${kg} kg de yerba (la que quieras, podés combinar) te regalamos un ${regalo?.nombre} (vale ${$(regalo?.precioUnit || 0)}). Pedilo en yerbazo.com.ar o respondé este mensaje y te lo armo. 🧉`;
  }
  if (p.tipo === 'regalo') {
    const regalo = p.items.find(i => i.esRegalo);
    const kg = p.items[0].cantidad;
    return `🎁 Esta semana en Yerbazo: llevando ${kg} yerbas de 1 kg (la marca que quieras) te regalamos un ${regalo?.nombre} (vale ${$(regalo?.precioUnit || 0)}). ¿Armamos tu pedido?`;
  }
  if (p.items.length === 1) {
    const it = p.items[0];
    return `🧉 Oferta Yerbazo: ${it.nombre} a ${$(m.precioPromo)} (antes ${$(it.precioUnit)}). Hasta agotar stock. ¿Te guardo una?`;
  }
  const [slow, yerba] = p.items;
  return `🧉 Kit Yerbazo: ${slow.nombre} + ${yerba.nombre} por ${$(m.precioPromo)} (ahorrás ${$(descuento)}). Ideal para regalar o estrenar mate. ¿Te lo reservo?`;
}
