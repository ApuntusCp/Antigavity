import './prototipo.css';

export const metadata = {
  title: 'Prototipo v2 — La Gran Colina Arquitectos | GCA Phygital',
  description: 'Prototipo de sistema de diseño para lagrancolinaarquitectos.com',
  robots: { index: false, follow: false },
};

export default function PrototipoLayout({ children }) {
  return <div className="gca-proto-root min-h-screen">{children}</div>;
}
