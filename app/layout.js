import { Inter, Instrument_Serif } from 'next/font/google';
import { BagProvider } from '@/components/BagProvider';
import { socialMetadata } from '@/lib/social';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-serif' });

export const metadata = {
  title: 'EX',
  ...socialMetadata(),
  description: 'Ropa EX de primera y segunda mano, hecha en el país donde la llevas.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${inter.variable} ${serif.variable}`}>
      <body>
        <BagProvider>{children}</BagProvider>
      </body>
    </html>
  );
}
