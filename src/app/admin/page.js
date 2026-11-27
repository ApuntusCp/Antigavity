import { fetchProducts } from '../../utils/firebase';
import AdminConsoleClient from '../../components/gca/AdminConsoleClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Consola Administrativa GCA',
  description: 'Consola de inventario y configuración de La Gran Colina Arquitectos — GCA Phygital.',
  robots: { index: false, follow: false },
};

export default async function AdminPage({ searchParams }) {
  const params = await searchParams;
  const activeModule = typeof params?.module === 'string' ? params.module : 'gca_web';

  let products = [];
  try {
    products = await fetchProducts();
  } catch (error) {
    console.error('[Admin] Error cargando productos:', error);
  }

  return <AdminConsoleClient initialProducts={products} initialModule={activeModule} />;
}
