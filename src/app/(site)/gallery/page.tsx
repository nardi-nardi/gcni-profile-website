import { pageMetadata } from '@/data/site';
import { getVideos } from '@/services/serverData';
import Gallery from '@/views/Gallery';

export const metadata = pageMetadata(
  '/gallery',
  'Gallery Video - GCNI School',
  'Dokumentasi kegiatan dan momen berharga GCNI dalam bentuk video.'
);

const Page = async () => <Gallery videos={await getVideos()} />;

export default Page;
