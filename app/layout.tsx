import type { Metadata, Viewport } from 'next';
import { Instrument_Serif, Manrope, DM_Mono } from 'next/font/google';
import './globals.css';

const instrumentSerif = Instrument_Serif({ 
  weight: '400',
  subsets: ['latin'],
  variable: '--font-instrument',
  display: 'swap',
});

const manrope = Manrope({ 
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

const dmMono = DM_Mono({ 
  weight: ['400', '500'],
  subsets: ['latin'],
  variable: '--font-dm',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://bebe-birthday.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Bebe Birthday Experience',
  description: 'A personal birthday experience for Bebe — a curated collection of memories, moments, and love.',
  openGraph: {
    title: 'Bebe Birthday Experience',
    description: 'A personal birthday experience for Bebe — a curated collection of memories, moments, and love.',
    siteName: 'Bebe Birthday',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/favicon.svg',
        width: 100,
        height: 100,
        alt: 'Bebe Birthday Experience',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bebe Birthday Experience',
    description: 'A personal birthday experience for Bebe — a curated collection of memories, moments, and love.',
    images: ['/favicon.svg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#F7F3EC',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" sizes="any" />
      </head>
      <body className={`${instrumentSerif.variable} ${manrope.variable} ${dmMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
