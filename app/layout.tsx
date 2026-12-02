import type { Metadata, Viewport } from 'next';
import './globals.css';

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const metadata: Metadata = {
  title: 'Amurutha Pickles | Homemade Telugu Pickles',
  description:
    'Amurutha Pickles: authentic homemade Telugu veg and non-veg pickles. No preservatives, 100% natural. Order on WhatsApp.',
  icons: { icon: `${base}/img/logo.jpg` },
  openGraph: {
    title: 'Amurutha Pickles',
    description: 'అమ్మ! ఆవకాయ.. అమృతం! Homemade Telugu pickles. Order on WhatsApp.',
    images: [`${base}/img/hero-pot.jpg`],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#064510',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Manrope:wght@400;500;600;700;800&family=Ramabhadra&family=Mandali&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
