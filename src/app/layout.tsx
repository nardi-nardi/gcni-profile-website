import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Poppins } from 'next/font/google';
import { SITE_URL, pageMetadata } from '@/data/site';
import '../index.css';

const poppins = Poppins({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'], variable: '--font-poppins' });

export const metadata: Metadata = {
  ...pageMetadata(
    '/',
    'Pondok Pesantren GCNI Purwakarta | Tahfidz & Entrepreneur Boarding School',
    'Pondok pesantren di Purwakarta, Jawa Barat: Tahfidz Al-Qur’an 30 Juz, kurikulum Nasional dan Cambridge, serta kewirausahaan Islam. Pendaftaran santri baru online.'
  ),
  // Halaman yang tidak menyebut alamatnya sendiri jangan mewarisi alamat beranda
  alternates: null,
  metadataBase: new URL(SITE_URL),
  keywords: 'pondok pesantren purwakarta, pesantren tahfidz purwakarta, islamic entrepreneurship boarding school, pesantren modern, tahfidz quran, kewirausahaan islam',
  authors: [{ name: 'GCNI' }],
  // Izinkan Google menampilkan gambar besar dan cuplikan penuh
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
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
    <body>{children}</body>
  </html>
);

export default RootLayout;
