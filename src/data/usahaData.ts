import { getWhatsAppLink } from './contactData';

export interface Usaha {
  id: string;
  nama: string;
  tempat: string;
  text: string;
  foto: string;
  alt: string;
  tombol: { label: string; href: string };
}

const tanya = (hal: string) => getWhatsAppLink(`Assalamu'alaikum, saya ingin ${hal}`);

// Foto usaha-kopyor.jpg asli dari GCNI. Selain itu dari Pexels: 18925470 (atas), 35735046, 11760086, 5155704.
// Ganti dengan foto asli kalau sudah ada.
export const daftarUsaha: Usaha[] = [
  {
    id: 'villa',
    nama: 'Villa Syariah Omira',
    tempat: 'Gunung Geulis, Bogor',
    text: 'Vila kayu dengan kolam renang dan pemandangan gunung, untuk liburan keluarga.',
    foto: '/foto/usaha-villa.jpg',
    alt: 'Perbukitan hijau',
    tombol: { label: 'Lihat vila di Instagram', href: 'https://www.instagram.com/villasyariahomira/' }
  },
  {
    id: 'buah-naga',
    nama: 'Kebun Buah Naga',
    tempat: 'Darangdan, Purwakarta',
    text: 'Ditanam di lingkungan pondok, sekaligus tempat santri belajar berkebun.',
    foto: '/foto/usaha-naga.jpg',
    alt: 'Buah naga merah di pohonnya',
    tombol: { label: 'Tanya buah naga', href: tanya('bertanya tentang buah naga dari kebun GCNI') }
  },
  {
    id: 'kurma',
    nama: 'Kebun Kurma',
    tempat: 'Darangdan, Purwakarta',
    text: 'Pohon kurma yang ditanam dan dirawat bersama santri.',
    foto: '/foto/usaha-kurma.jpg',
    alt: 'Setandan kurma kuning di pohonnya',
    tombol: { label: 'Tanya kurma', href: tanya('bertanya tentang kebun kurma GCNI') }
  },
  {
    id: 'kelapa-kopyor',
    nama: 'Kelapa Kopyor',
    tempat: 'Darangdan, Purwakarta',
    text: 'Mulai ditanam tahun 2023 bersama pakar dari Universitas Muhammadiyah Purwokerto.',
    foto: '/foto/usaha-kopyor.jpg',
    alt: 'Penanaman bibit kelapa kopyor di GCNI',
    tombol: { label: 'Tanya kelapa kopyor', href: tanya('bertanya tentang kelapa kopyor GCNI') }
  }
];

export const caraIkut = [
  { judul: 'Beli', text: 'Menginap di vila atau membeli hasil kebun.', label: 'Tanya dan pesan', href: tanya('membeli hasil kebun atau menginap di vila GCNI') },
  { judul: 'Kerja sama', text: 'Ikut mengembangkan usaha. Akad, bagi hasil, dan risikonya dibicarakan dulu dengan pengurus.', label: 'Bicara dengan pengurus', href: tanya('bertanya tentang kerja sama usaha dengan GCNI') },
  { judul: 'Bantu', text: 'Berdonasi untuk pendidikan santri.', label: 'Donasi', href: '/donasi' }
];
