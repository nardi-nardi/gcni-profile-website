import Link from 'next/link';
import { Hero, tombolUtama } from '@/components/Bagian';

const NotFound = () => (
  <>
    <Hero title="Halaman tidak ditemukan" />
    <div className="bg-white px-4 py-14 text-center">
      <p className="mb-6 text-lg text-gray-700">Alamatnya mungkin salah atau halamannya sudah dipindah.</p>
      <Link href="/" className={tombolUtama}>Kembali ke Beranda</Link>
    </div>
  </>
);

export default NotFound;
