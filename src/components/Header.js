'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { useCart } from './CartContext';
import { ShoppingBag, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '/', label: 'Inicio' },
  { href: '/proyectos', label: 'Proyectos' },
  { href: '/shop', label: 'Tienda' },
  { href: '/catalogos', label: 'Catálogos' },
  { href: '/blog', label: 'Artículos' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/contacto', label: 'Contacto' },
];

export default function Header() {
  const pathname = usePathname();
  const { cartItemCount, setIsCartOpen } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-white/10 bg-[#070907]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-10">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--lima)] font-black text-[var(--tinta)] transition-transform group-hover:scale-105">
            GCA
          </span>
          <div className="leading-tight">
            <span className="gca-font-editorial block text-sm font-bold uppercase tracking-widest text-[var(--blanco)]">
              La Gran Colina
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--oro)]">
              Arquitectos · Phygital
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href) || (item.href === '/shop' && pathname.startsWith('/product'));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`gca-font-editorial text-xs font-bold uppercase tracking-widest transition-colors ${
                  active ? 'text-[var(--lima)]' : 'text-[var(--muted)] hover:text-[var(--blanco)]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Abrir carrito (${cartItemCount} productos)`}
            className="gca-font-editorial relative inline-flex items-center gap-2 rounded-full bg-[var(--lima)] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--tinta)] hover:bg-[var(--oro)]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Carrito</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--tinta)] px-1.5 text-[11px] font-bold text-[var(--lima)]">
              {cartItemCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[var(--blanco)] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <nav
          aria-label="Navegación móvil"
          className="border-t border-white/10 bg-[var(--bg)] px-5 py-5 lg:hidden"
        >
          <ul className="space-y-3">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="gca-font-editorial block py-1.5 text-sm font-bold uppercase tracking-widest text-[var(--blanco)] hover:text-[var(--lima)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
