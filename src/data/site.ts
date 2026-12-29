import type { Metadata } from 'next';

// Ganti nilai ini kalau situs sudah memakai domain sendiri
export const SITE_URL = 'https://gcni-profile-website.vercel.app';

export const SITE_NAME = 'GCNI School';

/** Judul, deskripsi, dan pratinjau saat link halaman dibagikan. */
export const pageMetadata = (path: string, title: string, description: string, image = '/gcni-logo.png'): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: 'website', siteName: SITE_NAME, locale: 'id_ID', url: path, title, description, images: [image] },
  twitter: { card: 'summary', title, description, images: [image] }
});
