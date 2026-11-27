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
    <div className="space-y-10">
      {/* Selector de universo + filtros */}
      <div className="flex flex-col gap-5 rounded-3xl border border-white/10 bg-[var(--bg-2)] p-5 sm:flex-row sm:items-center sm:justify-between">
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
                className={`gca-font-editorial rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                  active
                    ? 'bg-[var(--lima)] text-[var(--tinta)]'
                    : 'border border-white/15 bg-black/30 text-[var(--blanco)] hover:border-[var(--lima)]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--oro)]" />
            <select
              aria-label="Filtrar por categoría"
              value={category}
              onChange={(e) => applyWithViewTransition(() => setCategory(e.target.value))}
              className="rounded-full border border-white/15 bg-[var(--bg)] px-4 py-2 text-xs text-[var(--blanco)]"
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
            className="rounded-full border border-white/15 bg-[var(--bg)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--blanco)]"
          >
            <option value="newest">Novedades</option>
            <option value="price_asc">Menor precio</option>
            <option value="price_desc">Mayor precio</option>
          </select>
        </div>
      </div>

      {/* Cuadrícula Bento o estado vacío cuidado */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[var(--lima)]/40 bg-[var(--bg-2)] px-6 py-20 text-center">
          <Sparkles className="mb-4 h-10 w-10 text-[var(--lima)]" />
          <h2 className="gca-font-display text-3xl text-[var(--blanco)]">SIN PIEZAS EN ESTE FILTRO</h2>
          <p className="mt-2 max-w-md text-sm text-[var(--muted)]">
            Prueba cambiando el universo o restablece los filtros para ver todo el catálogo GCA Phygital.
          </p>
          <button
            type="button"
            onClick={() => applyWithViewTransition(() => { setUniverse('Todo'); setCategory('Todas'); })}
            className="mt-6 rounded-full bg-[var(--lima)] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[var(--tinta)]"
          >
            Ver todo el catálogo
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {filtered.map((product, idx) => (
            <PhygitalProductCard
              key={product.id || product.sku}
              product={product}
              featured={idx === 0 && universe === 'Todo' && category === 'Todas'}
            />
          ))}
        </div>
      )}
    </div>
  );
}
