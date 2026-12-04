import { PRODUCTION_LEAD_TIME } from '@/utils/m3-catalog';

export const metadata = {
  title: 'Términos, Envíos, Retracto y Licencias',
  description:
    'Términos y condiciones de compra física y digital en La Gran Colina Arquitectos (APONTE S.A.S.) conforme a la Ley 1480 de 2011.',
  alternates: {
    canonical: 'https://lagrancolinaarquitectos.com/terminos-de-servicio',
  },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: 'https://lagrancolinaarquitectos.com/terminos-de-servicio',
    title: 'Términos, Envíos y Licencias — APONTE S.A.S.',
    description:
      'Condiciones de producción, envío nacional, retracto (Ley 1480 de 2011) y facturación electrónica DIAN.',
  },
};

export default function TermsPage() {
  const isTestEnv = process.env.NODE_ENV !== 'production' || process.env.VERCEL_ENV === 'preview';

  return (
    <div className="min-h-screen bg-[var(--bg)] px-5 pt-28 pb-24 text-[var(--blanco)] sm:px-10">
      <article className="mx-auto max-w-3xl space-y-6">
        {isTestEnv && (
          <div className="rounded-none border border-[var(--oro)] bg-[var(--oro)]/15 px-4 py-3 text-xs font-bold uppercase tracking-widest text-[var(--oro)]">
            BORRADOR — REVISAR CON ABOGADO ANTES DE PUBLICACIÓN DEFINITIVA
          </div>
        )}

        <h1 className="gca-font-display text-4xl sm:text-6xl text-[var(--blanco)]">
          TÉRMINOS, ENVÍOS & <span className="text-[var(--oro)]">LICENCIAS</span>
        </h1>
        <p className="text-xs font-mono text-[var(--muted)]">
          APONTE S.A.S. · NIT 1001204714-1 · Estatuto del Consumidor (Ley 1480 de 2011)
        </p>

        <section className="space-y-3 text-sm sm:text-base text-[var(--muted)]">
          <h2 className="gca-font-editorial text-lg font-bold text-[var(--lima)]">
            1. Precios y Pagos en COP
          </h2>
          <p>
            Todos los precios se expresan en pesos colombianos (COP). Los pagos en línea se procesan de
            forma segura mediante <strong className="text-[var(--blanco)]">Bold</strong>. No almacenamos datos de tarjetas.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base text-[var(--muted)]">
          <h2 className="gca-font-editorial text-lg font-bold text-[var(--lima)]">
            2. Productos Físicos: Producción, Envíos y Derecho de Retracto
          </h2>
          <p>
            Las placas inteligentes NFC/QR se fabrican y graban de manera personalizada según los datos de tu negocio.
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong className="text-[var(--blanco)]">Tiempo de producción:</strong> {PRODUCTION_LEAD_TIME} (incluido dentro del plazo total de entrega tras aprobar tu diseño).
            </li>
            <li>
              <strong className="text-[var(--blanco)]">Tiempo de envío y entrega:</strong> en el transcurso de 5 días hábiles colombianos a nivel nacional según ciudad de destino.
            </li>
          </ul>
          <p>
            Conforme al Art. 47 de la Ley 1480 de 2011, cuentas con 5 días hábiles desde la entrega para ejercer el derecho de
            retracto sobre productos físicos estándar sin uso y en su empaque original (salvo piezas
            personalizadas bajo pedido).
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base text-[var(--muted)]">
          <h2 className="gca-font-editorial text-lg font-bold text-[var(--lima)]">
            3. Productos Digitales: Licencias y Reembolsos
          </h2>
          <p>
            Los productos digitales (menús, plantillas, planos y software) otorgan una licencia comercial
            no exclusiva para 1 proyecto o sede. Una vez generado y descargado el paquete digital, no
            aplica devolución salvo defecto técnico comprobado no resuelto por soporte.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base text-[var(--muted)]">
          <h2 className="gca-font-editorial text-lg font-bold text-[var(--oro)]">
            4. Facturación Electrónica DIAN
          </h2>
          <p>
            Por cada compra aprobada, APONTE S.A.S. emite factura electrónica válida ante la DIAN al correo electrónico registrado en el pedido. Si requieres factura a nombre de empresa con RUT, indícanos los datos en el proceso de compra o escríbenos a{' '}
            <span className="text-[var(--blanco)]">GCA@lagrancolinaarquitectos.com</span>.
          </p>
        </section>
      </article>
    </div>
  );
}
