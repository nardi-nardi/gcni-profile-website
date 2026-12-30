'use client';

import { LoadError } from '../../components/admin/ui';
import { useHub } from '../../hub/HubContext';
import { Baris, Daftar, FotoSantri, Kosong, Layar, Memuat, TandaIzin } from '../../hub/bagian';
import { Panel } from '../../hub/gambar/Grafik';
import { izinTerlambat, tulisKelas, type Izin } from '../../hub/types';

const Orang = ({ izin }: { izin: Izin }) => (
  <Baris
    href={`/hub/izin/${izin.id}`}
    depan={<FotoSantri id={izin.santriId} nama={izin.nama} />}
    judul={izin.nama}
    ket={[tulisKelas(izin.kelas), izin.penjemput && `dijemput ${izin.penjemput}`].filter(Boolean).join(', ')}
    kanan={izinTerlambat(izin) && <TandaIzin izin={izin} />}
  />
);

const Gerbang = () => {
  const { izin, izinGagal, muatUlang } = useHub();
  if (izinGagal) return <Layar judul="Gerbang"><LoadError onRetry={muatUlang} /></Layar>;
  if (!izin) return <Layar judul="Gerbang"><Memuat /></Layar>;

  const keluar = izin.filter((item) => item.tahap === 'security');
  // Yang terlambat di atas
  const luar = izin.filter((item) => item.tahap === 'keluar').sort((a, b) => a.kembali.localeCompare(b.kembali));

  return (
    <Layar judul="Gerbang">
      <Panel className="px-4 pt-6">
        <dl className="mx-auto grid max-w-sm lg:max-w-2xl grid-cols-[1fr_auto_1fr] items-end text-center">
          <div className="flex flex-col pb-6"><dt className="order-last text-subjudul font-normal! text-emerald-100">Mau keluar</dt><dd className="text-angka">{keluar.length}</dd></div>
          <svg viewBox="0 0 90 110" aria-hidden="true" className="h-32 lg:h-44" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M4 110V52Q6 26 45 4 84 26 86 52V110" fill="rgb(255 255 255 / 0.12)" />
            <path d="M18 110V56Q20 36 45 20 70 36 72 56V110" stroke="#facc15" />
          </svg>
          <div className="flex flex-col pb-6"><dt className="order-last text-subjudul font-normal! text-emerald-100">Di luar</dt><dd className="text-angka">{luar.length}</dd></div>
        </dl>
      </Panel>
      <div className="grid gap-6 lg:grid-cols-2 lg:items-start lg:gap-8">
        <Daftar judul="Mau keluar">{keluar.length > 0 ? keluar.map((item) => <Orang key={item.id} izin={item} />) : <li><Kosong>Tidak ada</Kosong></li>}</Daftar>
        <Daftar judul="Sedang di luar">{luar.length > 0 ? luar.map((item) => <Orang key={item.id} izin={item} />) : <li><Kosong>Tidak ada</Kosong></li>}</Daftar>
      </div>
    </Layar>
  );
};

export default Gerbang;
