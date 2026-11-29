import Link from 'next/link';

export const metadata = {
  title: 'Política de Privacidad y Habeas Data',
  description:
    'Política de tratamiento de datos personales de La Gran Colina Arquitectos (APONTE S.A.S.) bajo la Ley 1581 de 2012 en Colombia.',
  alternates: {
    canonical: 'https://lagrancolinaarquitectos.com/habeas-data',
  },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: 'https://lagrancolinaarquitectos.com/habeas-data',
    title: 'Política de Privacidad y Habeas Data — APONTE S.A.S.',
    description:
      'Tratamiento de datos personales y consentimiento de analítica conforme a la Ley 1581 de 2012.',
  },
};

export default function PrivacyPage() {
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
          POLÍTICA DE PRIVACIDAD & <span className="text-[var(--lima)]">HABEAS DATA</span>
        </h1>
        <p className="text-xs font-mono text-[var(--muted)]">
          Ley 1581 de 2012 y Decreto 1377 de 2013 — República de Colombia
        </p>

        <section className="space-y-3 text-sm sm:text-base text-[var(--muted)]">
          <h2 className="gca-font-editorial text-lg font-bold text-[var(--lima)]">
            1. Responsable del Tratamiento
          </h2>
          <p>
            <strong className="text-[var(--blanco)]">APONTE S.A.S.</strong> (NIT <strong className="text-[var(--blanco)]">1001204714-1</strong>),
            operadora de <strong className="text-[var(--blanco)]">La Gran Colina Arquitectos — GCA Phygital</strong> (lagrancolinaarquitectos.com),
            con domicilio en Bogotá D.C., Colombia y correo de contacto{' '}
            <span className="text-[var(--blanco)]">GCA@lagrancolinaarquitectos.com</span>.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base text-[var(--muted)]">
          <h2 className="gca-font-editorial text-lg font-bold text-[var(--lima)]">
            2. Finalidades y Cookies
          </h2>
          <p>
            Los datos recolectados en pedidos, cotizaciones y descargas digitales se usan exclusivamente
            para procesar pagos (vía Bold), coordinar envíos nacionales, emitir licencias digitales y
            atender solicitudes PQR. Las cookies de analítica solo se activan tras consentimiento explícito.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base text-[var(--muted)]">
          <h2 className="gca-font-editorial text-lg font-bold text-[var(--lima)]">
            3. Derechos del Titular
          </h2>
          <p>
            Puedes conocer, actualizar, rectificar o solicitar la supresión de tus datos personales en
            cualquier momento escribiendo a GCA@lagrancolinaarquitectos.com o mediante nuestra sección{' '}
            <Link href="/contacto" className="text-[var(--lima)] underline">/contacto</Link>.
          </p>
        </section>
      </article>
    </div>
  );
}
