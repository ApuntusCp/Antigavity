import { Science_Gothic, Federant, JetBrains_Mono } from 'next/font/google';
import '../../styles/tokens.css';

const scienceGothic = Science_Gothic({
  subsets: ['latin', 'latin-ext'],
  weight: 'variable',
  axes: ['wdth', 'slnt', 'CTRS'],
  variable: '--font-science-gothic',
  display: 'swap',
});

const federant = Federant({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-federant',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  weight: ['400', '500', '700'],
  subsets: ['latin', 'latin-ext'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata = {
  title: 'Demo Sistema Unificado — Web & Umma Arquitecta',
  description: 'Demostración interactiva de Fase B: Science Gothic, Federant, Logos Oficiales, 2 Temas y 2 Variantes de Paleta.',
  robots: { index: false, follow: false },
};

export default function DemoSistemaLayout({ children }) {
  return (
    <div className={`${scienceGothic.variable} ${federant.variable} ${jetbrainsMono.variable}`}>
      {children}
    </div>
  );
}
