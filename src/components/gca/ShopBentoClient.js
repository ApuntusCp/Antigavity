'use client';

import { useState, useMemo } from 'react';
import PhygitalProductCard from './PhygitalProductCard';
import { SlidersHorizontal, Sparkles } from 'lucide-react';

const UNIVERSES = ['Todo', 'Físico', 'Digital', 'Pack'];

export default function ShopBentoClient({ products = [] }) {
  const [universe, setUniverse] = useState('Todo');
  const [category, setCategory] = useState('Todas');
  const [sortBy, setSortBy] = useState('newest');

  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category).filter(Boolean));
    return ['Todas', ...Array.from(set)];
  }, [products]);

  const applyWithViewTransition = (fn) => {
    if (typeof document !== 'undefined' && typeof document.startViewTransition === 'function') {
      document.startViewTransition(fn);
    } else {
      fn();
    }
  };

  const filtered = useMemo(() => {
    let list = [...products];
    if (universe !== 'Todo') {
      list = list.filter((p) => (p.universe || 'Físico') === universe);
    }
    if (category !== 'Todas') {
      list = list.filter((p) => p.category === category);
    }
    if (sortBy === 'price_asc') {
      list.sort((a, b) => (a.discountPrice || a.price || 0) - (b.discountPrice || b.price || 0));
    } else if (sortBy === 'price_desc') {
      list.sort((a, b) => (b.discountPrice || b.price || 0) - (a.discountPrice || a.price || 0));
    } else {
      list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    }
    return list;
  }, [products, universe, category, sortBy]);

  return (
    <div className="space-y-7">
      {/* Selector de universo + filtros compactos */}
      <div
        style={{ backgroundColor: 'var(--moss)', borderColor: 'var(--glass-border)', borderRadius: 'var(--radius-card)' }}
        className="flex flex-col gap-4 border p-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div role="tablist" aria-label="Universo de tienda" className="flex flex-wrap gap-2">
          {UNIVERSES.map((tab) => {
            const active = universe === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => applyWithViewTransition(() => setUniverse(tab))}
                style={
                  active
                    ? { backgroundColor: 'var(--accent-gold)', color: 'var(--text-on-accent)' }
                    : { borderColor: 'var(--glass-border)', color: 'var(--text-primary)' }
                }
                className={`rounded-none px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  active ? '' : 'border bg-[var(--bg-base)] hover:border-[var(--accent-gold)]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <label className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
            <select
              aria-label="Filtrar por categoría"
              value={category}
              onChange={(e) => applyWithViewTransition(() => setCategory(e.target.value))}
              style={{ borderColor: 'var(--glass-border)', backgroundColor: 'var(--bg-base)', color: 'var(--text-primary)' }}
              className="rounded-none border px-3.5 py-1.5 text-xs"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </label>

          <select
            aria-label="Ordenar productos"
            value={sortBy}
            onChange={(e) => applyWithViewTransition(() => setSortBy(e.target.value))}
            style={{ borderColor: 'var(--glass-border)', backgroundColor: 'var(--bg-base)', color: 'var(--text-primary)' }}
            className="rounded-none border px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider"
          >
            <option value="newest">Novedades</option>
            <option value="price_asc">Menor precio</option>
            <option value="price_desc">Mayor precio</option>
          </select>
        </div>
      </div>

      {/* Cuadrícula equilibrada o estado vacío */}
      {filtered.length === 0 ? (
        <div
          style={{ backgroundColor: 'var(--moss)', borderColor: 'var(--glass-border)', borderRadius: 'var(--radius-card)' }}
          className="flex flex-col items-center justify-center border border-dashed px-6 py-16 text-center"
        >
          <Sparkles className="mb-3 h-8 w-8 text-[var(--accent-gold)]" />
          <h2 className="gca-font-display text-2xl text-[var(--text-primary)]">SIN PIEZAS EN ESTE FILTRO</h2>
          <p className="mt-2 max-w-md text-sm text-[var(--text-secondary)]">
            Prueba cambiando el universo o restablece los filtros para ver todo el catálogo GCA Phygital.
          </p>
          <button
            type="button"
            onClick={() => applyWithViewTransition(() => { setUniverse('Todo'); setCategory('Todas'); })}
            className="gca-btn-gold mt-5 px-6 py-2.5 text-xs font-bold uppercase tracking-widest"
          >
            Ver todo el catálogo
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product, idx) => (
            <PhygitalProductCard
              key={product.id || product.sku}
              product={product}
              featured={idx === 0 && universe === 'Todo' && category === 'Todas' && filtered.length % 3 !== 0}
            />
          ))}
        </div>
      )}
    </div>
  );
}
