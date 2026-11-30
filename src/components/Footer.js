import Link from 'next/link';
import Image from 'next/image';
import { Lock, Mail, MapPin, MessageCircle } from 'lucide-react';
import { ArchNorthIcon, ArchCompassIcon, ArchScaleBar } from './gca/ArchSymbols';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: 'var(--moss)',
        borderColor: 'var(--glass-border)',
        color: 'var(--text-primary)',
      }}
      className="border-t px-5 pt-16 pb-12 sm:px-10"
    >
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/brand/gca-logo-horizontal.png"
                alt="Logo oficial GCA"
                width={130}
                height={42}
                className="h-10 w-auto object-contain"
              />
              <span className="gca-font-display text-xl text-[var(--text-primary)]">
                LA GRAN COLINA ARQUITECTOS
              </span>
            </div>
            <p className="max-w-md text-sm text-[var(--text-secondary)]">
              Estudio de arquitectura de autor y tienda phygital en Colombia. Hardware inteligente NFC/QR,
              menús digitales, planos, plantillas y software.
            </p>
            <div className="flex flex-wrap gap-3 pt-2 text-xs text-[var(--text-secondary)]">
              <span
                style={{ backgroundColor: 'var(--bg-base)', borderColor: 'var(--glass-border)' }}
                className="inline-flex items-center gap-1.5 rounded-none border px-3 py-1.5"
              >
                <Lock className="h-3.5 w-3.5 text-[var(--status-ok)]" />
                Pagos seguros Bold (COP)
              </span>
              <span
                style={{ backgroundColor: 'var(--bg-base)', borderColor: 'var(--glass-border)' }}
                className="inline-flex items-center gap-1.5 rounded-none border-2 px-3 py-1.5 font-mono"
              >
                <ArchCompassIcon className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                APONTE S.A.S. · NIT 1001204714-1
              </span>
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--accent-gold)] mb-4">
                Explorar
              </h3>
              <ul className="space-y-2.5 text-[var(--text-secondary)]">
                <li><Link href="/negocios" className="hover:text-[var(--text-primary)]">Para Negocios</Link></li>
                <li><Link href="/Umma_Arquitecta/" className="hover:text-[var(--text-primary)]">Umma Arquitecta</Link></li>
                <li><Link href="/proyectos" className="hover:text-[var(--text-primary)]">Proyectos</Link></li>
                <li><Link href="/shop" className="hover:text-[var(--text-primary)]">Tienda Phygital</Link></li>
                <li><Link href="/catalogos" className="hover:text-[var(--text-primary)]">Catálogos</Link></li>
                <li><Link href="/blog" className="hover:text-[var(--text-primary)]">Artículos</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--accent-gold)] mb-4">
                Firma & Legal
              </h3>
              <ul className="space-y-2.5 text-[var(--text-secondary)]">
                <li><Link href="/nosotros" className="hover:text-[var(--text-primary)]">Nosotros</Link></li>
                <li><Link href="/contacto" className="hover:text-[var(--text-primary)]">Contacto & WhatsApp</Link></li>
                <li><Link href="/terminos-de-servicio" className="hover:text-[var(--text-primary)]">Términos y Envíos</Link></li>
                <li><Link href="/habeas-data" className="hover:text-[var(--text-primary)]">Habeas Data</Link></li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--accent-gold)] mb-4">
                Contacto
              </h3>
              <ul className="space-y-2.5 text-[var(--text-secondary)]">
                <li>
                  <a
                    href="https://wa.me/573027697935"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-[var(--text-primary)]"
                  >
                    <MessageCircle className="h-4 w-4 text-[var(--lima)] shrink-0" />
                    <span>+57 302 769 7935</span>
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <Mail className="mt-0.5 h-4 w-4 text-[var(--accent-gold)] shrink-0" />
                  <a
                    href="mailto:GCA@lagrancolinaarquitectos.com"
                    className="break-all sm:break-normal hover:text-[var(--text-primary)]"
                  >
                    GCA@lagrancolinaarquitectos.com
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[var(--accent-gold)] shrink-0" />
                  <span>Bogotá D.C., Colombia</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div
          style={{ borderColor: 'var(--glass-border)' }}
          className="flex flex-col gap-3 border-t-2 pt-6 font-mono text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="inline-flex items-center gap-2">
            <ArchNorthIcon className="h-4 w-4 text-[var(--accent-gold)]" />
            <span>© {year} La Gran Colina Arquitectos — APONTE S.A.S. · Todos los derechos reservados.</span>
          </p>
          <ArchScaleBar label="BOGOTÁ D.C. · PRECIOS EN COP" />
        </div>
      </div>
    </footer>
  );
}
