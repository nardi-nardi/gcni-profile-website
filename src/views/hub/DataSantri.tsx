'use client';

import { useState } from 'react';
import Link from 'next/link';
import { inputClass } from '../../components/admin/ui';
import { useHub } from '../../hub/HubContext';
import { Baris, Daftar, Foto, Kosong, Layar, tombolClass } from '../../hub/bagian';
import { Ikon } from '../../hub/gambar/Ikon';
import { izinMenunggu, tulisKelas } from '../../hub/types';

const DataSantri = () => {
  const { santri, izin, peran } = useHub();
  const [cari, setCari] = useState('');
  const kunci = cari.trim().toLowerCase();
  const hasil = santri.filter((item) => `${item.nama} ${item.halaqah} ${tulisKelas(item.kelas)}`.toLowerCase().includes(kunci));
  const menunggu = (izin ?? []).filter((item) => izinMenunggu(item, peran)).length;

  return (
    <Layar judul="Santri" utama={<Link href="/hub/santri/baru" className={tombolClass()}>Tambah santri</Link>}>
      {menunggu > 0 && <Daftar><Baris href="/hub/izin" ikon="surat" judul={`${menunggu} izin perlu dijawab`} /></Daftar>}
      {santri.length > 0 && <Daftar><Baris href="/hub/nilai/baru" ikon="nilai" judul="Isi nilai" /></Daftar>}
      {santri.length > 0 && (
        <div className="relative lg:max-w-md">
          <Ikon nama="cari" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-gray-500" />
          <input type="search" aria-label="Cari santri" placeholder="Cari nama atau kelas" value={cari} onChange={(e) => setCari(e.target.value)} className={`${inputClass} min-h-13 pl-11!`} />
        </div>
      )}
      {hasil.length === 0 ? <Kosong>{santri.length === 0 ? 'Belum ada santri' : 'Tidak ada yang cocok'}</Kosong> : (
        <Daftar kotak judul={`${hasil.length} santri`}>
          {hasil.map((item) => {
            const kurang = [item.ustadz.length === 0 && 'tanpa ustadz', item.wali.length === 0 && 'tanpa orang tua'].filter(Boolean);
            return (
              <Baris
                key={item.id}
                href={`/hub/santri/${item.id}`}
                depan={<Foto nama={item.nama} foto={item.foto} />}
                judul={item.nama}
                ket={[tulisKelas(item.kelas), item.halaqah, ...kurang].join(', ')}
              />
            );
          })}
        </Daftar>
      )}
    </Layar>
  );
};

export default DataSantri;
