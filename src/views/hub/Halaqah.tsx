'use client';

import { useCallback, useMemo, useState } from 'react';
import Link from 'next/link';
import { Empty, LoadError, Loading } from '../../components/admin/ui';
import { useHub } from '../../hub/HubContext';
import { Baris, Daftar, Foto, Layar, Tombol } from '../../hub/bagian';
import { CincinMaju, Panel } from '../../hub/gambar/Grafik';
import { Ikon } from '../../hub/gambar/Ikon';
import { useAksi, usePantau } from '../../hub/hooks';
import { hariIni, izinMenunggu, labelAbsensi, namaPendek, tulisLengkap, type Absensi, type Santri } from '../../hub/types';

const MAKS_LINGKARAN = 12;
const cincin = { hadir: 'ring-emerald-300', izin: 'ring-yellow-400', sakit: 'ring-yellow-400', alpa: 'ring-red-500' };
const tanda = { hadir: 'bg-emerald-300 text-emerald-950', izin: 'bg-yellow-400 text-gray-900', sakit: 'bg-yellow-400 text-gray-900', alpa: 'bg-red-600 text-white' };

type Harian = Record<string, { setor?: boolean; hadir?: Absensi['status'] | null }>;

const useHarian = (anggota: Santri[], tanggal: string) => {
  const { store } = useHub();
  return usePantau<Harian>(
    useCallback(
      (ok, gagal) => {
        const isi: Harian = Object.fromEntries(anggota.map(({ id }) => [id, {}]));
        const catat = (id: string, bagian: Harian[string]) => {
          isi[id] = { ...isi[id], ...bagian };
          if (Object.values(isi).every((item) => item.setor !== undefined && item.hadir !== undefined)) ok({ ...isi });
        };
        const berhenti = anggota.flatMap((santri) => [
          store.pantau('setoran', santri, 1, (setoran) => catat(santri.id, { setor: setoran[0]?.tanggal === tanggal }), gagal),
          store.pantau('absensi', santri, 3, (absensi) => catat(santri.id, { hadir: absensi.find((item) => item.tanggal === tanggal)?.status ?? null }), gagal)
        ]);
        return () => berhenti.forEach((henti) => henti());
      },
      [store, anggota, tanggal]
    )
  );
};

