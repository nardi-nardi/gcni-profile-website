import Link from 'next/link';
import LayarPesan, { tombolPesan, tombolPesanLain } from '@/components/LayarPesan';

const NotFound = () => (
  <LayarPesan jenis="hilang" judul="Halaman tidak ditemukan" teks="Alamatnya mungkin salah atau halamannya sudah dipindah.">
    <Link href="/" className={tombolPesan}>Kembali ke Beranda</Link>
    <Link href="/kontak" className={tombolPesanLain}>Hubungi Kami</Link>
  </LayarPesan>
);

export default NotFound;
