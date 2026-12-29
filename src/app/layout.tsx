import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Poppins } from 'next/font/google';
import { SITE_URL, pageMetadata } from '@/data/site';
import '../index.css';

const poppins = Poppins({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'], variable: '--font-poppins' });

export const metadata: Metadata = {
  ...pageMetadata(
    '/',
    'GCNI School - Islamic Entrepreneur Boarding School Purwakarta',
    'Islamic Entrepreneurship Boarding School (IEBS) GCNI Purwakarta - Pondok pesantren modern dengan program Tahfidz Al-Quran 30 Juz, Tahsin, dan Kewirausahaan Islam berbasis entrepreneurship.'
  ),
  // Halaman yang tidak menyebut alamatnya sendiri jangan mewarisi alamat beranda
  alternates: null,
  metadataBase: new URL(SITE_URL),
  keywords: 'pondok pesantren purwakarta, pesantren tahfidz purwakarta, islamic entrepreneurship boarding school, pesantren modern, tahfidz quran, kewirausahaan islam',
  authors: [{ name: 'GCNI' }],
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' }
    ],
    apple: '/apple-touch-icon.png'
  },
  other: {
    'geo.region': 'ID-JB',
    'geo.placename': 'Purwakarta',
    'geo.position': '-6.5056;107.4929',
    ICBM: '-6.5056, 107.4929'
  }
};

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html lang="id" className={poppins.variable} data-scroll-behavior="smooth">
    <head>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
    </head>
    <body>{children}</body>
  </html>
);

export default RootLayout;
