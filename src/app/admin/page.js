import M16AdminPanel from '@/components/gca/M16AdminPanel';
import { fetchProducts } from '@/utils/firebase';

export const metadata = {
  title: 'GCA OS — M16 Consola Administrativa',
  description: 'Panel administrativo privado de La Gran Colina Arquitectos — APONTE S.A.S.',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  let initialProducts = [];
  try {
    initialProducts = (await fetchProducts()) || [];
  } catch {
    initialProducts = [];
  }

  return <M16AdminPanel initialProducts={initialProducts} />;
}
