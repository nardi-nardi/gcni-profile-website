import type { News } from '../types';
import { SITE_NAME, SITE_URL } from './site';

const ID_LEMBAGA = `${SITE_URL}/#lembaga`;
const penuh = (alamat: string) => new URL(alamat, SITE_URL).href;

/** Data lembaga untuk mesin pencari (schema.org). */
export const organization = {
  '@context': 'https://schema.org',
  '@type': ['EducationalOrganization', 'School'],
  '@id': ID_LEMBAGA,
  name: 'GCNI - Islamic Entrepreneurship Boarding School',
  alternateName: 'IEBS GCNI',
  url: SITE_URL,
  logo: `${SITE_URL}/gcni-logo.png`,
  image: `${SITE_URL}/og.jpg`,
  email: 'iebs.gcni@gmail.com',
  telephone: '+62-831-9325-7112',
  geo: { '@type': 'GeoCoordinates', latitude: -6.5056, longitude: 107.4929 },
  hasMap: 'https://www.google.com/maps/place/7FVV%2BQ5+Neglasari,+Purwakarta+Regency,+West+Java/@-6.5056,107.4929,17z',
  description:
    "GCNI School Purwakarta adalah Islamic Entrepreneurship Boarding School yang menggabungkan Tahfidz Al-Qur'an, Kurikulum Nasional, Cambridge, dan nilai-nilai Islam.",
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+62-831-9325-7112',
    contactType: 'customer service',
    availableLanguage: ['Indonesian', 'Arabic', 'English']
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Kampung Tegalsapi, Neglasari',
    addressLocality: 'Darangdan',
    addressRegion: 'Purwakarta, Jawa Barat',
    postalCode: '41163',
    addressCountry: 'ID'
  },
  sameAs: [
    'https://www.instagram.com/pm.gcni_iebs',
    'https://www.youtube.com/@gcnitv9792',
    'https://www.tiktok.com/@ponpes.gcni.iebs'
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Program Pendidikan GCNI',
    itemListElement: [
      ['Program Tahfidz Terpadu', "Program hafalan Al-Qur'an 30 Juz dengan metode mutqin."],
      ['Blended Curriculum', 'Kurikulum terpadu Nasional - Cambridge - Islamic Education.'],
      ['Entrepreneurship for Students', 'Program entrepreneurship Islam untuk melatih kemandirian dan kreativitas.'],
      ['Diniyyah Kurikulum Timur Tengah', 'Pembelajaran diniyyah berbasis kitab klasik.']
    ].map(([name, description]) => ({ '@type': 'Course', name, description }))
  }
};

export const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: 'id-ID',
  publisher: { '@id': ID_LEMBAGA }
};

/** Jejak halaman: Beranda, lalu tiap [nama, alamat]. */
export const remahLd = (jalur: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Beranda', '/'], ...jalur].map(([name, alamat], i) => ({ '@type': 'ListItem', position: i + 1, name, item: penuh(alamat) }))
});

export const beritaLd = (berita: News) => ({
  '@context': 'https://schema.org',
  '@type': 'NewsArticle',
  headline: berita.title,
  description: berita.excerpt,
  ...(berita.image && { image: [penuh(berita.image)] }),
  datePublished: berita.date,
  articleSection: berita.category,
  inLanguage: 'id-ID',
  mainEntityOfPage: `${SITE_URL}/artikel/${berita.id}`,
  author: { '@type': 'Organization', name: berita.author || SITE_NAME },
  publisher: { '@id': ID_LEMBAGA, '@type': 'Organization', name: SITE_NAME, logo: { '@type': 'ImageObject', url: `${SITE_URL}/gcni-logo.png` } }
});
