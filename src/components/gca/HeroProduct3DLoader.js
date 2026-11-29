'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';

const HeroProduct3D = dynamic(() => import('./HeroProduct3D'), {
  ssr: false,
  loading: () => (
    <div className="flex h-[320px] w-full sm:h-[380px] flex-col items-center justify-center rounded-3xl border border-white/10 bg-[var(--bg-2)]/60 p-6 text-center">
      <div className="h-32 w-32 rounded-2xl border-2 border-[var(--lima)]/50 bg-black/40 flex items-center justify-center">
        <span className="gca-font-display text-xl text-[var(--lima)]">NFC + QR</span>
      </div>
      <span className="mt-4 text-xs text-[var(--muted)]">Cargando vista interactiva...</span>
    </div>
  ),
});

export default function HeroProduct3DLoader({ products = [], initialHeroSku = 'placa-nfc-teca' }) {
  const active =
    products.find((p) => p.sku === initialHeroSku || p.id === initialHeroSku) || products[0];

  if (!active) {
    return (
      <Link
        href="/shop"
        className="flex h-[320px] w-full items-center justify-center rounded-3xl border border-white/15 bg-[var(--bg-2)] text-sm font-semibold text-[var(--lima)]"
      >
        Explorar catálogo
      </Link>
    );
  }

  return <HeroProduct3D products={products} initialHeroSku={initialHeroSku} />;
}
