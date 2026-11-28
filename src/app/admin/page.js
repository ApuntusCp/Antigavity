import AdminDashboardClient from '../../components/admin/AdminDashboardClient';
import { fetchProducts, fetchCMSPage } from '../../utils/firebase';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Consola Administrativa — La Gran Colina Arquitectos',
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  let products = [];
  let ummaData = {};
  let globalData = {};

  try {
    products = await fetchProducts();
  } catch {
    products = [];
  }

  try {
    const ummaRes = await fetchCMSPage('umma_arquitecta');
    const block = ummaRes?.blocks?.find((b) => b.type === 'umma_hub')?.content;
    if (block) ummaData = block;
  } catch {}

  try {
    const globRes = await fetchCMSPage('global');
    const blocks = globRes?.blocks || [];
    globalData = {
      header: blocks.find((b) => b.type === 'header_config')?.content || {},
      footer: blocks.find((b) => b.type === 'footer_config')?.content || {},
      theme: blocks.find((b) => b.type === 'theme_config')?.content || {},
    };
  } catch {}

  return (
    <AdminDashboardClient
      initialProducts={Array.isArray(products) ? products : []}
      initialUmma={ummaData}
      initialGlobal={globalData}
    />
  );
}
