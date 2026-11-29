'use client';

import { useState } from 'react';
import Link from 'next/link';
import { trackWhatsAppClick } from '@/utils/analytics-events';
import {
  MessageCircle,
  QrCode,
  Smartphone,
  Receipt,
  MapPin,
  Star,
  Search,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  Store,
  Clock,
  ShieldCheck,
} from 'lucide-react';

const WHATSAPP_NUMBER = '573027697935';

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_NEGOCIOS_CONTENT = {
  badge: 'Para tiendas, restaurantes y negocios de Bogotá',
  heroTitle: 'Que tus clientes te encuentren, vean tu carta y te paguen desde el celular',
  heroSubtitle:
    'Sin enredos ni palabras raras. Te entregamos tu placa con código QR, tu menú o catálogo en internet, te ayudamos a salir en Google y te conectamos con Soluciones Colina para cobrar y facturar.',
  heroCtaText: 'Hablar por WhatsApp',
  packages: [
    {
      id: 'vitrina-qr',
      name: 'Vitrina QR',
      tag: 'Ideal para empezar',
      price: '{{PRECIO}}',
      monthlyOption: 'Opción mensual: {{PRECIO_MENSUAL}}',
      description:
        'Tu placa física personalizada para el mostrador o las mesas. El cliente acerca el celular o escanea el código y abre tu negocio al instante.',
      features: [
        'Placa personalizada con el nombre y logo de tu negocio',
        'Botón directo a tu WhatsApp, horarios y ubicación',
        'Entrega en el transcurso de 5 días hábiles colombianos',
      ],
      whatsappMessage:
        'Hola, quiero información sobre el paquete Vitrina QR para mi negocio.',
    },
    {
      id: 'menu-catalogo',
      name: 'Menú o Catálogo digital',
      tag: 'Más pedido',
      price: '{{PRECIO}}',
      monthlyOption: 'Opción mensual: {{PRECIO_MENSUAL}}',
      description:
        'Muestra tus platos, productos y precios en el celular de tus clientes. Cambia precios o marca productos agotados cuando quieras.',
      features: [
        'Carta o catálogo rápido que carga bien incluso con datos móviles',
        'Pedidos directos a tu WhatsApp sin pagar comisiones por venta',
        'Compatible con tu placa QR/NFC y redes sociales',
      ],
      whatsappMessage:
        'Hola, me interesa el paquete de Menú o Catálogo digital para mi negocio.',
    },
    {
      id: 'cobra-factura',
      name: 'Cobra y factura (Soluciones Colina)',
      tag: 'Control total',
      price: '{{PRECIO}}',
      monthlyOption: 'Plan mensual: {{PRECIO_MENSUAL}}',
      description:
        'Sistema de caja sencillo para registrar ventas, controlar tu plata del día y emitir factura electrónica DIAN sin dolores de cabeza.',
      features: [
        'Cajero fácil de usar desde celular o computador',
        'Facturación electrónica DIAN integrada con APONTE S.A.S.',
        'Soporte cercano por WhatsApp cuando lo necesites',
      ],
      whatsappMessage:
        'Hola, quiero cotizar el paquete Cobra y factura (Soluciones Colina) para mi negocio.',
    },
  ],
  googleSteps: [
    {
      step: '1',
      title: 'Ordenamos tu perfil en Google',
      text: 'Dejamos listo el nombre de tu negocio, teléfono, horario real y fotos claras para que te vean serio desde el primer clic.',
    },
    {
      step: '2',
      title: 'Sales en Google Maps en tu barrio',
      text: 'Cuando alguien busque lo que vendes cerca de tu cuadra en Bogotá, tu local aparece en el mapa con indicaciones para llegar.',
    },
    {
      step: '3',
      title: 'Consigues más reseñas reales',
      text: 'Con tu placa QR en caja o en la mesa, tus clientes satisfechos dejan su calificación en 10 segundos y atraes más gente.',
    },
  ],
  testimonials: [
    {
      id: 't1',
      quote: '{{TESTIMONIO}}',
      author: '{{POR_CONFIRMAR}}',
      business: 'Negocio en Bogotá',
    },
    {
      id: 't2',
      quote: '{{TESTIMONIO}}',
      author: '{{POR_CONFIRMAR}}',
      business: 'Restaurante / Café',
    },
    {
      id: 't3',
      quote: '{{TESTIMONIO}}',
      author: '{{POR_CONFIRMAR}}',
      business: 'Comercio de barrio',
    },
  ],
  faqs: [
    {
      q: '¿Cuánto se demoran en entregarme mi placa personalizada?',
      a: 'Tiempo de producción: {{POR_CONFIRMAR}}. Tiempo de envío: en el transcurso de 5 días hábiles colombianos a Bogotá y toda Colombia. Los accesos digitales se activan mucho más rápido.',
    },
    {
      q: '¿Mis clientes tienen que descargar alguna aplicación para ver mi carta o tarjeta?',
      a: 'No. Solo abren la cámara de su celular, escanean el código QR (o acercan el teléfono si tiene NFC) y ven tu menú o vitrina al instante.',
    },
    {
      q: '¿Entregan factura electrónica por mi compra?',
      a: 'Sí. APONTE S.A.S. (NIT 1001204714-1) emite factura electrónica DIAN por tu compra. Además, con el paquete de Soluciones Colina puedes facturarle a tus propios clientes.',
    },
    {
      q: '¿Cómo funciona el soporte si necesito cambiar un precio o tengo una duda?',
      a: 'Nos escribes directo por WhatsApp al +57 302 769 7935 o al correo GCA@lagrancolinaarquitectos.com y te ayudamos paso a paso.',
    },
  ],
};

