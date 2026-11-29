import { MessageCircle, Mail, MapPin } from 'lucide-react';
import DynamicContact from '../../components/DynamicContact';

export const metadata = {
  title: 'Contacto & WhatsApp',
  description:
    'Comunícate con La Gran Colina Arquitectos en Colombia vía WhatsApp (+57 302 769 7935) o correo GCA@lagrancolinaarquitectos.com.',
  alternates: {
    canonical: 'https://lagrancolinaarquitectos.com/contacto',
  },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: 'https://lagrancolinaarquitectos.com/contacto',
    title: 'Contacto & WhatsApp — La Gran Colina Arquitectos',
    description:
      'Cotiza tu vitrina QR, menú digital o sistema de cobro con facturación electrónica por WhatsApp.',
    images: [{ url: '/brand/umma-logo-gradient.jpg', width: 1200, height: 630 }],
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] px-5 pt-28 pb-24 text-[var(--blanco)] sm:px-10">
      <div className="mx-auto max-w-5xl space-y-12">
        <header className="space-y-4">
          <span className="gca-font-editorial text-xs font-bold uppercase tracking-[0.25em] text-[var(--lima)]">
            Atención Directa · Colombia
          </span>
          <h1 className="gca-font-display text-[clamp(3rem,9vw,7rem)] text-[var(--blanco)]">
            HABLEMOS DE TU <span className="text-[var(--oro)]">PROYECTO</span>
          </h1>
          <p className="max-w-2xl text-base text-[var(--muted)]">
            Cotiza placas inteligentes NFC/QR personalizadas, menús digitales, desarrollo web o
            consultoría arquitectónica.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <a
            href="https://wa.me/573027697935?text=Hola%20La%20Gran%20Colina%20Arquitectos%2C%20quiero%20cotizar%20un%20proyecto%20o%20producto%20phygital."
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-3xl border border-[var(--lima)]/40 bg-[var(--bg-2)] p-6 transition-colors hover:border-[var(--lima)]"
          >
            <MessageCircle className="h-6 w-6 text-[var(--lima)]" />
            <h2 className="gca-font-display mt-4 text-2xl text-[var(--blanco)]">WHATSAPP DIRECTO</h2>
            <p className="mt-1 text-sm text-[var(--muted)]">+57 302 769 7935</p>
          </a>

          <div className="rounded-3xl border border-white/15 bg-[var(--bg-2)] p-6">
            <Mail className="h-6 w-6 text-[var(--oro)]" />
            <h2 className="gca-font-display mt-4 text-2xl text-[var(--blanco)]">CORREO</h2>
            <p className="mt-1 text-sm text-[var(--muted)] break-all">GCA@lagrancolinaarquitectos.com</p>
          </div>

          <div className="rounded-3xl border border-white/15 bg-[var(--bg-2)] p-6">
            <MapPin className="h-6 w-6 text-[var(--lima)]" />
            <h2 className="gca-font-display mt-4 text-2xl text-[var(--blanco)]">UBICACIÓN</h2>
            <p className="mt-1 text-sm text-[var(--muted)]">Bogotá D.C., Colombia · Envíos nacionales</p>
          </div>
        </div>

        <div className="rounded-3xl border border-white/15 bg-[var(--bg-2)] p-6 sm:p-10">
          <DynamicContact />
        </div>
      </div>
    </div>
  );
}
