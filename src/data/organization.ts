import { SITE_URL } from './site';

/** Data lembaga untuk mesin pencari (schema.org). */
export const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'GCNI - Islamic Entrepreneurship Boarding School',
  alternateName: 'IEBS GCNI',
  url: SITE_URL,
  logo: `${SITE_URL}/gcni-logo.png`,
  image: `${SITE_URL}/gcni-logo.png`,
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