const DEMO_MENU_ITEMS = [
  { category: 'Desayunos', name: 'Caldo de costilla + arepa', price: '$14.000' },
  { category: 'Desayunos', name: 'Huevos al gusto + café', price: '$11.500' },
  { category: 'Almuerzos', name: 'Bandeja del día completa', price: '$18.000' },
  { category: 'Bebidas', name: 'Jugo natural en leche', price: '$6.000' },
];

export default function NegociosLandingClient({ cmsContent = null }) {
  const content = {
    ...DEFAULT_NEGOCIOS_CONTENT,
    ...(cmsContent && typeof cmsContent === 'object' ? cmsContent : {}),
  };

  const packages = Array.isArray(content.packages) && content.packages.length > 0
    ? content.packages
    : DEFAULT_NEGOCIOS_CONTENT.packages;
  const googleSteps = Array.isArray(content.googleSteps) && content.googleSteps.length > 0
    ? content.googleSteps
    : DEFAULT_NEGOCIOS_CONTENT.googleSteps;
  const testimonials = Array.isArray(content.testimonials) && content.testimonials.length > 0
    ? content.testimonials
    : DEFAULT_NEGOCIOS_CONTENT.testimonials;
  const faqs = Array.isArray(content.faqs) && content.faqs.length > 0
    ? content.faqs
    : DEFAULT_NEGOCIOS_CONTENT.faqs;

  const [demoTab, setDemoTab] = useState('vitrina');
  const [demoCategory, setDemoCategory] = useState('Todos');
  const [openFaq, setOpenFaq] = useState(0);

  const filteredDemoMenu =
    demoCategory === 'Todos'
      ? DEMO_MENU_ITEMS
      : DEMO_MENU_ITEMS.filter((item) => item.category === demoCategory);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--blanco)] pb-24">
      {/* 1. HERO PARA TENDEROS Y PEQUEÑOS EMPRESARIOS */}
      <section className="relative overflow-hidden px-5 pt-28 pb-16 sm:px-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 80% 20%, rgba(200,255,46,0.16), transparent 45%), radial-gradient(circle at 15% 75%, rgba(232,185,49,0.16), transparent 45%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-6xl space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--lima)]/40 bg-[var(--bg-2)] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[var(--lima)]">
            <Store className="h-3.5 w-3.5" />
            <span>{content.badge}</span>
          </span>

          <h1 className="gca-font-display max-w-4xl text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.04] text-[var(--text-primary)]">
            {content.heroTitle}
          </h1>

          <p className="max-w-2xl text-base sm:text-lg text-[var(--text-secondary)]">
            {content.heroSubtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href={buildWhatsAppUrl('Hola, quiero que me ayuden con mi negocio (Vitrina QR / Menú / Soluciones Colina).')}
              target="_blank"
              rel="noopener noreferrer"
              className="gca-magnetic-btn inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--lima)] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[var(--tinta)] shadow-lg hover:bg-[var(--oro)]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{content.heroCtaText}</span>
            </a>

            <a
              href="#paquetes"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-[var(--bg-2)] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[var(--blanco)] hover:border-[var(--oro)] hover:text-[var(--oro)]"
            >
              <span>Ver los 3 paquetes</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="flex flex-wrap gap-4 pt-3 text-xs text-[var(--muted)]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[var(--lima)]" />
              Pagos en COP con Bold (PSE, Nequi, tarjetas)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-[var(--oro)]" />
              Envíos en el transcurso de 5 días hábiles colombianos
            </span>
          </div>
        </div>
      </section>

      {/* 2. LOS 3 PAQUETES CLAROS */}
      <section id="paquetes" className="mx-auto max-w-6xl px-5 py-14 sm:px-10">
        <div className="mb-10 max-w-2xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--oro)]">
            Elige lo que necesita tu negocio
          </span>
          <h2 className="gca-font-display text-3xl sm:text-5xl text-[var(--blanco)]">
            3 PAQUETES CLAROS
          </h2>
          <p className="text-sm sm:text-base text-[var(--muted)]">
            Empieza con tu placa QR, suma tu menú digital o lleva tu caja y facturación electrónica al día.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {packages.map((pkg, idx) => {
            const Icon = idx === 0 ? QrCode : idx === 1 ? Smartphone : Receipt;
            const highlight = idx === 1;
            return (
              <article
                key={pkg.id || pkg.name}
                className={`flex flex-col justify-between rounded-3xl border p-7 ${
                  highlight
                    ? 'border-[var(--lima)] bg-[var(--bg-2)] shadow-[0_0_40px_rgba(200,255,46,0.12)]'
                    : 'border-white/15 bg-[var(--bg-2)]'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-black/50 text-[var(--lima)]">
                      <Icon className="h-5 w-5" />
                    </span>
                    {pkg.tag && (
                      <span className="rounded-full border border-[var(--oro)]/40 bg-[var(--oro)]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--oro)]">
                        {pkg.tag}
                      </span>
                    )}
                  </div>

                  <h3 className="gca-font-display text-2xl sm:text-3xl text-[var(--blanco)]">
                    {pkg.name}
                  </h3>

                  <div>
                    <p className="gca-font-display text-3xl text-[var(--lima)]">{pkg.price}</p>
                    {pkg.monthlyOption && (
                      <p className="mt-1 text-xs text-[var(--muted)]">{pkg.monthlyOption}</p>
                    )}
                  </div>

                  <p className="text-sm text-[var(--muted)]">{pkg.description}</p>

                  <ul className="space-y-2.5 pt-2">
                    {(pkg.features || []).map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-sm text-[var(--blanco)]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--lima)]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-white/10">
                  <a
                    href={buildWhatsAppUrl(
                      pkg.whatsappMessage ||
                        `Hola, quiero información sobre el paquete ${pkg.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick('negocios_package', pkg.name)}
                    className={`flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold uppercase tracking-wider transition-colors ${
                      highlight
                        ? 'bg-[var(--lima)] text-[var(--tinta)] hover:bg-[var(--oro)]'
                        : 'border border-white/25 bg-black/40 text-[var(--blanco)] hover:border-[var(--lima)] hover:text-[var(--lima)]'
                    }`}
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Pedir {pkg.name} por WhatsApp</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. VISIBILIDAD EN GOOGLE EN 3 PASOS */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-10">
        <div className="rounded-3xl border border-white/15 bg-[var(--bg-2)] p-7 sm:p-10">
          <div className="mb-8 max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--lima)]">
              Más clientes de tu barrio
            </span>
            <h2 className="gca-font-display text-3xl sm:text-5xl text-[var(--blanco)]">
              VISIBILIDAD EN GOOGLE EN 3 PASOS
            </h2>
            <p className="text-sm sm:text-base text-[var(--muted)]">
              Para que cuando alguien busque cerca de tu cuadra, te encuentre a ti primero y no a la competencia.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {googleSteps.map((item, idx) => {
              const Icon = idx === 0 ? Search : idx === 1 ? MapPin : Star;
              return (
                <div key={item.step} className="rounded-2xl border border-white/10 bg-black/35 p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="gca-font-display text-3xl text-[var(--oro)]">0{item.step}</span>
                    <Icon className="h-5 w-5 text-[var(--lima)]" />
                  </div>
                  <h3 className="text-lg font-bold text-[var(--blanco)]">{item.title}</h3>
                  <p className="text-sm text-[var(--muted)]">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. DEMO EN VIVO DE TARJETA QR Y MENÚ DE EJEMPLO */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--oro)]">
              Pruébalo aquí mismo
            </span>
            <h2 className="gca-font-display text-3xl sm:text-5xl text-[var(--blanco)]">
              ASÍ LO VE TU CLIENTE EN EL CELULAR
            </h2>
            <p className="text-sm sm:text-base text-[var(--muted)]">
              Cambia entre la tarjeta digital de tu negocio y un menú de ejemplo para ver lo fácil y rápido que funciona.
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setDemoTab('vitrina')}
                className={`min-h-[44px] rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                  demoTab === 'vitrina'
                    ? 'bg-[var(--lima)] text-[var(--tinta)]'
                    : 'border border-white/20 bg-[var(--bg-2)] text-[var(--blanco)]'
                }`}
              >
                Demo Tarjeta Vitrina QR
              </button>
              <button
                type="button"
                onClick={() => setDemoTab('menu')}
                className={`min-h-[44px] rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                  demoTab === 'menu'
                    ? 'bg-[var(--oro)] text-[var(--tinta)]'
                    : 'border border-white/20 bg-[var(--bg-2)] text-[var(--blanco)]'
                }`}
              >
                Demo Menú de Ejemplo
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 flex justify-center">
            <div className="w-full max-w-sm rounded-[2rem] border-2 border-white/20 bg-[#0a0e09] p-5 shadow-2xl">
              {demoTab === 'vitrina' ? (
                <div className="space-y-4 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--lima)]/15 text-[var(--lima)]">
                    <Store className="h-7 w-7" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--oro)]">
                      Ejemplo · Cafetería y Panadería
                    </p>
                    <h3 className="gca-font-display mt-1 text-2xl text-[var(--blanco)]">
                      PANADERÍA DONDE JULIO
                    </h3>
                    <p className="mt-1 text-xs text-[var(--muted)]">
                      Abierto hoy: 6:00 a. m. – 8:00 p. m. · Bogotá
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => setDemoTab('menu')}
                      className="w-full min-h-[44px] rounded-xl bg-[var(--lima)] py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--tinta)]"
                    >
                      Ver carta y precios de hoy
                    </button>
                    <div className="w-full rounded-xl border border-white/15 bg-white/5 py-2.5 text-xs font-semibold text-[var(--blanco)]">
                      Pedir domicilio por WhatsApp
                    </div>
                    <div className="w-full rounded-xl border border-white/15 bg-white/5 py-2.5 text-xs font-semibold text-[var(--blanco)]">
                      Cómo llegar en Google Maps
                    </div>
                    <div className="w-full rounded-xl border border-white/15 bg-white/5 py-2.5 text-xs font-semibold text-[var(--oro)]">
                      ★ Déjanos tu reseña en Google
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-[var(--oro)]">Carta digital</p>
                      <h3 className="gca-font-display text-xl text-[var(--blanco)]">MENÚ DE EJEMPLO</h3>
                    </div>
                    <QrCode className="h-6 w-6 text-[var(--lima)]" />
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {['Todos', 'Desayunos', 'Almuerzos', 'Bebidas'].map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setDemoCategory(cat)}
                        className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                          demoCategory === cat
                            ? 'bg-[var(--lima)] text-[var(--tinta)]'
                            : 'bg-white/10 text-[var(--muted)]'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2">
                    {filteredDemoMenu.map((item) => (
                      <div
                        key={item.name}
                        className="flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-xs"
                      >
                        <div>
                          <p className="font-semibold text-[var(--blanco)]">{item.name}</p>
                          <p className="text-[10px] text-[var(--muted)]">{item.category}</p>
                        </div>
                        <span className="font-bold text-[var(--oro)]">{item.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIOS REALES */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-10">
        <div className="mb-8 space-y-2">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--lima)]">
            Negocios reales
          </span>
          <h2 className="gca-font-display text-3xl sm:text-5xl text-[var(--blanco)]">
            LO QUE DICEN NUESTROS CLIENTES
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <blockquote
              key={t.id}
              className="flex flex-col justify-between rounded-3xl border border-white/15 bg-[var(--bg-2)] p-6 space-y-4"
            >
              <p className="text-sm sm:text-base text-[var(--blanco)]">“{t.quote}”</p>
              <footer className="border-t border-white/10 pt-3 text-xs text-[var(--muted)]">
                <strong className="block text-[var(--oro)]">{t.author}</strong>
                <span>{t.business}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 6. PREGUNTAS FRECUENTES */}
      <section className="mx-auto max-w-4xl px-5 py-14 sm:px-10">
        <div className="mb-8 text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--oro)]">
            Dudas comunes
          </span>
          <h2 className="gca-font-display text-3xl sm:text-5xl text-[var(--blanco)]">
            PREGUNTAS FRECUENTES
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.q}
                className="rounded-2xl border border-white/15 bg-[var(--bg-2)] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-[48px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-bold text-[var(--blanco)]"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[var(--lima)] transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-white/10 px-5 py-4 text-sm text-[var(--muted)]">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-3xl border border-[var(--lima)]/40 bg-[var(--bg-2)] p-7 text-center space-y-4">
          <h3 className="gca-font-display text-2xl sm:text-3xl text-[var(--blanco)]">
            ¿LISTO PARA MOSTRAR TU NEGOCIO EN EL CELULAR?
          </h3>
          <p className="text-sm text-[var(--muted)]">
            Escríbenos y te asesoramos sin compromiso. También puedes ver nuestras placas en la tienda.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={buildWhatsAppUrl('Hola, quiero asesoría para mi negocio en Bogotá.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--lima)] px-7 py-3 text-xs font-bold uppercase tracking-wider text-[var(--tinta)] hover:bg-[var(--oro)]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Escribir por WhatsApp</span>
            </a>
            <Link
              href="/shop"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-xs font-bold uppercase tracking-wider text-[var(--blanco)] hover:border-[var(--lima)]"
            >
              <span>Ver placas en la tienda</span>
            </Link>
          </div>
        </div>
      </section>

      {/* BOTÓN FLOTANTE WHATSAPP EN MÓVIL */}
      <a
        href={buildWhatsAppUrl('Hola, quiero cotizar una solución para mi negocio.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Cotizar por WhatsApp"
        className="fixed bottom-4 right-4 z-40 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--lima)] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[var(--tinta)] shadow-2xl md:hidden"
      >
        <MessageCircle className="h-4 w-4" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
