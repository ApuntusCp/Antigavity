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
    setTilt({ rx: (-y * 8).toFixed(2), ry: (x * 10).toFixed(2) });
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
      className={`gca-card-tilt group relative flex flex-col justify-between overflow-hidden border backdrop-blur-xl hover:border-[var(--accent-gold)] ${
        featured ? 'md:col-span-2 md:row-span-2 min-h-[440px]' : 'min-h-[380px]'
      }`}
    >
      <Link href={`/product/${encodeURIComponent(product.sku)}`} className="relative flex flex-1 flex-col justify-between overflow-hidden p-6 sm:p-8">
        {/* Proporción fija de imagen con Shimmer LQIP o Placeholder oficial con logo */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {hasImage ? (
            <>
              {!imgLoaded && <div className="gca-shimmer absolute inset-0" />}
              <Image
                src={product.images[0]}
                alt={product.name || product.title}
                fill
                sizes={featured ? '(max-width: 768px) 100vw, 66vw' : '(max-width: 768px) 100vw, 33vw'}
                onLoad={() => setImgLoaded(true)}
                className={`object-cover transition-all duration-500 group-hover:scale-105 ${
                  imgLoaded ? 'opacity-40' : 'opacity-0'
                }`}
              />
            </>
          ) : (
            <div
              className="flex h-full w-full items-center justify-center opacity-20 transition-transform duration-500 group-hover:scale-105"
              style={{
                background:
                  'radial-gradient(circle at 75% 25%, var(--orb-1), transparent 55%), linear-gradient(155deg, var(--moss) 0%, var(--bg-base) 100%)',
              }}
            >
              <Image
                src="/brand/gca-logo-horizontal.png"
                alt=""
                width={180}
                height={58}
                className="h-14 w-auto object-contain opacity-65"
              />
            </div>
          )}
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to top, var(--bg-base) 10%, transparent 90%)' }}
          />
        </div>

        {/* Encabezado */}
        <div className="relative z-10 flex items-center justify-between gap-3">
          <span
            style={{ backgroundColor: 'var(--accent-gold)', color: 'var(--text-on-accent)' }}
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider"
          >
            {universe === 'Físico' && <Layers className="h-3.5 w-3.5" />}
            {universe === 'Digital' && <Cpu className="h-3.5 w-3.5" />}
            {universe === 'Pack' && <Sparkles className="h-3.5 w-3.5" />}
            {universe}
          </span>
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
            {product.category}
          </span>
        </div>

        {/* Título */}
        <div className="relative z-10 mt-10 max-w-lg">
          <h3 className={`gca-font-display text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] transition-colors ${featured ? 'text-3xl sm:text-5xl' : 'text-2xl sm:text-3xl'}`}>
            {product.name || product.title}
          </h3>
          <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] line-clamp-2">
            {product.description}
          </p>
        </div>
      </Link>

      {/* Pie */}
      <div
        style={{ backgroundColor: 'var(--moss)', borderColor: 'var(--glass-border)' }}
        className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t px-6 py-4"
      >
        <div>
          {product.discountPrice && (
            <span className="gca-tabular-nums mr-2 text-xs text-[var(--text-muted)] line-through">
              {formatCOP(product.price)}
            </span>
          )}
          <span className="gca-tabular-nums text-xl sm:text-2xl font-extrabold text-[var(--accent-gold)]">
            {formatCOP(activePrice)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            aria-label={`Añadir ${product.name || product.title} al carrito`}
            style={{ borderColor: 'var(--glass-border)', color: 'var(--text-primary)' }}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
          >
            <ShoppingBag className="h-4 w-4" />
          </button>
          <Link
            href={`/product/${encodeURIComponent(product.sku)}`}
            className="gca-btn-gold inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold uppercase tracking-wider"
          >
            <span>Ver pieza</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
