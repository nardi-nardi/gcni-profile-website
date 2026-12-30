'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LoadError } from '../../components/admin/ui';
import { useAdminUI } from '../../components/admin/useAdminUI';
import { useHub } from '../../hub/HubContext';
import LangkahIzin from '../../hub/LangkahIzin';
import { Baris, Daftar, FotoSantri, Kolom, Layar, Memuat, PilihAtauTulis, Tahap, TandaIzin, TidakAda, Tombol, tombolClass } from '../../hub/bagian';
import { Panel } from '../../hub/gambar/Grafik';
import { Ikon, type NamaIkon } from '../../hub/gambar/Ikon';
import { useAksi } from '../../hub/hooks';
import { labelJenisIzin, tulisKelas, tulisLengkap, type Izin, type Peran } from '../../hub/types';

const ALASAN_TOLAK = ['Ada ujian', 'Data kurang', 'Hubungi pondok'];

const bisaMenjawab = ({ tahap }: Izin, peran: Peran) =>
  (tahap === 'ustadz' && (peran === 'ustadz' || peran === 'admin')) || (tahap === 'security' && (peran === 'security' || peran === 'admin'));

/** Izin yang sedang dibuka. Tetap tampil setelah dijawab, karena security tidak lagi menerima izin yang sudah selesai. */
const useIzin = (id: string) => {
  const { store, peran, izin, izinGagal, muatUlang } = useHub();
  const { sibuk, jalankan } = useAksi();
  const router = useRouter();
  const [terakhir, setTerakhir] = useState<Izin | null>(null);
  const induk = peran === 'security' ? '/hub' : '/hub/izin';
  const ini = terakhir ?? izin?.find((item) => item.id === id);

  const majukan = async (pesan: string, ...isi: Parameters<typeof store.majukanIzin> extends [Izin, ...infer Sisa] ? Sisa : never) => {
    if (!ini) return;
    setTerakhir(ini);
    if (await jalankan(pesan, () => store.majukanIzin(ini, ...isi))) router.replace(induk);
    else setTerakhir(null);
  };

  const lain = izinGagal ? <Layar judul="Izin" kembali={induk}><LoadError onRetry={muatUlang} /></Layar>
    : !izin ? <Layar judul="Izin" kembali={induk}><Memuat /></Layar>
    : <TidakAda judul="Izin tidak ditemukan" />;

  return { ini, induk, peran, sibuk: sibuk || Boolean(terakhir), majukan, lain };
};

/** Foto santri bergerak dari pondok ke tujuan, lalu kembali. */
const Perjalanan = ({ izin }: { izin: Izin }) => {
  const maju = { ustadz: 0, security: 0.22, keluar: 1, kembali: 0, ditolak: 0, batal: 0 }[izin.tahap];
  // Titik di lengkungan garis putus-putus
  const [x, y] = [16 + 68 * maju, 62 - 4 * 34 * maju * (1 - maju)];
  return (
    <Panel className="px-4 pb-6 pt-4 text-center lg:py-8">
      <div className="relative mx-auto aspect-[100/57] max-w-sm" aria-hidden="true">
        <svg viewBox="0 18 100 57" className="absolute inset-0 size-full" fill="none">
          <path d="M16 62Q50 -6 84 62" stroke="rgb(255 255 255 / 0.5)" strokeWidth="1" strokeDasharray="2.5 2.5" />
          {maju > 0 && <path d="M16 62Q50 -6 84 62" stroke="#facc15" strokeWidth="1.4" pathLength="100" strokeDasharray={`${maju * 100} 100`} />}
        </svg>
        {([['pondok', 16], [izin.jenis === 'pulang' ? 'beranda' : 'keluar', 84]] as [NamaIkon, number][]).map(([ikon, kiri]) => (
          <span key={ikon} className="absolute top-[77.2%] flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-emerald-900 ring-2 ring-white/40" style={{ left: `${kiri}%` }}><Ikon nama={ikon} className="size-7" /></span>
        ))}
        <span className="hub-jalan absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${((y - 18) / 57) * 100}%` }}>
          <FotoSantri id={izin.santriId} nama={izin.nama} besar="besar" className="ring-4 ring-yellow-400" />
        </span>
      </div>
      <h2 className="mt-6 wrap-break-word text-judul">{izin.nama}</h2>
      <p className="mb-3 text-emerald-100">{tulisKelas(izin.kelas)}</p>
      <TandaIzin izin={izin} />
    </Panel>
  );
};

