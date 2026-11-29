'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Sparkles, Layers, Cpu } from 'lucide-react';

/**
 * Tarjeta editorial de gran formato con tilt 3D en puntero fino
 * y soporte para variante Bento (featured / standard).
 */
export default function GcaProductCard({ product, featured = false }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const formatCOP = (val) =>
    new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(val);

  const handlePointerMove = (e) => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: (-y * 9).toFixed(2), ry: (x * 11).toFixed(2) });
  };

  const handlePointerLeave = () => setTilt({ rx: 0, ry: 0 });

  const badgeStyle =
    product.universe === 'Físico'
      ? 'bg-[var(--lima)] text-[var(--tinta)]'
      : product.universe === 'Digital'
      ? 'bg-[var(--oro)] text-[var(--tinta)]'
      : 'bg-[var(--blanco)] text-[var(--tinta)]';

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      className={`gca-card-tilt group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-[var(--bg-2)] transition-colors duration-300 hover:border-[var(--lima)] ${
        featured ? 'md:col-span-2 md:row-span-2 min-h-[460px]' : 'min-h-[380px]'
      }`}
    >
      {/* Fondo ilustrativo SVG cel-shaded / painterly placeholder */}
      <div className="relative flex-1 overflow-hidden p-6 sm:p-8 flex flex-col justify-between">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-85 transition-transform duration-500 group-hover:scale-105"
          style={{
            background:
              product.universe === 'Físico'
                ? 'radial-gradient(circle at 75% 25%, rgba(200,255,46,0.22), transparent 55%), linear-gradient(155deg, #10190C 0%, #070907 100%)'
                : product.universe === 'Digital'
                ? 'radial-gradient(circle at 75% 25%, rgba(232,185,49,0.22), transparent 55%), linear-gradient(155deg, #161308 0%, #070907 100%)'
                : 'radial-gradient(circle at 70% 25%, rgba(200,255,46,0.24), rgba(232,185,49,0.12) 45%, transparent 70%), linear-gradient(155deg, #121A0E 0%, #070907 100%)',
          }}
        />

        {/* Ilustración vectorial geométrica phygital */}
        <svg
          aria-hidden="true"
          viewBox="0 0 320 200"
          className={`pointer-events-none absolute right-4 bottom-4 opacity-90 transition-transform duration-500 group-hover:translate-y-[-6px] ${
            featured ? 'w-64 sm:w-80' : 'w-44 sm:w-52'
          }`}
        >
          <defs>
            <linearGradient id={`grad-${product.sku}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={product.universe === 'Digital' ? '#E8B931' : '#C8FF2E'} />
              <stop offset="100%" stopColor="#0E140B" />
            </linearGradient>
          </defs>
          <polygon points="40,150 160,30 280,150" fill="none" stroke={`url(#grad-${product.sku})`} strokeWidth="2.5" />
          <rect
            x="95"
            y="72"
            width="130"
            height="86"
            rx="14"
            fill="#0A0F06"
            stroke={product.universe === 'Digital' ? '#E8B931' : '#C8FF2E'}
            strokeWidth="2.5"
          />
          <circle cx="160" cy="115" r="22" fill="none" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 4" />
          <rect x="148" y="103" width="24" height="24" rx="4" fill={product.universe === 'Digital' ? '#E8B931' : '#C8FF2E'} />
        </svg>

        {/* Encabezado de tarjeta */}
        <div className="relative z-10 flex items-center justify-between gap-3">
          <span className={`gca-font-editorial inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${badgeStyle}`}>
            {product.universe === 'Físico' && <Layers className="h-3.5 w-3.5" />}
            {product.universe === 'Digital' && <Cpu className="h-3.5 w-3.5" />}
            {product.universe === 'Pack' && <Sparkles className="h-3.5 w-3.5" />}
            {product.universe}
          </span>
          <span className="gca-font-editorial text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
            {product.category}
          </span>
        </div>

        {/* Título editorial */}
        <div className="relative z-10 mt-10 max-w-md">
          <h3 className={`gca-font-display text-[var(--blanco)] ${featured ? 'text-4xl sm:text-6xl' : 'text-3xl sm:text-4xl'}`}>
            {product.name}
          </h3>
          <p className="mt-3 text-sm sm:text-base text-[var(--muted)] line-clamp-2">
            {product.tagline}
          </p>
        </div>
      </div>

      {/* Pie de acción rápida */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-black/45 px-6 py-4 backdrop-blur-md">
        <div>
          <span className="block text-[11px] uppercase tracking-widest text-[var(--muted)]">Precio COP</span>
          <span className="gca-font-editorial text-xl sm:text-2xl font-bold text-[var(--lima)]">
            {formatCOP(product.price)}
          </span>
        </div>

        <Link
          href="/prototipo/producto"
          className="gca-magnetic-btn gca-font-editorial inline-flex items-center gap-2 rounded-full bg-[var(--lima)] px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-[var(--tinta)] hover:bg-[var(--oro)]"
        >
          <span>Explorar pieza</span>
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
