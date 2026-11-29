'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Smartphone, Truck, CheckCircle2, ShieldCheck, ZoomIn, Wifi } from 'lucide-react';

const VARIANTS = [
  { id: 'teca', name: 'Madera Teca + Láser', price: 89000, badge: 'Edición Natural' },
  { id: 'acrilico', name: 'Acrílico Negro Mate + Oro', price: 98000, badge: 'Edición Nocturna' },
];

export default function PrototipoProductoPosterPage() {
  const [selectedVariant, setSelectedVariant] = useState(VARIANTS[0]);
  const [zoomed, setZoomed] = useState(false);
  const [nfcTriggered, setNfcTriggered] = useState(false);

  const formatCOP = (val) =>
    new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(val);

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--blanco)]">
      {/* Barra superior */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-10">
        <Link
          href="/prototipo"
          className="gca-font-editorial inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--muted)] hover:text-[var(--lima)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Volver al prototipo</span>
        </Link>
        <span className="rounded-full bg-[var(--lima)] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--tinta)]">
          Físico · Phygital
        </span>
      </div>

      {/* Póster a pantalla completa */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 pb-20 pt-4 sm:px-10 lg:grid-cols-12">
        {/* Columna Galería + Demo NFC interactiva */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative flex min-h-[440px] sm:min-h-[540px] flex-col items-center justify-center overflow-hidden rounded-3xl border border-white/15 bg-[var(--bg-2)] p-8">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? 'Reducir zoom de imagen' : 'Ampliar zoom de imagen'}
              className="absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/60 px-3.5 py-1.5 text-xs font-semibold text-[var(--blanco)] hover:border-[var(--lima)]"
            >
              <ZoomIn className="h-3.5 w-3.5" />
              <span>{zoomed ? '100%' : 'Zoom'}</span>
            </button>

            {/* Objeto héroe SVG con transición de variante + zoom */}
            <div className={`relative transition-transform duration-500 ${zoomed ? 'scale-125' : 'scale-100'}`}>
              {nfcTriggered && (
                <span
                  aria-hidden="true"
                  className="gca-nfc-wave absolute inset-0 rounded-full border-2 border-[var(--lima)]"
                />
              )}
              <svg viewBox="0 0 320 320" className="h-64 w-64 sm:h-80 sm:w-80">
                <rect
                  x="45"
                  y="45"
                  width="230"
                  height="230"
                  rx="26"
                  fill={selectedVariant.id === 'teca' ? '#2A1D12' : '#0B0E0C'}
                  stroke={selectedVariant.id === 'teca' ? '#E8B931' : '#C8FF2E'}
                  strokeWidth="4"
                />
                <rect x="105" y="95" width="110" height="110" rx="10" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="6 4" />
                <rect x="135" y="125" width="50" height="50" rx="8" fill="var(--lima)" />
                <text x="160" y="242" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold" letterSpacing="3">
                  GCA PHYGITAL
                </text>
              </svg>
            </div>

            {/* Simulador interactivo NFC / QR */}
            <div className="mt-6 flex flex-col items-center gap-3 text-center">
              <button
                type="button"
                onClick={() => setNfcTriggered((v) => !v)}
                className="gca-magnetic-btn gca-font-editorial inline-flex items-center gap-2 rounded-full border border-[var(--lima)] bg-black/70 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--lima)] hover:bg-[var(--lima)] hover:text-[var(--tinta)]"
              >
                <Smartphone className="h-4 w-4" />
                <span>{nfcTriggered ? 'Menú abierto en celular ✓' : 'Simular acercar celular (NFC/QR)'}</span>
              </button>
              {nfcTriggered && (
                <p className="inline-flex items-center gap-1.5 text-xs text-[var(--lima)]">
                  <Wifi className="h-3.5 w-3.5" />
                  <span>Lectura instantánea &lt; 0.3s sin instalar apps</span>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Columna Info + Variantes + Bloque Entrega */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
          <div>
            <span className="gca-font-editorial text-xs font-bold uppercase tracking-[0.25em] text-[var(--oro)]">
              Pieza de Colección · Hardware Phygital
            </span>
            <h1 className="gca-font-display mt-3 text-5xl sm:text-6xl text-[var(--blanco)]">
              PLACA INTELIGENTE NFC + QR
            </h1>
            <p className="mt-4 text-base text-[var(--muted)]">
              Diseñada para mesas de restaurantes, estudios y showrooms. Conecta el espacio físico
              con tu menú digital, portafolio o checkout en un toque.
            </p>

            <div className="mt-6">
              <span className="text-xs uppercase tracking-widest text-[var(--muted)]">Precio unitario</span>
              <p className="gca-font-display text-5xl text-[var(--lima)]">{formatCOP(selectedVariant.price)}</p>
            </div>

            {/* Selector de variantes */}
            <div className="mt-8">
              <span className="gca-font-editorial block text-xs font-bold uppercase tracking-widest text-[var(--blanco)]">
                Material y acabado
              </span>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {VARIANTS.map((variant) => {
                  const active = selectedVariant.id === variant.id;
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
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--oro)]">
                        {variant.badge}
                      </span>
                      <span className="mt-1 block text-sm font-bold text-[var(--blanco)]">{variant.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bloque transparente de envío */}
            <div className="mt-8 rounded-2xl border border-white/15 bg-[var(--bg-2)] p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[var(--blanco)]">
                <Truck className="h-4 w-4 text-[var(--lima)]" />
                <span>Envío nacional asegurado (Colombia)</span>
              </div>
              <ul className="space-y-1.5 text-sm text-[var(--muted)]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[var(--lima)]" />
                  <span>Bogotá y área metropolitana: 1–2 días hábiles</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[var(--lima)]" />
                  <span>Principales ciudades: 2–4 días hábiles (\$15.000 COP)</span>
                </li>
              </ul>
            </div>
          </div>

          {/* CTA */}
          <div className="space-y-3">
            <button
              type="button"
              className="gca-magnetic-btn gca-font-editorial w-full rounded-full bg-[var(--lima)] py-4 text-sm font-bold uppercase tracking-widest text-[var(--tinta)] hover:bg-[var(--oro)]"
            >
              Añadir al carrito · {formatCOP(selectedVariant.price)}
            </button>
            <p className="flex items-center justify-center gap-2 text-xs text-[var(--muted)]">
              <ShieldCheck className="h-4 w-4 text-[var(--oro)]" />
              <span>Pago seguro con Bold (PSE, Nequi, Tarjetas)</span>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
