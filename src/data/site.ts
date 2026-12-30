import type { Metadata } from 'next';

// Ganti nilai ini kalau situs sudah memakai domain sendiri
export const SITE_URL = 'https://gcni.online';

export const SITE_NAME = 'GCNI School';

/** Judul, deskripsi, dan pratinjau saat link halaman dibagikan. */
export const pageMetadata = (path: string, title: string, description: string, image = '/og.jpg'): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: 'website', siteName: SITE_NAME, locale: 'id_ID', url: path, title, description, images: [{ url: image, alt: title }] },
  twitter: { card: 'summary_large_image', title, description, images: [image] }
});
