import type { Metadata } from 'next';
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

export const metadata: Metadata = {
  title: 'Bebe Birthday Experience',
  description: 'A personal birthday experience for Bebe.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${instrumentSerif.variable} ${manrope.variable} ${dmMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
