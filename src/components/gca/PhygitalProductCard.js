'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Sparkles, Layers, Cpu, ShoppingBag } from 'lucide-react';
import { useCart } from '@/components/CartContext';

const formatCOP = (val) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(val || 0);

export default function PhygitalProductCard({ product, featured = false }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const { addToCart } = useCart();

  const handlePointerMove = (e) => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: (-y * 8).toFixed(2), ry: (x * 10).toFixed(2) });
  };

  const handlePointerLeave = () => setTilt({ rx: 0, ry: 0 });

  const universe = product.universe || (product.productType === 'digital' ? 'Digital' : product.productType === 'pack' ? 'Pack' : 'Físico');
  const activePrice = product.discountPrice || product.price || 0;
  const badgeStyle =
    universe === 'Físico'
      ? 'bg-[var(--lima)] text-[var(--tinta)]'
      : universe === 'Digital'
      ? 'bg-[var(--oro)] text-[var(--tinta)]'
      : 'bg-[var(--blanco)] text-[var(--tinta)]';

  const hasImage = Array.isArray(product.images) && product.images.length > 0 && product.images[0];

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
      className={`gca-card-tilt group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-[var(--bg-2)] transition-colors duration-300 hover:border-[var(--lima)] ${
        featured ? 'md:col-span-2 md:row-span-2 min-h-[440px]' : 'min-h-[380px]'
      }`}
    >
      <Link href={`/product/${encodeURIComponent(product.sku)}`} className="relative flex flex-1 flex-col justify-between overflow-hidden p-6 sm:p-8">
        {/* Fondo / imagen */}
        {hasImage ? (
          <div className="pointer-events-none absolute inset-0 opacity-35 transition-transform duration-500 group-hover:scale-105">
            <Image
              src={product.images[0]}
              alt={product.name || product.title}
              fill
              sizes={featured ? '(max-width: 768px) 100vw, 66vw' : '(max-width: 768px) 100vw, 33vw'}
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/70 to-transparent" />
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-90 transition-transform duration-500 group-hover:scale-105"
            style={{
              background:
                universe === 'Físico'
                  ? 'radial-gradient(circle at 75% 25%, rgba(200,255,46,0.22), transparent 55%), linear-gradient(155deg, #10190C 0%, #070907 100%)'
                  : universe === 'Digital'
                  ? 'radial-gradient(circle at 75% 25%, rgba(232,185,49,0.22), transparent 55%), linear-gradient(155deg, #161308 0%, #070907 100%)'
                  : 'radial-gradient(circle at 70% 25%, rgba(200,255,46,0.24), rgba(232,185,49,0.12) 45%, transparent 70%), linear-gradient(155deg, #121A0E 0%, #070907 100%)',
            }}
          />
        )}

        {/* Encabezado */}
        <div className="relative z-10 flex items-center justify-between gap-3">
          <span className={`gca-font-editorial inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${badgeStyle}`}>
            {universe === 'Físico' && <Layers className="h-3.5 w-3.5" />}
            {universe === 'Digital' && <Cpu className="h-3.5 w-3.5" />}
            {universe === 'Pack' && <Sparkles className="h-3.5 w-3.5" />}
            {universe}
          </span>
          <span className="gca-font-editorial text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
            {product.category}
          </span>
        </div>

        {/* Título */}
        <div className="relative z-10 mt-10 max-w-lg">
          <h3 className={`gca-font-display text-[var(--blanco)] group-hover:text-[var(--lima)] transition-colors ${featured ? 'text-4xl sm:text-6xl' : 'text-3xl sm:text-4xl'}`}>
            {product.name || product.title}
          </h3>
          <p className="mt-3 text-sm sm:text-base text-[var(--muted)] line-clamp-2">
            {product.description}
          </p>
        </div>
      </Link>

      {/* Pie */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-black/55 px-6 py-4 backdrop-blur-md">
        <div>
          {product.discountPrice && (
            <span className="mr-2 text-xs text-[var(--muted)] line-through">{formatCOP(product.price)}</span>
          )}
          <span className="gca-font-editorial text-xl sm:text-2xl font-bold text-[var(--lima)]">
            {formatCOP(activePrice)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            aria-label={`Añadir ${product.name || product.title} al carrito`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-[var(--blanco)] hover:border-[var(--lima)] hover:text-[var(--lima)]"
          >
            <ShoppingBag className="h-4 w-4" />
          </button>
          <Link
            href={`/product/${encodeURIComponent(product.sku)}`}
            className="gca-magnetic-btn gca-font-editorial inline-flex items-center gap-1.5 rounded-full bg-[var(--lima)] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--tinta)] hover:bg-[var(--oro)]"
          >
            <span>Ver pieza</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
