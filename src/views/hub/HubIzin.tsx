'use client';

import { useState } from 'react';
import Link from 'next/link';
import { LoadError } from '../../components/admin/ui';
import { useHub } from '../../hub/HubContext';
import { Baris, Daftar, FotoSantri, Kolom, Kosong, Layar, Memuat, TandaIzin, Tombol, tombolClass } from '../../hub/bagian';
import { izinAktif, izinMenunggu, labelJenisIzin, tulisTanggal, type Izin } from '../../hub/types';

const SEKALI_TAMPIL = 10;

const tulisRentang = ({ tanggal, kembali }: Izin) => (tanggal === kembali ? tulisTanggal(tanggal) : `${tulisTanggal(tanggal)} – ${tulisTanggal(kembali)}`);

export const BarisIzin = ({ izin }: { izin: Izin }) => (
  <Baris
    href={`/hub/izin/${izin.id}`}
    depan={<FotoSantri id={izin.santriId} nama={izin.nama} />}
    judul={izin.nama}
    ket={`${labelJenisIzin[izin.jenis]}, ${tulisRentang(izin)}`}
    kanan={<TandaIzin izin={izin} />}
  />
);

const HubIzin = () => {
  const { santri, peran, izin, izinGagal, muatUlang } = useHub();
  const [tampil, setTampil] = useState(SEKALI_TAMPIL);

  if (izinGagal) return <Layar judul="Izin"><LoadError onRetry={muatUlang} /></Layar>;
  if (!izin) return <Layar judul="Izin"><Memuat /></Layar>;

  // Satu santri hanya boleh punya satu izin yang berjalan
  const bisaAjukan = peran === 'wali' && santri.some((item) => !izin.some((i) => i.santriId === item.id && izinAktif(i)));
  const menunggu = izin.filter((item) => izinMenunggu(item, peran));
  const berjalan = izin.filter((item) => izinAktif(item) && !menunggu.includes(item));
  const selesai = izin.filter((item) => !izinAktif(item));

  return (
    <Layar judul="Izin" utama={bisaAjukan && <Link href="/hub/izin/baru" className={tombolClass()}>Ajukan izin</Link>}>
      {izin.length === 0 ? <Kosong>Belum ada izin</Kosong> : (
        <Kolom
          utama={
            <>
              {menunggu.length > 0 && <Daftar judul="Perlu dijawab">{menunggu.map((item) => <BarisIzin key={item.id} izin={item} />)}</Daftar>}
              {berjalan.length > 0 && <Daftar judul="Sedang berjalan">{berjalan.map((item) => <BarisIzin key={item.id} izin={item} />)}</Daftar>}
              {menunggu.length + berjalan.length === 0 && <Kosong>Tidak ada izin yang berjalan</Kosong>}
            </>
          }
          samping={
            <>
              {selesai.length > 0 && <Daftar judul="Riwayat">{selesai.slice(0, tampil).map((item) => <BarisIzin key={item.id} izin={item} />)}</Daftar>}
              {selesai.length > tampil && <Tombol gaya="biasa" onClick={() => setTampil(tampil + SEKALI_TAMPIL)}>Lihat lagi</Tombol>}
            </>
          }
        />
      )}
    </Layar>
  );
};

export default HubIzin;
