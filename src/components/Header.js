'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useCart } from './CartContext';
import { ShoppingBag, Menu, X } from 'lucide-react';
import ThemeToggle from './gca/ThemeToggle';

const NAV_LINKS = [
  { href: '/', label: 'Inicio' },
  { href: '/negocios', label: 'Para Negocios' },
  { href: '/Umma_Arquitecta/', label: 'Umma' },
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
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      style={{
        backgroundColor: compact ? 'var(--glass-elevated)' : 'var(--glass-surface)',
        borderColor: 'var(--glass-border)',
      }}
      className={`fixed top-0 left-0 right-0 z-40 border-b backdrop-blur-xl transition-all duration-300 ${
        compact ? 'py-2' : 'py-3.5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <Image
            src="/brand/gca-logo-horizontal.png"
            alt="La Gran Colina Arquitectos — GCA"
            width={130}
            height={40}
            priority
            className={`w-auto object-contain transition-all duration-300 ${
              compact ? 'h-7' : 'h-9'
            }`}
          />
          <div className="hidden xl:block leading-tight">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              La Gran Colina
            </span>
            <span className="block text-[9px] font-medium uppercase tracking-[0.18em] text-[var(--accent-gold)]">
              Arquitectos · Phygital
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-4 xl:gap-5">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href) || (item.href === '/shop' && pathname.startsWith('/product'));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                  active ? 'text-[var(--accent-gold)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Abrir carrito (${cartItemCount} productos)`}
            style={{
              background: 'var(--accent-gold-gradient)',
              color: 'var(--text-on-accent)',
            }}
            className={`relative inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-transform hover:scale-[1.02] ${
              cartItemCount > 0 ? 'gca-pulse' : ''
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Carrito</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--bg-base)] px-1.5 text-[11px] font-bold text-[var(--accent-gold)]">
              {cartItemCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            style={{ borderColor: 'var(--glass-border)', color: 'var(--text-primary)' }}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <nav
          aria-label="Navegación móvil"
          style={{ backgroundColor: 'var(--bg-base)', borderColor: 'var(--glass-border)' }}
          className="border-t px-5 py-5 lg:hidden"
        >
          <ul className="space-y-3">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-1.5 text-sm font-bold uppercase tracking-widest text-[var(--text-primary)] hover:text-[var(--accent-gold)]"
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
