import { pageMetadata } from '@/data/site';
import { getSettings } from '@/services/serverData';
import Pendaftaran from '@/views/Pendaftaran';

export const metadata = pageMetadata(
  '/pendaftaran',
  'Pendaftaran Santri GCNI School',
  'Syarat, berkas, tahapan, dan biaya pendaftaran santri baru GCNI School Purwakarta.'
);

const Page = async () => <Pendaftaran settings={await getSettings()} />;

export default Page;
