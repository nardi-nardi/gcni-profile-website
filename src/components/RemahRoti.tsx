'use client';

import { usePathname } from 'next/navigation';
import { remahLd } from '../data/organization';
import JsonLd from './JsonLd';

const nama: Record<string, string> = {
  '/tentang': 'Tentang', '/program': 'Program', '/usaha': 'Usaha', '/berita': 'Berita', '/gallery': 'Galeri',
  '/faq': 'Tanya Jawab', '/kontak': 'Kontak', '/donasi': 'Donasi', '/pendaftaran': 'Pendaftaran', '/pendaftaran/formulir': 'Formulir Pendaftaran'
};

/** Jejak halaman untuk hasil pencarian. Artikel punya jejaknya sendiri. */
const RemahRoti = () => {
  const alamat = usePathname();
  if (!nama[alamat]) return null;
  const bagian = alamat.split('/').slice(1).map((_, i, semua) => `/${semua.slice(0, i + 1).join('/')}`);
  return <JsonLd data={remahLd(bagian.map((item) => [nama[item], item]))} />;
};

export default RemahRoti;