export const TolakIzin = ({ id }: { id: string }) => {
  const { ini, induk, peran, sibuk, majukan, lain } = useIzin(id);
  const [alasan, setAlasan] = useState<string | null>(null);
  if (!ini) return lain;
  if (!bisaMenjawab(ini, peran)) return <TidakAda judul="Izin ini sudah dijawab" />;
  const kirim = (teks: string) => majukan('Izin ditolak.', 'ditolak', teks);

  return (
    <Layar judul="Tolak izin" kembali={induk} bawah={alasan && <Tombol gaya="bahaya" disabled={sibuk} onClick={() => kirim(alasan)}>Tolak: {alasan}</Tombol>}>
      <Tahap langkah={1} jumlah={1} tanya="Kenapa ditolak?">
        <PilihAtauTulis items={ALASAN_TOLAK} nilai={alasan} label="Tulis alasan" maks={200} tombol="Pakai alasan ini" sibuk={sibuk} onPilih={setAlasan} />
      </Tahap>
    </Layar>
  );
};

const DetailIzin = ({ id }: { id: string }) => {
  const { ini, induk, peran, sibuk, majukan, lain } = useIzin(id);
  const { confirm } = useAdminUI();
  if (!ini) return lain;
  const { tahap } = ini;

  const batalkan = async () => {
    if (await confirm({ title: 'Batalkan izin ini?', action: 'Ya, batalkan', danger: true })) await majukan('Izin dibatalkan.', 'batal');
  };

  const setuju = tahap === 'ustadz' ? <Tombol disabled={sibuk} onClick={() => majukan('Izin disetujui.', 'security')}>Setuju</Tombol>
    : <Tombol disabled={sibuk} onClick={() => majukan(`${ini.nama} keluar.`, 'keluar')}>Boleh keluar</Tombol>;

  const bawah = bisaMenjawab(ini, peran) ? <><Link href={`/hub/izin/${ini.id}/tolak`} className={tombolClass('biasa')}>Tolak</Link>{setuju}</>
    : tahap === 'keluar' && (peran === 'security' || peran === 'admin') ? <Tombol disabled={sibuk} onClick={() => majukan(`${ini.nama} sudah kembali.`, 'kembali')}>Sudah kembali</Tombol>
    : tahap === 'ustadz' && peran === 'wali' ? <Tombol gaya="biasa" disabled={sibuk} onClick={batalkan}>Batalkan izin</Tombol>
    : undefined;

  return (
    <Layar judul={`Izin ${labelJenisIzin[ini.jenis].toLowerCase()}`} kembali={induk} utama={bawah}>
      <Kolom
        utama={<><Perjalanan izin={ini} />{ini.alasanTolak && <p className="rounded-md bg-red-100 px-4 py-3 font-semibold text-red-900">{ini.alasanTolak}</p>}</>}
        samping={<Daftar>
        {ini.penjemput && <Baris ikon="jemput" judul={ini.penjemput} ket="Penjemput" />}
        <Baris ikon="kalender" judul={tulisLengkap(ini.tanggal)} ket="Berangkat" />
        <Baris ikon="pondok" judul={tulisLengkap(ini.kembali)} ket="Kembali" />
        <Baris ikon="surat" judul={ini.alasan} ket="Alasan" />
        </Daftar>}
        lanjutan={tahap !== 'batal' && <LangkahIzin izin={ini} />}
      />
    </Layar>
  );
};

export default DetailIzin;
