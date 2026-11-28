'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Sun, Moon, Sparkles, CheckCircle2, Layers, Terminal, ShoppingBag } from 'lucide-react';

export default function DemoSistemaPage() {
  const [theme, setTheme] = useState('dark');
  const [palette, setPalette] = useState('editorial');
  const [loadingBtn, setLoadingBtn] = useState(false);

  return (
    <div
      data-theme={theme === 'light' ? 'light' : undefined}
      data-palette={palette === 'neon-hybrid' ? 'neon-hybrid' : undefined}
      style={{
        backgroundColor: 'var(--bg-base)',
        color: 'var(--text-primary)',
        fontFamily: 'var(--font-main)',
      }}
      className="min-h-screen transition-colors duration-300 px-5 pt-24 pb-24 sm:px-10"
    >
      <div className="mx-auto max-w-7xl space-y-12">
        {/* Controles de Aprobación Fase B */}
        <header
          style={{
            backgroundColor: 'var(--glass-surface)',
            borderColor: 'var(--glass-border)',
            boxShadow: 'var(--glass-shadow)',
            borderRadius: 'var(--radius-card)',
          }}
          className="border p-6 backdrop-blur-xl flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="space-y-1">
            <span
              style={{ fontFamily: 'var(--font-accent)', color: 'var(--accent-gold)' }}
              className="block text-xl sm:text-2xl tracking-wide"
            >
              Fase B · Punto de Aprobación Humana
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight">
              SISTEMA UNIFICADO GCA & UMMA
            </h1>
            <p style={{ color: 'var(--text-secondary)' }} className="text-sm sm:text-base">
              Alterna entre las 2 variantes de paleta y los 2 temas (Obsidiana & Oro / Mármol Caliza & Bronce).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Selector Variante A / B */}
            <div
              style={{ backgroundColor: 'var(--moss)', borderColor: 'var(--glass-border)' }}
              className="inline-flex rounded-full border p-1"
            >
              <button
                type="button"
                onClick={() => setPalette('editorial')}
                style={
                  palette === 'editorial'
                    ? { backgroundColor: 'var(--accent-gold)', color: 'var(--text-on-accent)' }
                    : { color: 'var(--text-primary)' }
                }
                className="rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider"
              >
                Variante A · Editorial Oro
              </button>
              <button
                type="button"
                onClick={() => setPalette('neon-hybrid')}
                style={
                  palette === 'neon-hybrid'
                    ? { backgroundColor: 'var(--lima)', color: '#0a0f06' }
                    : { color: 'var(--text-primary)' }
                }
                className="rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider"
              >
                Variante B · Neón Híbrido
              </button>
            </div>

            {/* Interruptor de Tema */}
            <button
              type="button"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              style={{
                backgroundColor: 'var(--canopy)',
                borderColor: 'var(--glass-border)',
                color: 'var(--text-primary)',
              }}
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-bold uppercase tracking-wider"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4 text-[var(--accent-gold)]" /> : <Moon className="h-4 w-4 text-[var(--accent-gold)]" />}
              <span>{theme === 'dark' ? 'Tema Mármol Caliza' : 'Tema Obsidiana'}</span>
            </button>
          </div>
        </header>

        {/* Comparativa Lado a Lado: Web vs Extensión */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* 1. MUESTRA WEB */}
          <section
            style={{
              backgroundColor: 'var(--glass-surface)',
              borderColor: 'var(--glass-border)',
              borderRadius: 'var(--radius-card)',
            }}
            className="lg:col-span-7 border p-7 space-y-6 backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: 'var(--glass-border)' }}>
              <div className="flex items-center gap-3">
                <Image
                  src="/brand/gca-logo-horizontal.png"
                  alt="Logo oficial GCA"
                  width={130}
                  height={40}
                  className="h-9 w-auto object-contain"
                />
                <span style={{ color: 'var(--text-muted)' }} className="text-xs uppercase tracking-widest">
                  lagrancolinaarquitectos.com
                </span>
              </div>
              <span
                style={{ backgroundColor: 'var(--web-badge-bg)', color: 'var(--web-badge-text)' }}
                className="gca-pulse rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider"
              >
                Novedad
              </span>
            </div>

            <div>
              <span style={{ fontFamily: 'var(--font-accent)', color: 'var(--accent-gold)' }} className="text-2xl">
                01 · Arquitectura & Phygital
              </span>
              <h2 className="mt-1 text-4xl sm:text-5xl font-black uppercase tracking-tight">
                PLACA INTELIGENTE NFC + QR
              </h2>
              <p style={{ color: 'var(--text-secondary)' }} className="mt-2 text-base leading-relaxed">
                Madera teca o acrílico mate con chip NTAG215. Tipografía principal <strong>Science Gothic</strong>{' '}
                y acento <strong>Federant</strong> en sobretítulos y números grandes.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div
                style={{ backgroundColor: 'var(--moss)', borderColor: 'var(--glass-border)', borderRadius: 'var(--radius-card)' }}
                className="border p-5 space-y-3"
              >
                <span className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                  Precio Tabular COP
                </span>
                <p style={{ fontVariantNumeric: 'tabular-nums', color: 'var(--accent-gold)' }} className="text-3xl font-extrabold">
                  $ 89.000 COP
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setLoadingBtn(true);
                    setTimeout(() => setLoadingBtn(false), 1200);
                  }}
                  style={{ backgroundColor: 'var(--web-cta-bg)', color: 'var(--web-cta-text)' }}
                  className={`w-full inline-flex items-center justify-center gap-2 rounded-full py-3 text-xs font-bold uppercase tracking-widest ${loadingBtn ? 'gca-pulse' : ''}`}
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>{loadingBtn ? 'Procesando…' : 'Añadir al carrito'}</span>
                </button>
              </div>

              {/* Estado de carga Shimmer */}
              <div
                style={{ backgroundColor: 'var(--moss)', borderColor: 'var(--glass-border)', borderRadius: 'var(--radius-card)' }}
                className="border p-5 space-y-3"
              >
                <span className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                  Skeleton Shimmer (Carga)
                </span>
                <div className="gca-shimmer h-16 w-full rounded-lg" />
                <div className="gca-shimmer h-4 w-3/4 rounded" />
                <div className="gca-shimmer h-4 w-1/2 rounded" />
              </div>
            </div>
          </section>

          {/* 2. MUESTRA EXTENSIÓN UMMA ARQUITECTA (PANEL FUSION) */}
          <aside
            style={{
              backgroundColor: 'var(--glass-elevated)',
              borderColor: 'var(--glass-border)',
              borderRadius: 'var(--radius-card)',
              boxShadow: 'var(--glass-shadow)',
            }}
            className="lg:col-span-5 border p-6 space-y-5 backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: 'var(--glass-border)' }}>
              <div className="flex items-center gap-2.5">
                <Image
                  src="/brand/umma-logo-transparent.png"
                  alt="Logo Umma Arquitecta"
                  width={42}
                  height={42}
                  className="h-10 w-10 object-contain"
                />
                <div>
                  <span className="block text-sm font-bold uppercase tracking-wider">UMMA ARQUITECTA</span>
                  <span style={{ color: 'var(--text-muted)' }} className="block text-xs">
                    Autodesk Fusion · Panel Local
                  </span>
                </div>
              </div>

              <span
                style={{ backgroundColor: 'var(--moss)', borderColor: 'var(--glass-border)', color: 'var(--status-ok)' }}
                className="gca-status-pulse inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold"
              >
                <span className="h-2 w-2 rounded-full bg-[var(--status-ok)]" />
                Conectado (local)
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 text-xs font-semibold">
              {['Chat Umma', 'Editor 3D', 'Biblioteca', 'Exportar', 'Config'].map((tab, i) => (
                <span
                  key={tab}
                  style={
                    i === 0
                      ? { background: 'var(--accent-gold-gradient)', color: 'var(--text-on-accent)' }
                      : { backgroundColor: 'var(--moss)', color: 'var(--text-secondary)' }
                  }
                  className="rounded-lg px-3 py-1.5"
                >
                  {tab}
                </span>
              ))}
            </div>

            <div
              style={{
                backgroundColor: 'var(--bg-base)',
                borderColor: 'var(--glass-border)',
                fontFamily: 'var(--font-mono)',
                borderRadius: 'var(--radius-card)',
              }}
              className="border p-4 text-xs space-y-1.5"
            >
              <div className="flex items-center gap-2" style={{ color: 'var(--accent-gold)' }}>
                <Terminal className="h-3.5 w-3.5" />
                <span>/ArqDig placa_teca --ancho=120mm</span>
              </div>
              <p style={{ color: 'var(--text-secondary)' }}>
                # Validación AST real lista · 0 dependencias CDN
              </p>
            </div>

            <button
              type="button"
              className="gca-btn-gold w-full inline-flex items-center justify-center gap-2 py-3 text-xs font-bold uppercase tracking-widest"
            >
              <Sparkles className="h-4 w-4" />
              <span>Generar en Fusion (Oro Atelier)</span>
            </button>

            <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
              <CheckCircle2 className="h-4 w-4 text-[var(--status-ok)]" />
              <span>Misma paleta base bosque + oro en web y extensión.</span>
            </div>
          </aside>
        </div>

        {/* Prueba de Glifos en Español */}
        <section
          style={{ backgroundColor: 'var(--moss)', borderColor: 'var(--glass-border)', borderRadius: 'var(--radius-card)' }}
          className="border p-6 space-y-3"
        >
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--accent-gold)' }}>
            <Layers className="h-4 w-4" />
            <span>Verificación de Glifos en Español (Science Gothic + Federant)</span>
          </span>
          <p className="text-lg sm:text-xl font-medium">
            Science Gothic: á é í ó ú ü ñ Á É Í Ó Ú Ñ ¿ ¡ « » — – … $ 89.000 COP
          </p>
          <p style={{ fontFamily: 'var(--font-accent)', color: 'var(--accent-gold)' }} className="text-2xl sm:text-3xl">
            Federant (≥ 20px): Diseño Arquitectónico · Edición Nº 01 «Bogotá» — $ COP
          </p>
        </section>
      </div>
    </div>
  );
}
