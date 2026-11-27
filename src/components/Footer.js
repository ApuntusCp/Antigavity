import Link from 'next/link';
import { ShieldCheck, Lock, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[var(--bg)] px-5 pt-16 pb-12 text-[var(--blanco)] sm:px-10">
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--lima)] font-black text-[var(--tinta)]">
                GCA
              </span>
              <span className="gca-font-display text-2xl text-[var(--blanco)]">
                LA GRAN COLINA ARQUITECTOS
              </span>
            </div>
            <p className="max-w-md text-sm text-[var(--muted)]">
              Estudio de arquitectura de autor y tienda phygital en Colombia. Hardware inteligente NFC/QR,
              menús digitales, planos, plantillas y desarrollo web.
            </p>
            <div className="flex flex-wrap gap-3 pt-2 text-xs text-[var(--muted)]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[var(--bg-2)] px-3 py-1.5">
                <Lock className="h-3.5 w-3.5 text-[var(--lima)]" />
                Pagos seguros Bold (COP)
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[var(--bg-2)] px-3 py-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--oro)]" />
                APONTE S.A.S. · NIT 100120471-4
              </span>
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div>
              <h3 className="gca-font-editorial text-xs font-bold uppercase tracking-widest text-[var(--lima)] mb-4">
                Explorar
              </h3>
              <ul className="space-y-2.5 text-[var(--muted)]">
                <li><Link href="/proyectos" className="hover:text-[var(--blanco)]">Proyectos</Link></li>
                <li><Link href="/shop" className="hover:text-[var(--blanco)]">Tienda Phygital</Link></li>
                <li><Link href="/catalogos" className="hover:text-[var(--blanco)]">Catálogos</Link></li>
                <li><Link href="/blog" className="hover:text-[var(--blanco)]">Artículos</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="gca-font-editorial text-xs font-bold uppercase tracking-widest text-[var(--oro)] mb-4">
                Firma & Legal
              </h3>
              <ul className="space-y-2.5 text-[var(--muted)]">
                <li><Link href="/nosotros" className="hover:text-[var(--blanco)]">Nosotros</Link></li>
                <li><Link href="/contacto" className="hover:text-[var(--blanco)]">Contacto & WhatsApp</Link></li>
                <li><Link href="/terminos-de-servicio" className="hover:text-[var(--blanco)]">Términos y Envíos</Link></li>
                <li><Link href="/habeas-data" className="hover:text-[var(--blanco)]">Habeas Data</Link></li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="gca-font-editorial text-xs font-bold uppercase tracking-widest text-[var(--blanco)] mb-4">
                Contacto
              </h3>
              <ul className="space-y-2.5 text-[var(--muted)]">
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[var(--lima)] shrink-0" />
                  <span className="truncate">contacto@lagrancolinaarquitectos.com</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[var(--oro)] shrink-0" />
                  <span>Bogotá D.C., Colombia</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} La Gran Colina Arquitectos — APONTE S.A.S. Todos los derechos reservados.</p>
          <p>lagrancolinaarquitectos.com · Precios en COP</p>
        </div>
      </div>
    </footer>
  );
}
