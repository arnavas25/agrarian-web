import type { Metadata, Viewport } from 'next';
import { Bebas_Neue, Playfair_Display, Inter, Roboto } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  weight: ['400', '600', '700', '900'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const roboto = Roboto({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-roboto',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: 'Agrarian | Zero Residue Farming & Sustainable Agriculture',
  description:
    'An integrated agriculture solutions provider committed to Zero Residue Farming — promoting biological and scientific inputs for a safer, healthier world.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${playfairDisplay.variable} ${inter.variable} ${roboto.variable}`}
    >
      <body className="antialiased min-h-screen bg-[#f7f5f0] text-[#1b1e22] font-sans">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
