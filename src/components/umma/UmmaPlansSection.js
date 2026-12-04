'use client';

import { useCart } from '../CartContext';

const fmtCOP = (n) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);

export default function UmmaPlansSection({ plans = [], error = null }) {
  const { addToCart } = useCart();

  return (
    <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
      {plans.map((p) => (
        <div
          key={p.sku}
          style={{ borderColor: p.periodicity === 'anual' ? 'var(--lima)' : 'var(--glass-border)' }}
          className="flex flex-col justify-between rounded-none border bg-[var(--glass-surface)] p-6"
        >
          <div>
            <h3 className="text-xl font-bold">{p.periodicity === 'anual' ? 'Licencia anual' : 'Licencia mensual'}</h3>
            <p className="mt-1 font-mono text-[10px] text-[var(--text-muted)]">{p.sku}</p>
            {p.discountPrice ? (
              <div className="mt-3">
                <span className="gca-tabular-nums text-sm text-[var(--text-muted)] line-through">{fmtCOP(p.price)}</span>
                <p className="gca-tabular-nums text-2xl font-bold text-[var(--accent-gold)]">
                  {fmtCOP(p.discountPrice)} <span className="text-xs font-normal">/ {p.unit}</span>
                </p>
                <span className="text-[10px] font-bold uppercase text-[var(--lima)]">-{p.discountPct}% vigente</span>
              </div>
            ) : (
              <p className="gca-tabular-nums mt-3 text-2xl font-bold text-[var(--accent-gold)]">
                {fmtCOP(p.price)} <span className="text-xs font-normal">/ {p.unit}</span>
              </p>
            )}
            <p className="mt-2 text-xs text-[var(--text-secondary)]">
              {p.availability.label} · IVA según factura electrónica
            </p>
          </div>
          <button
            type="button"
            disabled={!p.availability.isAvailable}
            onClick={() => addToCart(p.cartProduct, 1)}
            style={{ backgroundColor: 'var(--web-cta-bg)', color: 'var(--web-cta-text)' }}
            className="mt-6 inline-flex items-center justify-center rounded-none px-5 py-3 text-xs font-bold uppercase tracking-wider disabled:cursor-not-allowed disabled:opacity-50"
          >
            {p.availability.isAvailable ? 'Añadir al carrito' : 'No disponible'}
          </button>
        </div>
      ))}

      {plans.length === 0 && (
        <div className="rounded-none border border-[var(--glass-border)] bg-[var(--glass-surface)] p-6 md:col-span-2">
          <h3 className="text-xl font-bold">Licencias</h3>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            {error
              ? 'No pudimos leer el catálogo en este momento. Intenta de nuevo en unos minutos.'
              : 'Los planes de licencia no están publicados todavía.'}
          </p>
        </div>
      )}

      <div className="flex flex-col justify-between rounded-none border border-dashed border-[var(--glass-border)] bg-[var(--glass-surface)] p-6">
        <div>
          <h3 className="text-xl font-bold">Por consumo (créditos)</h3>
          <p className="mt-3 text-2xl font-bold text-[var(--accent-gold)]">Próximamente</p>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Créditos Colina para usar IA y desbloquear herramientas y productos GCA.
          </p>
        </div>
        <span className="mt-6 inline-flex items-center justify-center rounded-none border border-[var(--glass-border)] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
          En desarrollo
        </span>
      </div>
    </div>
  );
}