const Isi = ({ anggota }: { anggota: Santri[] }) => {
  const { store } = useHub();
  const { sibuk, jalankan } = useAksi();
  const [tanggal] = useState(hariIni);
  const { data, gagal, ulang } = useHarian(anggota, tanggal);
  if (gagal) return <LoadError onRetry={ulang} />;
  if (!data) return <Loading />;

  const belum = anggota.filter(({ id }) => !data[id].hadir);
  const semuaHadir = () =>
    jalankan(`${belum.length} santri hadir.`, () => Promise.all(belum.map(({ id }) => store.tambah('absensi', id, { tanggal, status: 'hadir' }))));

  const hitung = (cocok: (item: Harian[string]) => boolean | undefined) => anggota.filter(({ id }) => cocok(data[id])).length;
  const sudahSetor = hitung(({ setor }) => setor);
  const melingkar = anggota.length <= MAKS_LINGKARAN;
  const tengah = <CincinMaju bagian={sudahSetor / anggota.length}><Foto nama="Ustadz" foto={store.foto} besar="penuh" className="text-3xl!" /></CincinMaju>;

  const orang = (item: Santri) => {
    const { hadir, setor } = data[item.id];
    return (
      <Link
        href={`/hub/santri/${item.id}`}
        aria-label={`${item.nama}: ${hadir ? labelAbsensi[hadir] : 'belum absen'}, ${setor ? 'sudah setoran' : 'belum setoran'}`}
        className="flex flex-col items-center gap-1 rounded-xl p-0.5 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-white active:scale-95"
      >
        <span className="relative block w-full max-w-16 p-1">
          <Foto nama={item.nama} foto={item.foto} besar="penuh" className={`ring-3 ${hadir ? cincin[hadir] : 'opacity-60 ring-white/40'}`} />
          {hadir && <span className={`absolute -right-0.5 -top-0.5 flex size-5.5 items-center justify-center rounded-full ${tanda[hadir]}`}><Ikon nama={hadir === 'hadir' ? 'centang' : hadir === 'alpa' ? 'silang' : hadir} className="size-3.5" /></span>}
          {setor && <span className="absolute -bottom-0.5 -right-0.5 flex size-5.5 items-center justify-center rounded-full bg-white text-emerald-800"><Ikon nama="baru" className="size-3.5" /></span>}
        </span>
        <span className="w-full truncate text-center text-[13px] font-semibold leading-tight">{namaPendek(item.nama)}</span>
      </Link>
    );
  };

  return (
    <>
      <Panel className="px-2 py-4">
        <p className="text-center text-emerald-100">{tulisLengkap(tanggal)}</p>
        {melingkar ? (
          <ul className="relative mx-auto mt-3 aspect-square w-full max-w-lg">
            <li aria-hidden="true" className="hub-putar absolute inset-[13%] rounded-full border-2 border-dashed border-white/25" />
            <li className="absolute left-1/2 top-1/2 w-[34%] -translate-x-1/2 -translate-y-1/2">{tengah}</li>
            {anggota.map((item, i) => {
              const sudut = (2 * Math.PI * i) / anggota.length;
              return (
                <li key={item.id} className="absolute w-[19%] -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + 39 * Math.sin(sudut)}%`, top: `${50 - 39 * Math.cos(sudut)}%` }}>{orang(item)}</li>
              );
            })}
          </ul>
        ) : (
          <>
            <div className="mx-auto my-5 w-32">{tengah}</div>
            <ul className="grid grid-cols-4 gap-x-2 gap-y-4 px-2 sm:grid-cols-6">{anggota.map((item) => <li key={item.id} className="min-w-0">{orang(item)}</li>)}</ul>
          </>
        )}
        <dl className="mx-auto grid max-w-xs grid-cols-2 pt-3 text-center">
          <div><dt className="text-emerald-100">Hadir</dt><dd className="text-2xl font-bold">{hitung(({ hadir }) => hadir === 'hadir')}/{anggota.length}</dd></div>
          <div><dt className="text-emerald-100">Setoran</dt><dd className="text-2xl font-bold">{sudahSetor}/{anggota.length}</dd></div>
        </dl>
      </Panel>
      {belum.length > 0 && (
        <Tombol disabled={sibuk} onClick={semuaHadir}>{belum.length === anggota.length ? 'Semua hadir' : `${belum.length} sisanya hadir`}</Tombol>
      )}
    </>
  );
};

const Halaqah = () => {
  const { santri, izin, peran } = useHub();
  const daftar = useMemo(() => [...new Set(santri.map((item) => item.halaqah))].sort((a, b) => a.localeCompare(b, 'id')), [santri]);
  const [pilihan, setPilihan] = useState(daftar[0]);
  const halaqah = daftar.includes(pilihan) ? pilihan : daftar[0];
  const anggota = useMemo(() => santri.filter((item) => item.halaqah === halaqah), [santri, halaqah]);
  const menunggu = (izin ?? []).filter((item) => izinMenunggu(item, peran)).length;

  if (!halaqah) return <Layar judul="Santri"><Empty title="Belum ada santri">Admin belum menaruh santri di halaqahmu.</Empty></Layar>;

  return (
    <Layar judul={daftar.length > 1 ? 'Santri' : halaqah}>
      {menunggu > 0 && <Daftar><Baris href="/hub/izin" ikon="surat" judul={`${menunggu} izin perlu dijawab`} /></Daftar>}
      {daftar.length > 1 && (
        <div role="group" aria-label="Pilih halaqah" className="flex gap-2 overflow-x-auto">
          {daftar.map((nama) => (
            <button key={nama} type="button" aria-pressed={nama === halaqah} onClick={() => setPilihan(nama)} className={`min-h-12 flex-1 whitespace-nowrap rounded-sm border px-4 font-semibold ${nama === halaqah ? 'border-brand bg-brand text-white' : 'border-gray-300 bg-white text-gray-700'}`}>{nama}</button>
          ))}
        </div>
      )}
      <Isi key={halaqah} anggota={anggota} />
    </Layar>
  );
};

export default Halaqah;
