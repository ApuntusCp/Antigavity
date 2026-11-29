'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import { useCart } from '@/components/CartContext';
import { ArchSetSquareIcon, ArchPlanIcon, ArchCompassIcon } from './ArchSymbols';

const formatCOP = (val) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(val || 0);

export default function PhygitalProductCard({ product, featured = false }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [imgLoaded, setImgLoaded] = useState(false);
  const { addToCart } = useCart();

  const handlePointerMove = (e) => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: (-y * 6).toFixed(2), ry: (x * 8).toFixed(2) });
  };

  const handlePointerLeave = () => setTilt({ rx: 0, ry: 0 });

  const universe = product.universe || (product.productType === 'digital' ? 'Digital' : product.productType === 'pack' ? 'Pack' : 'Físico');
  const activePrice = product.discountPrice || product.price || 0;
  const hasImage = Array.isArray(product.images) && product.images.length > 0 && product.images[0];

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        backgroundColor: 'var(--glass-surface)',
        borderColor: 'var(--glass-border)',
        borderRadius: 'var(--radius-card)',
        boxShadow: 'var(--glass-shadow)',
      }}
      className={`gca-card-tilt gca-arch-cota group relative flex flex-col justify-between overflow-hidden border-2 backdrop-blur-xl hover:border-[var(--accent-gold)] ${
        featured ? 'sm:col-span-2' : ''
      }`}
    >
      <Link href={`/product/${encodeURIComponent(product.sku)}`} className="flex flex-1 flex-col justify-between">
        {/* Bloque visual superior proporcionado */}
        <div
          className="relative h-44 w-full overflow-hidden border-b"
          style={{ borderColor: 'var(--glass-border)', backgroundColor: 'var(--moss)' }}
        >
          {hasImage ? (
            <>
              {!imgLoaded && <div className="gca-shimmer absolute inset-0" />}
              <Image
                src={product.images[0]}
                alt={product.name || product.title}
                fill
                sizes={featured ? '(max-width: 768px) 100vw, 66vw' : '(max-width: 768px) 100vw, 33vw'}
                onLoad={() => setImgLoaded(true)}
                className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
                  imgLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </>
          ) : (
            <div
              className="flex h-full w-full items-center justify-center"
              style={{
                background:
                  'radial-gradient(circle at 75% 25%, var(--orb-1), transparent 60%), linear-gradient(155deg, var(--canopy) 0%, var(--bg-base) 100%)',
              }}
            >
              <Image
                src="/brand/gca-logo-horizontal.png"
                alt=""
                width={150}
                height={48}
                className="h-10 w-auto object-contain opacity-50 transition-opacity group-hover:opacity-80"
              />
            </div>
          )}

          {/* Badges superiores */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            <span
              style={{ backgroundColor: 'var(--accent-gold)', color: 'var(--text-on-accent)' }}
              className="inline-flex items-center gap-1 rounded-none px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider"
            >
              {universe === 'Físico' && <ArchSetSquareIcon className="h-3 w-3" />}
              {universe === 'Digital' && <ArchPlanIcon className="h-3 w-3" />}
              {universe === 'Pack' && <ArchCompassIcon className="h-3 w-3" />}
              {universe}
            </span>
            <span
              style={{ backgroundColor: 'var(--bg-base)', color: 'var(--text-secondary)' }}
              className="rounded-none px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider opacity-90"
            >
              {product.category}
            </span>
          </div>
        </div>

        {/* Cuerpo compacto */}
        <div className="p-5 space-y-2">
          <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] transition-colors line-clamp-1">
            {product.name || product.title}
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] line-clamp-2">
            {product.description}
          </p>
        </div>
      </Link>

      {/* Pie */}
      <div
        style={{ backgroundColor: 'var(--moss)', borderColor: 'var(--glass-border)' }}
        className="flex items-center justify-between gap-3 border-t px-5 py-3.5"
      >
        <div>
          {product.discountPrice && (
            <span className="gca-tabular-nums mr-2 text-[11px] text-[var(--text-muted)] line-through">
              {formatCOP(product.price)}
            </span>
          )}
          <span className="gca-tabular-nums text-base sm:text-lg font-bold text-[var(--accent-gold)]">
            {formatCOP(activePrice)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            aria-label={`Añadir ${product.name || product.title} al carrito`}
            style={{ borderColor: 'var(--glass-border)', color: 'var(--text-primary)' }}
            className="inline-flex h-9 w-9 items-center justify-center rounded-none border hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
          >
            <ShoppingBag className="h-4 w-4" />
          </button>
          <Link
            href={`/product/${encodeURIComponent(product.sku)}`}
            className="gca-btn-gold inline-flex items-center gap-1 px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider"
          >
            <span>Ver</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
