'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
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
        compact ? 'py-2' : 'py-3'
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Solo Logo GCA con animación */}
        <Link href="/" aria-label="Inicio — GCA" className="relative z-20 shrink-0 group">
          <motion.div
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 24 }}
            className="relative flex items-center rounded-xl px-1.5 py-1 transition-shadow duration-300 group-hover:drop-shadow-[0_0_14px_rgba(232,185,49,0.45)]"
          >
            <Image
              src="/brand/gca-logo-horizontal.png"
              alt="Logo GCA"
              width={108}
              height={34}
              priority
              className={`w-auto object-contain transition-all duration-300 ${
                compact ? 'h-7' : 'h-8'
              }`}
            />
          </motion.div>
        </Link>

        {/* Navegación Desktop Interactiva (sin solapamientos ni cortes) */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex flex-1 items-center justify-center gap-0.5 xl:gap-1.5"
        >
          {NAV_LINKS.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href) ||
                  (item.href === '/shop' && pathname.startsWith('/product'));
            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative shrink-0 whitespace-nowrap rounded-full px-2 xl:px-2.5 py-2 text-[10.5px] xl:text-[11px] font-semibold uppercase tracking-wide transition-colors"
              >
                {active && (
                  <motion.span
                    layoutId="header-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full border border-[var(--accent-gold)]/45 bg-[var(--accent-gold)]/12"
                  />
                )}
                <motion.span
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  className={`relative z-10 inline-block transition-colors duration-200 ${
                    active
                      ? 'text-[var(--accent-gold)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                </motion.span>
              </Link>
            );
          })}
        </nav>

        {/* Acciones animadas */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <ThemeToggle />

          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsCartOpen(true)}
            aria-label={`Abrir carrito (${cartItemCount} productos)`}
            style={{
              background: 'var(--accent-gold-gradient)',
              color: 'var(--text-on-accent)',
            }}
            className={`relative inline-flex min-h-[44px] items-center gap-2 rounded-full px-3.5 sm:px-4 py-2 text-xs font-bold uppercase tracking-wider shadow-md transition-shadow hover:shadow-[0_0_20px_rgba(232,185,49,0.4)] ${
              cartItemCount > 0 ? 'gca-pulse' : ''
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Carrito</span>
            <motion.span
              key={cartItemCount}
              initial={{ scale: 0.75 }}
              animate={{ scale: 1 }}
              className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--bg-base)] px-1.5 text-[11px] font-bold text-[var(--accent-gold)]"
            >
              {cartItemCount}
            </motion.span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            style={{ borderColor: 'var(--glass-border)', color: 'var(--text-primary)' }}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </motion.button>
        </div>
      </div>

      {/* Menú Móvil Animado */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            aria-label="Navegación móvil"
            style={{ backgroundColor: 'var(--bg-base)', borderColor: 'var(--glass-border)' }}
            className="overflow-hidden border-t px-5 py-4 lg:hidden"
          >
            <ul className="space-y-1.5">
              {NAV_LINKS.map((item) => {
                const active =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-[44px] items-center rounded-xl px-3 text-sm font-bold uppercase tracking-widest transition-colors ${
                        active
                          ? 'bg-[var(--accent-gold)]/15 text-[var(--accent-gold)]'
                          : 'text-[var(--text-primary)] hover:bg-white/5 hover:text-[var(--accent-gold)]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
