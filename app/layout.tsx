import type { Metadata, Viewport } from 'next';
import CartDrawer from '@/components/CartDrawer';
import { CartProvider } from '@/components/CartContext';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import './globals.css';

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const metadata: Metadata = {
  title: 'Amma Avakaya Amrutham | Homemade Andhra Pickles, Order on WhatsApp',
  description:
    'Authentic homemade Telugu pickles: Aavakaya, Gongura, Chicken, Mutton, Prawns and more. No preservatives, 100% natural. ½ kg and 1 kg. Order on WhatsApp.',
  icons: { icon: `${base}/img/logo.jpg` },
  openGraph: {
    title: 'Amma Avakaya Amrutham',
    description: 'అమ్మ! ఆవకాయ.. అమృతం! Homemade Andhra pickles. Order on WhatsApp.',
    images: [`${base}/img/hero-banner.jpg`],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#881E16',
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" translate="no" className="notranslate">
      <head>
        <meta name="google" content="notranslate" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+Telugu:wght@400;500;600&family=Playfair+Display:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
