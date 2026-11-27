export const metadata = {
  title: 'Términos, Envíos, Retracto y Licencias',
  description:
    'Términos y condiciones de compra física y digital en La Gran Colina Arquitectos (APONTE S.A.S.) conforme a la Ley 1480 de 2011.',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] px-5 pt-28 pb-24 text-[var(--blanco)] sm:px-10">
      <article className="mx-auto max-w-3xl space-y-6">
        <div className="rounded-2xl border border-[var(--oro)] bg-[var(--oro)]/15 px-4 py-3 text-xs font-bold uppercase tracking-widest text-[var(--oro)]">
          BORRADOR — REVISAR CON ABOGADO ANTES DE PUBLICACIÓN DEFINITIVA
        </div>

        <h1 className="gca-font-display text-4xl sm:text-6xl text-[var(--blanco)]">
          TÉRMINOS, ENVÍOS & <span className="text-[var(--oro)]">LICENCIAS</span>
        </h1>
        <p className="text-xs font-mono text-[var(--muted)]">
          APONTE S.A.S. · NIT 100120471-4 · Estatuto del Consumidor (Ley 1480 de 2011)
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
            2. Productos Físicos: Envíos, Garantía y Derecho de Retracto
          </h2>
          <p>
            Despachamos a toda Colombia en 1 a 4 días hábiles según ciudad. Conforme al Art. 47 de la
            Ley 1480 de 2011, cuentas con 5 días hábiles desde la entrega para ejercer el derecho de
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
            4. Facturación Electrónica (Nota para Contabilidad)
          </h2>
          <p>
            Cada orden aprobada en Bold queda registrada en Firestore con los datos del comprador para
            emisión de factura electrónica DIAN conforme al flujo contable interno de APONTE S.A.S.
          </p>
        </section>
      </article>
    </div>
  );
}
