import { fetchProducts } from '../../utils/firebase';
import ShopBentoClient from '../../components/gca/ShopBentoClient';

export const revalidate = 60;

export const metadata = {
  title: 'Tienda Phygital (Físico y Digital)',
  description:
    'Compra placas inteligentes NFC y QR en madera y acrílico, menús digitales, planos arquitectónicos, plantillas y packs en COP.',
};

export default async function ShopPage() {
  let products = [];
  try {
    products = (await fetchProducts()) || [];
  } catch (err) {
    console.error('[Shop] Error cargando catálogo:', err);
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] px-5 pt-28 pb-24 text-[var(--blanco)] sm:px-10">
      <div className="mx-auto max-w-7xl space-y-12">
        <header className="max-w-3xl space-y-4">
          <span className="gca-font-editorial inline-block rounded-full border border-[var(--oro)]/40 bg-[var(--bg-2)] px-4 py-1 text-xs font-bold uppercase tracking-[0.25em] text-[var(--oro)]">
            Colección Oficial · Precios en COP
          </span>
          <h1 className="gca-font-display text-[clamp(3rem,9vw,7rem)] text-[var(--blanco)]">
            TIENDA <span className="text-[var(--lima)]">PHYGITAL</span>
          </h1>
          <p className="text-base sm:text-lg text-[var(--muted)]">
            Hardware inteligente NFC/QR fabricado en Colombia y productos digitales de descarga inmediata
            administrados en tiempo real.
          </p>
        </header>

        <ShopBentoClient products={products} />
      </div>
    </div>
  );
}
