'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ZoomIn, Smartphone, Wifi, Truck, Download, CheckCircle2, ShieldCheck, ShoppingBag } from 'lucide-react';
import { useCart } from '@/components/CartContext';

const formatCOP = (val) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(val || 0);

export default function PosterProductClient({ product }) {
  const { addToCart } = useCart();
  const variants = Array.isArray(product.variants) && product.variants.length > 0 ? product.variants : null;
  const [selectedVariant, setSelectedVariant] = useState(variants ? variants[0] : null);
  const [zoomed, setZoomed] = useState(false);
  const [nfcTriggered, setNfcTriggered] = useState(false);

  const activePrice = selectedVariant?.price || product.discountPrice || product.price || 0;
  const isDigital = product.productType === 'digital';
  const hasImage = Array.isArray(product.images) && product.images.length > 0 && product.images[0];

  const handleAdd = () => {
    addToCart(
      {
        ...product,
        price: activePrice,
        discountPrice: selectedVariant ? null : product.discountPrice,
        variantName: selectedVariant?.name || null,
      },
      1
    );
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-24 pb-20 text-[var(--blanco)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-10">
        <Link
          href="/shop"
          className="gca-font-editorial inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--muted)] hover:text-[var(--lima)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Volver a la tienda</span>
        </Link>
        <span className={`rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider ${
          isDigital ? 'bg-[var(--oro)] text-[var(--tinta)]' : 'bg-[var(--lima)] text-[var(--tinta)]'
        }`}>
          {product.universe || (isDigital ? 'Digital' : 'Físico')}
        </span>
      </div>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 pt-4 sm:px-10 lg:grid-cols-12">
        {/* Galería póster + Demo NFC/QR */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative flex min-h-[440px] sm:min-h-[540px] flex-col items-center justify-center overflow-hidden rounded-3xl border border-white/15 bg-[var(--bg-2)] p-8">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? 'Reducir zoom' : 'Ampliar zoom'}
              className="absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/65 px-3.5 py-1.5 text-xs font-semibold text-[var(--blanco)] hover:border-[var(--lima)]"
            >
              <ZoomIn className="h-3.5 w-3.5" />
              <span>{zoomed ? '100%' : 'Zoom'}</span>
            </button>

            <div className={`relative transition-transform duration-500 ${zoomed ? 'scale-125' : 'scale-100'}`}>
              {nfcTriggered && (
                <span aria-hidden="true" className="gca-nfc-wave absolute inset-0 rounded-full border-2 border-[var(--lima)]" />
              )}

              {hasImage ? (
                <div className="relative h-72 w-72 sm:h-96 sm:w-96 overflow-hidden rounded-2xl">
                  <Image src={product.images[0]} alt={product.name || product.title} fill className="object-contain" priority />
                </div>
              ) : (
                <svg viewBox="0 0 320 320" className="h-64 w-64 sm:h-80 sm:w-80">
                  <rect
                    x="45"
                    y="45"
                    width="230"
                    height="230"
                    rx="26"
                    fill={isDigital ? '#151208' : '#10190C'}
                    stroke={isDigital ? '#E8B931' : '#C8FF2E'}
                    strokeWidth="4"
                  />
                  <rect x="105" y="95" width="110" height="110" rx="10" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="6 4" />
                  <rect x="135" y="125" width="50" height="50" rx="8" fill={isDigital ? '#E8B931' : '#C8FF2E'} />
                  <text x="160" y="242" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold" letterSpacing="3">
                    GCA PHYGITAL
                  </text>
                </svg>
              )}
            </div>

            {product.nfcDemo && (
              <div className="mt-6 flex flex-col items-center gap-2 text-center">
                <button
                  type="button"
                  onClick={() => setNfcTriggered((v) => !v)}
                  className="gca-magnetic-btn gca-font-editorial inline-flex items-center gap-2 rounded-full border border-[var(--lima)] bg-black/70 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--lima)] hover:bg-[var(--lima)] hover:text-[var(--tinta)]"
                >
                  <Smartphone className="h-4 w-4" />
                  <span>{nfcTriggered ? 'Menú / Portafolio abierto ✓' : 'Simular acercar celular (NFC/QR)'}</span>
                </button>
                {nfcTriggered && (
                  <p className="inline-flex items-center gap-1.5 text-xs text-[var(--lima)]">
                    <Wifi className="h-3.5 w-3.5" />
                    <span>Lectura instantánea &lt; 0.3s sin instalar aplicaciones</span>
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Info + Variantes + Entrega + CTA */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
          <div>
            <span className="gca-font-editorial text-xs font-bold uppercase tracking-[0.25em] text-[var(--oro)]">
              {product.category} · {product.categoryGroup}
            </span>
            <h1 className="gca-font-display mt-3 text-4xl sm:text-6xl text-[var(--blanco)]">
              {product.name || product.title}
            </h1>
            <p className="mt-4 text-base text-[var(--muted)]">{product.description}</p>

            <div className="mt-6">
              <span className="text-xs uppercase tracking-widest text-[var(--muted)]">Precio COP</span>
              <p className="gca-font-display text-5xl text-[var(--lima)]">{formatCOP(activePrice)}</p>
            </div>

            {variants && (
              <div className="mt-7">
                <span className="gca-font-editorial block text-xs font-bold uppercase tracking-widest text-[var(--blanco)]">
                  Selecciona variante
                </span>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {variants.map((variant) => {
                    const active = selectedVariant?.id === variant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        className={`rounded-2xl border p-4 text-left transition-colors ${
                          active
                            ? 'border-[var(--lima)] bg-[var(--lima)]/10'
                            : 'border-white/15 bg-[var(--bg-2)] hover:border-white/35'
                        }`}
                      >
                        <span className="block text-sm font-bold text-[var(--blanco)]">{variant.name}</span>
                        <span className="mt-1 block text-xs font-bold text-[var(--oro)]">{formatCOP(variant.price)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Bloque de entrega transparente */}
            <div className="mt-7 rounded-2xl border border-white/15 bg-[var(--bg-2)] p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-bold text-[var(--blanco)]">
                {isDigital ? <Download className="h-4 w-4 text-[var(--oro)]" /> : <Truck className="h-4 w-4 text-[var(--lima)]" />}
                <span>{isDigital ? 'Descarga digital inmediata protegida' : 'Envío nacional asegurado en Colombia'}</span>
              </div>
              {product.delivery?.eta && (
                <p className="flex items-center gap-2 text-sm text-[var(--muted)]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--lima)]" />
                  <span>{product.delivery.eta}</span>
                </p>
              )}
              {product.delivery?.format && (
                <p className="flex items-center gap-2 text-sm text-[var(--muted)]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--oro)]" />
                  <span>Formato: {product.delivery.format}</span>
                </p>
              )}
              {product.delivery?.license && (
                <p className="flex items-center gap-2 text-sm text-[var(--muted)]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--oro)]" />
                  <span>Licencia: {product.delivery.license}</span>
                </p>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={handleAdd}
              className="gca-magnetic-btn gca-font-editorial flex w-full items-center justify-center gap-2 rounded-full bg-[var(--lima)] py-4 text-sm font-bold uppercase tracking-widest text-[var(--tinta)] hover:bg-[var(--oro)]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Añadir al carrito · {formatCOP(activePrice)}</span>
            </button>
            <p className="flex items-center justify-center gap-2 text-xs text-[var(--muted)]">
              <ShieldCheck className="h-4 w-4 text-[var(--oro)]" />
              <span>Pago seguro con Bold (PSE, Nequi, Tarjetas)</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
