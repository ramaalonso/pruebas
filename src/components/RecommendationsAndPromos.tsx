import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Gift,
  Info,
  Minus,
  PackageOpen,
  Plus,
  RefreshCw,
  ShoppingBag,
  Ban,
  Tag,
  TrendingUp,
  Wallet,
  Scale,
  MessageCircle
} from 'lucide-react';
import {
  CatalogProduct,
  ComboOpportunity,
  MateBombillaItem,
  ProductPerformance,
  SaleTransaction,
  WebStoreData
} from '../types';
import {
  buildPromoPlan,
  buildWhatsAppMessage,
  computePromoMath,
  marginWithCoupon,
  MIN_PROMO_MARGIN,
  PromoTipo,
  SmartPromo
} from '../utils/promoEngine';

interface RecommendationsAndPromosProps {
  performances: ProductPerformance[];
  combos?: ComboOpportunity[];
  catalog?: CatalogProduct[];
  ventas?: SaleTransaction[];
  matesBombillas?: MateBombillaItem[];
  selectedMonth?: string;
  onSync?: () => Promise<void>;
  onSyncWebStore?: () => Promise<WebStoreData>;
  isSyncing?: boolean;
  lastSyncTime?: string | Date | null;
  webStore?: WebStoreData;
}

const ars = (n: number) => `$${Math.round(n).toLocaleString('es-AR')}`;

const SECTIONS: { tipo: PromoTipo; titulo: string; explica: string; icon: React.ElementType; color: string }[] = [
  {
    tipo: 'ticket',
    titulo: 'Para subir el ticket',
    explica: 'La yerba que más sale va a precio normal y el descuento va en un accesorio. El cliente siente que ahorra y vos ganás más que vendiendo la yerba sola.',
    icon: TrendingUp,
    color: '#0f4b25'
  },
  {
    tipo: 'regalo',
    titulo: 'Regalos por cantidad',
    explica: 'Un regalo que para el cliente vale mucho y a vos te cuesta poco, a cambio de que lleve más kilos que el pedido promedio.',
    icon: Gift,
    color: '#e68628'
  },
  {
    tipo: 'stock',
    titulo: 'Para mover stock parado',
    explica: 'Productos que casi no se vendieron en los últimos 60 días. Cada venta recupera plata que hoy está quieta en el depósito.',
    icon: PackageOpen,
    color: '#7c5a2a'
  }
];

