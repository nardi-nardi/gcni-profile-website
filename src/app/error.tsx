'use client';

import { useEffect } from 'react';
import LayarPesan, { tombolPesan, tombolPesanLain } from '@/components/LayarPesan';

const Kesalahan = ({ error }: { error: Error }) => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <LayarPesan jenis="gagal" judul="Ada yang tidak beres" teks="Halaman ini gagal ditampilkan. Coba muat ulang.">
      <button type="button" onClick={() => window.location.reload()} className={tombolPesan}>Muat ulang</button>
      {/* Tautan biasa supaya aplikasi dimuat dari awal */}
      <a href="/" className={tombolPesanLain}>Ke Beranda</a>
    </LayarPesan>
  );
};

export default Kesalahan;
