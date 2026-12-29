import { pageMetadata } from '@/data/site';
import { getNews } from '@/services/serverData';
import Berita from '@/views/Berita';

export const metadata = pageMetadata(
  '/berita',
  'Berita & Kegiatan GCNI School',
  'Update kegiatan, prestasi, event, dan informasi terbaru dari GCNI School Purwakarta.'
);

const Page = async () => <Berita news={await getNews()} />;

export default Page;