export const RecommendationsAndPromos: React.FC<RecommendationsAndPromosProps> = ({
  performances,
  catalog = [],
  ventas = [],
  matesBombillas = [],
  onSync,
  onSyncWebStore,
  isSyncing = false,
  webStore
}) => {
  const [descuentos, setDescuentos] = useState<Record<string, number>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const plan = useMemo(
    () => buildPromoPlan({ ventas, catalog, matesBombillas, performances, webStore }),
    [ventas, catalog, matesBombillas, performances, webStore]
  );

  const cupon = useMemo(() => {
    const activos = (webStore?.coupons || []).filter(c => c && c.active && c.code && c.code !== '__EMPTY__' && c.discount > 0);
    return activos.sort((a, b) => b.discount - a.discount)[0] || null;
  }, [webStore]);

  const { contexto } = plan;

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      if (onSyncWebStore) await onSyncWebStore();
      if (onSync) await onSync();
      setToast('Precios, stock y cupones actualizados.');
    } catch {
      setToast('No se pudo actualizar. Se muestran los últimos datos guardados.');
    } finally {
      setRefreshing(false);
      setTimeout(() => setToast(null), 3500);
    }
  };

  const handleCopy = async (p: SmartPromo, descuento: number) => {
    const text = buildWhatsAppMessage(p, descuento);
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      // Fallback for browsers that block the async clipboard API
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { ok = document.execCommand('copy'); } catch { ok = false; }
      document.body.removeChild(ta);
    }
    if (ok) {
      setCopiedId(p.id);
      setTimeout(() => setCopiedId(null), 2500);
    } else {
      setToast('No se pudo copiar automáticamente. Probá de nuevo o desde otro navegador.');
      setTimeout(() => setToast(null), 3500);
    }
  };

  return (
    <div className="space-y-5 sm:space-y-8">
      {/* Header */}
      <div className="bg-[#0f4b25] text-[#ece7d7] rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-md border-b-4 border-[#e68628]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-[#e68628] text-stone-900 font-bold text-[10px] sm:text-xs uppercase px-2.5 py-0.5 rounded-full mb-2">
              <Tag className="w-3 h-3" />
              Promociones & Combos
            </div>
            <h2 className="text-xl sm:text-3xl font-black font-display tracking-tight leading-tight">
              Qué promocionar esta semana
            </h2>
            <p className="text-xs sm:text-sm text-[#ece7d7]/80 max-w-3xl mt-1">
              Armado con tus ventas de los últimos {contexto.diasAnalizados} días (hasta el {contexto.fechaReferencia}) y el stock de la planilla.
              Solo aparecen promos que te dejan más ganancia que no hacerlas y al menos {MIN_PROMO_MARGIN}% de margen.
            </p>
          </div>
          <button
            type="button"
            onClick={handleRefresh}
            disabled={refreshing || isSyncing}
            className="self-start md:self-auto inline-flex items-center gap-2 bg-[#ece7d7] text-[#0f4b25] font-bold text-xs sm:text-sm px-3.5 py-2 rounded-xl hover:bg-white disabled:opacity-60 cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing || isSyncing ? 'animate-spin' : ''}`} />
            {refreshing || isSyncing ? 'Actualizando…' : 'Actualizar datos'}
          </button>
        </div>
        {toast && <p className="mt-3 text-xs font-bold text-[#e68628]">{toast}</p>}
      </div>

      {/* The rule, with real numbers */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
        <ContextTile
          icon={Scale}
          label="Margen de tus yerbas"
          value={`${contexto.margenYerbas.toFixed(0)}%`}
          note="Fino: no les hagas descuento solas"
          tone="warn"
        />
        <ContextTile
          icon={ShoppingBag}
          label="Margen accesorios y mates"
          value={`${contexto.margenAccesorios.toFixed(0)}%`}
          note="Acá sale el descuento"
          tone="good"
        />
        <ContextTile
          icon={TrendingUp}
          label="Pedido promedio"
          value={`${contexto.pedidoPromedioKg.toFixed(1)} kg`}
          note="Los regalos apuntan a subirlo"
        />
        <ContextTile
          icon={Wallet}
          label="Stock parado (al costo)"
          value={ars(contexto.capitalParadoTotal)}
          note={`Sin rotar en ${contexto.diasAnalizados} días`}
        />
      </div>

      {cupon && (
        <div className="flex items-start gap-2 bg-amber-50 border border-amber-300 text-amber-900 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm">
          <Info className="w-4 h-4 mt-0.5 shrink-0" />
          <span>
            Cupón web activo: <b>{cupon.code}</b> ({cupon.discount}% OFF). Las promos que con el cupón encima quedarían
            debajo del {MIN_PROMO_MARGIN}% están marcadas <b>“Solo por WhatsApp”</b>: no las publiques en la web.
          </span>
        </div>
      )}

      {/* Quick nav */}
      <div className="flex flex-wrap gap-2">
        {SECTIONS.map(s => {
          const n = plan.promos.filter(p => p.tipo === s.tipo).length;
          return (
            <a
              key={s.tipo}
              href={`#promos-${s.tipo}`}
              className="inline-flex items-center gap-1.5 bg-white border border-stone-200 rounded-full px-3 py-1.5 text-xs font-bold text-stone-700 hover:border-[#0f4b25]"
            >
              <s.icon className="w-3.5 h-3.5" style={{ color: s.color }} />
              {s.titulo}
              <span className="bg-stone-100 rounded-full px-1.5">{n}</span>
            </a>
          );
        })}
        <a
          href="#promos-no"
          className="inline-flex items-center gap-1.5 bg-white border border-stone-200 rounded-full px-3 py-1.5 text-xs font-bold text-stone-700 hover:border-rose-400"
        >
          <Ban className="w-3.5 h-3.5 text-rose-600" />
          No promocionar
          <span className="bg-stone-100 rounded-full px-1.5">{plan.noPromocionar.length}</span>
        </a>
      </div>

      {/* Promo sections */}
      {SECTIONS.map(s => {
        const lista = plan.promos.filter(p => p.tipo === s.tipo);
        return (
          <section key={s.tipo} id={`promos-${s.tipo}`} className="scroll-mt-24">
            <div className="flex items-start gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${s.color}1a` }}>
                <s.icon className="w-5 h-5" style={{ color: s.color }} />
              </div>
              <div>
                <h3 className="text-base sm:text-xl font-black text-stone-900 font-display">{s.titulo}</h3>
                <p className="text-xs sm:text-sm text-stone-600 max-w-3xl">{s.explica}</p>
              </div>
            </div>
            {lista.length === 0 ? (
              <p className="text-sm text-stone-500 bg-white border border-dashed border-stone-300 rounded-xl p-4">
                Con los datos actuales no hay una promo de este tipo que convenga.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
                {lista.map(p => (
                  <PromoCard
                    key={p.id}
                    promo={p}
                    color={s.color}
                    descuento={descuentos[p.id] ?? p.descuento}
                    onDescuento={d => setDescuentos(prev => ({ ...prev, [p.id]: d }))}
                    cuponPct={cupon?.discount}
                    copied={copiedId === p.id}
                    onCopy={handleCopy}
                  />
                ))}
              </div>
            )}
          </section>
        );
      })}

      {/* Do-not-promote list */}
      <section id="promos-no" className="scroll-mt-24">
        <div className="flex items-start gap-2.5 mb-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 bg-rose-50">
            <Ban className="w-5 h-5 text-rose-600" />
          </div>
          <div>
            <h3 className="text-base sm:text-xl font-black text-stone-900 font-display">No promocionar ahora</h3>
            <p className="text-xs sm:text-sm text-stone-600 max-w-3xl">
              Hacerles descuento sería regalar plata: se venden igual o el margen no lo aguanta.
            </p>
          </div>
        </div>
        {plan.noPromocionar.length === 0 ? (
          <p className="text-sm text-stone-500 bg-white border border-dashed border-stone-300 rounded-xl p-4">Nada para marcar.</p>
        ) : (
          <div className="bg-white border border-stone-200 rounded-2xl divide-y divide-stone-100">
            {plan.noPromocionar.map(n => (
              <div key={n.nombre} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 px-4 py-2.5">
                <span className="font-bold text-sm text-stone-900 sm:w-64">{n.nombre}</span>
                <span
                  className={`self-start sm:self-auto text-[11px] font-bold px-2 py-0.5 rounded-full ${
                    n.motivo === 'Margen muy fino' ? 'bg-rose-50 text-rose-700' : n.motivo === 'Se agota sola' ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'
                  }`}
                >
                  {n.motivo}
                </span>
                <span className="text-xs text-stone-600">{n.detalle}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

const ContextTile: React.FC<{
  icon: React.ElementType;
  label: string;
  value: string;
  note: string;
  tone?: 'good' | 'warn';
}> = ({ icon: Icon, label, value, note, tone }) => (
  <div className="bg-white border border-stone-200 rounded-2xl p-3 sm:p-4">
    <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-stone-500 uppercase tracking-wide">
      <Icon className="w-3.5 h-3.5" />
      {label}
    </div>
    <div className="text-xl sm:text-3xl font-black text-stone-900 mt-1 tabular-nums">{value}</div>
    <div
      className={`text-[11px] sm:text-xs font-bold mt-0.5 ${
        tone === 'good' ? 'text-emerald-700' : tone === 'warn' ? 'text-[#b8641a]' : 'text-stone-500'
      }`}
    >
      {note}
    </div>
  </div>
);

const PromoCard: React.FC<{
  promo: SmartPromo;
  color: string;
  descuento: number;
  onDescuento: (d: number) => void;
  cuponPct?: number;
  copied: boolean;
  onCopy: (p: SmartPromo, descuento: number) => void;
}> = ({ promo: p, color, descuento, onDescuento, cuponPct, copied, onCopy }) => {
  const m = computePromoMath(p, descuento);
  const paso = p.pasoDescuento;
  const puedeBajar = paso > 0 && descuento - paso >= paso;
  const puedeSubir = paso > 0 && descuento + paso <= p.descuentoMax && computePromoMath(p, descuento + paso).viable;
  const soloWhatsApp = cuponPct ? marginWithCoupon(p, descuento, cuponPct) < MIN_PROMO_MARGIN : false;

  return (
    <article className="bg-white border border-stone-200 rounded-2xl shadow-sm flex flex-col overflow-hidden">
      <div className="h-1.5" style={{ backgroundColor: color }} />
      <div className="p-4 flex flex-col gap-3 flex-1">
        <div>
          {p.activaEnWeb && (
            <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase bg-emerald-600 text-white px-2 py-0.5 rounded-full mb-1.5">
              ● Activa en la web
            </span>
          )}
          <h4 className="font-black text-stone-900 leading-snug">{p.titulo}</h4>
          <p className="text-xs text-stone-600 mt-0.5">{p.bajada}</p>
        </div>

        {/* What's inside */}
        <ul className="space-y-1.5">
          {p.items.map((it, i) => (
            <li key={i} className="flex items-center gap-2.5 text-sm">
              <div className="w-9 h-9 rounded-lg bg-[#f7f5ed] border border-stone-100 overflow-hidden shrink-0 flex items-center justify-center">
                {it.imagen ? (
                  <img src={it.imagen} alt="" loading="lazy" className="w-full h-full object-contain" />
                ) : (
                  <span className="text-base">{it.esRegalo ? '🎁' : '🧉'}</span>
                )}
              </div>
              <span className="flex-1 min-w-0 text-stone-800 leading-tight">
                {it.cantidad > 1 && <b>{it.cantidad}× </b>}
                {it.nombre}
              </span>
              <span className="text-right leading-tight shrink-0">
                {it.esRegalo ? (
                  <span className="text-[11px] font-black bg-[#e68628] text-stone-900 px-2 py-0.5 rounded-full">REGALO</span>
                ) : (
                  <span className="block text-xs text-stone-700 font-bold tabular-nums">{ars(it.precioUnit * it.cantidad)}</span>
                )}
                <span className="block text-[10px] text-stone-400 tabular-nums mt-0.5">costo {ars(it.costoUnit * it.cantidad)}</span>
              </span>
            </li>
          ))}
        </ul>

        {/* Customer price */}
        <div className="flex items-end justify-between bg-[#f7f5ed] rounded-xl px-3 py-2.5">
          <div>
            <div className="text-[11px] font-bold text-stone-500 uppercase">Precio promo</div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-stone-900 tabular-nums">{ars(m.precioPromo)}</span>
              <span className="text-xs text-stone-400 line-through tabular-nums">{ars(p.precioLista)}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[11px] font-bold text-stone-500 uppercase">El cliente ahorra</div>
            <div className="text-base font-black text-[#b8641a] tabular-nums">{ars(m.ahorroCliente)}</div>
          </div>
        </div>

        {/* Your profit */}
        <div className="rounded-xl px-3 py-2.5 bg-emerald-50 border border-emerald-100">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <div className="text-[10px] font-bold text-stone-500 uppercase">Te cuesta</div>
              <div className="text-base font-black text-stone-800 tabular-nums">{ars(p.costo)}</div>
            </div>
            <div className="border-x border-emerald-200">
              <div className="text-[10px] font-bold text-emerald-800 uppercase">Ganás</div>
              <div className="text-base font-black text-emerald-800 tabular-nums">{ars(m.ganancia)}</div>
            </div>
            <div>
              <div className="text-[10px] font-bold text-emerald-800 uppercase">Margen</div>
              <div className="text-base font-black text-emerald-800 tabular-nums">{m.margen.toFixed(1)}%</div>
            </div>
          </div>
          <div className="text-[10px] text-emerald-900/70 text-center mt-1 mb-1.5">
            Margen = ganancia ÷ precio promo · {ars(m.ganancia)} ÷ {ars(m.precioPromo)}
          </div>
          {p.tipo === 'stock' ? (
            <div className="text-xs text-emerald-900/80">
              Hoy no se vende: cada venta es plata nueva. Hay {ars(p.capitalParado || 0)} parados al costo.
            </div>
          ) : (
            <div className="text-xs text-emerald-900/80">
              <b className="tabular-nums">+{ars(m.gananciaExtra)}</b> más que {p.baseLabel} ({ars(p.gananciaBase)}).
            </div>
          )}
        </div>

        {p.condicion && (
          <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5">{p.condicion}</p>
        )}

        {p.desglose && p.desglose.length > 0 && (
          <details className="text-xs border border-stone-200 rounded-lg">
            <summary className="cursor-pointer font-bold text-stone-700 px-2.5 py-1.5">
              Costo y margen según la yerba que elija ({p.desglose.length})
            </summary>
            <div className="max-h-64 overflow-auto">
              <table className="w-full tabular-nums">
                <thead className="bg-stone-50 text-[10px] uppercase text-stone-500 sticky top-0">
                  <tr>
                    <th className="text-left font-bold px-2 py-1">Yerba</th>
                    <th className="text-right font-bold px-2 py-1">Cobrás</th>
                    <th className="text-right font-bold px-2 py-1">Te cuesta</th>
                    <th className="text-right font-bold px-2 py-1">Ganás</th>
                    <th className="text-right font-bold px-2 py-1">Margen</th>
                  </tr>
                </thead>
                <tbody>
                  {p.desglose.map(d => (
                    <tr key={d.nombre} className="border-t border-stone-100">
                      <td className="px-2 py-1 text-stone-800">{d.paquetes}× {d.nombre}</td>
                      <td className="px-2 py-1 text-right">{ars(d.precio)}</td>
                      <td className="px-2 py-1 text-right">{ars(d.costo)}</td>
                      <td className="px-2 py-1 text-right font-bold text-emerald-800">{ars(d.ganancia)}</td>
                      <td className={`px-2 py-1 text-right font-bold ${d.margen < MIN_PROMO_MARGIN ? 'text-rose-700' : 'text-emerald-800'}`}>
                        {d.margen.toFixed(1)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        )}

        <p className="text-xs text-stone-600 flex gap-1.5">
          <Info className="w-3.5 h-3.5 mt-0.5 shrink-0 text-stone-400" />
          <span>{p.porque}</span>
        </p>

        <div className="mt-auto space-y-2.5 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {paso > 0 ? (
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-bold text-stone-500">Descuento:</span>
                <button
                  type="button"
                  aria-label="Bajar descuento"
                  disabled={!puedeBajar}
                  onClick={() => onDescuento(descuento - paso)}
                  className="w-7 h-7 rounded-lg border border-stone-300 flex items-center justify-center disabled:opacity-30 cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-sm font-black tabular-nums w-16 text-center">{ars(descuento)}</span>
                <button
                  type="button"
                  aria-label="Subir descuento"
                  disabled={!puedeSubir}
                  onClick={() => onDescuento(descuento + paso)}
                  className="w-7 h-7 rounded-lg border border-stone-300 flex items-center justify-center disabled:opacity-30 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <span />
            )}
            <span className="text-[11px] font-bold text-stone-500">Alcanza para {p.alcanzaPara} promos</span>
          </div>

          {soloWhatsApp && (
            <div className="text-[11px] font-bold text-rose-700 bg-rose-50 rounded-lg px-2.5 py-1">
              Solo por WhatsApp: con el cupón web encima dejaría menos de {MIN_PROMO_MARGIN}%.
            </div>
          )}

          <button
            type="button"
            onClick={() => onCopy(p, descuento)}
            className={`w-full inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold cursor-pointer transition-colors ${
              copied ? 'bg-emerald-600 text-white' : 'bg-[#0f4b25] text-[#ece7d7] hover:bg-[#0c3d1e]'
            }`}
          >
            {copied ? <Check className="w-4 h-4" /> : <MessageCircle className="w-4 h-4" />}
            {copied ? '¡Mensaje copiado!' : 'Copiar mensaje para WhatsApp'}
            {!copied && <Copy className="w-3.5 h-3.5 opacity-70" />}
          </button>
        </div>
      </div>
    </article>
  );
};

export default RecommendationsAndPromos;
