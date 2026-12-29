import Link from 'next/link';
import { Hero, tombolKuning } from '@/components/Bagian';
import { PersimpanganSawah } from '@/components/PemandanganArt';

const NotFound = () => (
  <Hero
    title="Halaman tidak ditemukan"
    text="Alamatnya mungkin salah atau sudah dihapus"
    action={<Link href="/" className={`${tombolKuning} mt-6`}>Kembali ke Beranda</Link>}
  >
    <PersimpanganSawah />
  </Hero>
);

export default NotFound;
