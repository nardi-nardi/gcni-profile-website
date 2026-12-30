import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/data/site';
import { getNews } from '@/services/serverData';

const paths = ['', '/tentang', '/program', '/usaha', '/berita', '/gallery', '/faq', '/kontak', '/donasi', '/pendaftaran', '/pendaftaran/formulir'];

const sitemap = async (): Promise<MetadataRoute.Sitemap> => [
  ...paths.map((path) => ({ url: SITE_URL + path })),
  ...((await getNews()) ?? []).map(({ id, date, image }) => ({
    url: `${SITE_URL}/artikel/${id}`,
    ...(/^\d{4}-\d{2}-\d{2}$/.test(date) && { lastModified: date }),
    ...(image && { images: [new URL(image, SITE_URL).href.replace(/&/g, '&amp;')] })
  }))
];

export default sitemap;
