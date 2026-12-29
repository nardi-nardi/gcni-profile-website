import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/data/site';
import { getNews } from '@/services/serverData';

const paths = ['', '/tentang', '/program', '/berita', '/gallery', '/faq', '/kontak', '/donasi', '/pendaftaran', '/pendaftaran/formulir'];

const sitemap = async (): Promise<MetadataRoute.Sitemap> => [
  ...paths.map((path) => ({ url: SITE_URL + path })),
  ...((await getNews()) ?? []).map(({ id }) => ({ url: `${SITE_URL}/artikel/${id}` }))
];

export default sitemap;
