'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from './CartContext';
import { ShoppingBag, Menu, X } from 'lucide-react';
import ThemeToggle from './gca/ThemeToggle';
import { ArchNorthIcon } from './gca/ArchSymbols';

const NAV_LINKS = [
  { href: '/', label: 'Inicio' },
  { href: '/negocios', label: 'Negocios' },
  { href: '/Umma_Arquitecta/', label: 'Umma' },
  { href: '/proyectos', label: 'Proyectos' },
  { href: '/shop', label: 'Tienda' },
  { href: '/catalogos', label: 'Catálogos' },
  { href: '/blog', label: 'Artículos' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/contacto', label: 'Contacto' },
];

export default function Header({ headerConfig = {} }) {
  const pathname = usePathname();
  const { cartItemCount, setIsCartOpen } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [compact, setCompact] = useState(false);

  const logoUrl = headerConfig.logoUrl || '/brand/gca-logo-horizontal.png';
  const logoAlt = headerConfig.logoAlt || 'Logo GCA — La Gran Colina Arquitectos';
  const logoMode = headerConfig.logoMode || 'imagen';
  const logoLabel = headerConfig.logoLabel || 'GCA';
  const logoHeightPx = Math.min(64, Math.max(20, Number(headerConfig.logoHeightPx) || 28));
  const logoFrameStyle = headerConfig.logoFrameStyle || 'brutalista';
  const logoShowNorthIcon = headerConfig.logoShowNorthIcon !== false;
  const logoBgColor = headerConfig.logoBgColor || '#0E140B';
  const showThemeToggle = headerConfig.showThemeToggle !== false;
  const showCartButton = headerConfig.showCartButton !== false;
  const accentColor =
    typeof headerConfig.accentColor === 'string' && /^#[0-9A-Fa-f]{3,8}$/.test(headerConfig.accentColor)
      ? headerConfig.accentColor
      : '#C8FF2E';
  const navLinks =
    Array.isArray(headerConfig.navLinks) && headerConfig.navLinks.length > 0
      ? headerConfig.navLinks
          .filter((item) => item && typeof item.href === 'string' && typeof item.label === 'string' && item.visible !== false)
          .map((item) => ({ href: item.href, label: item.label }))
      : NAV_LINKS;

  const frameClass =
    logoFrameStyle === 'sin_marco'
      ? 'flex items-center gap-1.5 px-1 py-0.5'
      : logoFrameStyle === 'limpio'
      ? 'flex items-center gap-1.5 border border-[var(--accent-gold)] px-2.5 py-1'
      : 'flex items-center gap-1.5 border-2 border-[var(--accent-gold)] px-2.5 py-1 shadow-[4px_4px_0px_0px_var(--accent-gold)] transition-shadow group-hover:shadow-[5px_5px_0px_0px_var(--lima)] group-hover:border-[var(--lima)]';

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      style={{ '--header-accent': accentColor }}
      className={`fixed top-0 left-0 right-0 z-40 border-b-[3px] border-[var(--accent-gold)] bg-[var(--bg-base)] text-[var(--text-primary)] transition-all duration-200 ${
        compact ? 'h-[54px] py-1 shadow-[0_4px_0_0_var(--accent-gold)]' : 'py-2'
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-2 sm:gap-3 px-3 sm:px-5 lg:px-6">
        {/* Logo GCA Configurable */}
        <Link href="/" aria-label="Inicio — GCA" className="relative z-20 shrink-0 group">
          <motion.div
            whileHover={{ x: -2, y: -2 }}
            whileTap={{ x: 2, y: 2 }}
            transition={{ type: 'spring', stiffness: 500, damping: 25 }}
            className={frameClass}
            style={logoFrameStyle === 'sin_marco' ? undefined : { backgroundColor: logoBgColor }}
          >
            {logoShowNorthIcon && <ArchNorthIcon className="h-4 w-4 text-[var(--lima)] shrink-0" />}
            {logoMode !== 'texto' && (
              <img
                src={logoUrl}
                alt={logoAlt}
                style={{ height: `${logoHeightPx}px`, width: 'auto' }}
                className="object-contain"
              />
            )}
            {(logoMode === 'texto' || logoMode === 'imagen_y_texto') && (
              <span className="font-mono text-sm font-black tracking-[0.2em] text-[#F6F4EA]">
                {logoLabel}
              </span>
            )}
          </motion.div>
        </Link>

        {/* Navegación Desktop Brutalista */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex flex-1 items-center justify-center gap-1 xl:gap-1.5"
        >
          {navLinks.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href) ||
                  (item.href === '/shop' && pathname.startsWith('/product'));
            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative shrink-0 whitespace-nowrap"
              >
                <motion.span
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 1 }}
                  className={`inline-flex items-center border-2 px-2 xl:px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-[0.06em] transition-colors ${
                    active
                      ? 'border-[#070907] bg-[#C8FF2E] text-[#070907] shadow-[3px_3px_0px_0px_var(--accent-gold)]'
                      : 'border-[var(--glass-border)] bg-[var(--moss)] text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:shadow-[3px_3px_0px_0px_var(--accent-gold)]'
                  }`}
                >
                  {item.label}
                </motion.span>
              </Link>
            );
          })}
        </nav>

        {/* Acciones Brutalistas (con margen limpio a la derecha) */}
        <div className="flex shrink-0 items-center gap-2 pr-1">
          {showThemeToggle && <ThemeToggle />}

          {showCartButton && (
            <motion.button
              type="button"
              whileHover={{ x: -2, y: -2 }}
              whileTap={{ x: 2, y: 2 }}
              onClick={() => setIsCartOpen(true)}
              aria-label={`Abrir carrito (${cartItemCount} productos)`}
              style={{ backgroundColor: accentColor }}
              className={`relative inline-flex min-h-[38px] items-center gap-2 border-2 border-[#070907] px-3 sm:px-3.5 py-1 font-mono text-xs font-black uppercase tracking-wider text-[#070907] shadow-[3px_3px_0px_0px_var(--accent-gold)] transition-shadow hover:shadow-[5px_5px_0px_0px_var(--accent-gold)] ${
                cartItemCount > 0 ? 'gca-pulse' : ''
              }`}
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Carrito</span>
              <motion.span
                key={cartItemCount}
                initial={{ scale: 0.75 }}
                animate={{ scale: 1 }}
                style={{ color: accentColor }}
                className="inline-flex h-5 min-w-5 items-center justify-center border border-[var(--accent-gold)] bg-[#070907] px-1.5 text-xs font-bold"
              >
                {cartItemCount}
              </motion.span>
            </motion.button>
          )}

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center border-2 border-[var(--accent-gold)] bg-[var(--moss)] text-[var(--text-primary)] shadow-[3px_3px_0px_0px_var(--accent-gold)] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </motion.button>
        </div>
      </div>

      {/* Menú Móvil Brutalista */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            aria-label="Navegación móvil"
            className="overflow-hidden border-t-2 border-[var(--accent-gold)] bg-[var(--bg-base)] px-4 py-4 lg:hidden"
          >
            <ul className="grid grid-cols-2 gap-2">
              {navLinks.map((item) => {
                const active =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-[44px] items-center justify-center border-2 px-3 font-mono text-xs font-bold uppercase tracking-wider ${
                        active
                          ? 'border-[#070907] bg-[var(--lima)] text-[#070907] shadow-[3px_3px_0px_0px_var(--accent-gold)]'
                          : 'border-[var(--glass-border)] bg-[var(--moss)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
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
