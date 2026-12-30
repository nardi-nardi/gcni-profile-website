import Link from 'next/link';
import { Hero, tombolUtama } from '@/components/Bagian';
import { PersimpanganSawah } from '@/components/PemandanganArt';

const NotFound = () => (
  <>
    <Hero title="Halaman tidak ditemukan">
      <PersimpanganSawah />
    </Hero>
    <div className="bg-linear-to-b from-[#e4f3ea] to-white px-4 py-14 text-center">
      <p className="mb-6 text-xl font-semibold text-gray-900">Halaman ini tidak ditemukan</p>
      <Link href="/" className={tombolUtama}>Kembali ke Beranda</Link>
    </div>
  </>
);

export default NotFound;
