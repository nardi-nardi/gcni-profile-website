'use client';

import { useCallback, useMemo, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { Empty, LoadError } from '../../components/admin/ui';
import { useHub } from '../../hub/HubContext';
import { Baris, Daftar, Foto, Kolom, Layar, Memuat, Tombol } from '../../hub/bagian';
import { CincinMaju, Panel } from '../../hub/gambar/Grafik';
import { Ikon } from '../../hub/gambar/Ikon';
import { useAksi, useIngat, usePantau } from '../../hub/hooks';
import { hariIni, izinMenunggu, labelAbsensi, namaPendek, tulisLengkap, type Absensi, type Santri } from '../../hub/types';

const MAKS_LINGKARAN = 12;
/** Jarak foto dari tengah lingkaran, dalam persen lebar. */
const JARI = 40;
const cincin = { hadir: 'ring-sukses', izin: 'ring-info', sakit: 'ring-tunggu', alpa: 'ring-bahaya' };
const tanda = { hadir: 'bg-sukses text-sukses-teks', izin: 'bg-info text-info-teks', sakit: 'bg-tunggu text-tunggu-teks', alpa: 'bg-bahaya text-white' };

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

const Isi = ({ judul, atas, anggota }: { judul: string; atas: ReactNode; anggota: Santri[] }) => {
  const { store } = useHub();
  const { sibuk, jalankan } = useAksi();
  const [tanggal] = useState(hariIni);
  const { data, gagal, ulang } = useHarian(anggota, tanggal);
  if (gagal || !data) return <Layar judul={judul}>{atas}{gagal ? <LoadError onRetry={ulang} /> : <Memuat />}</Layar>;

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
        className="relative block rounded-xl focus:outline-hidden focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-emerald-900 active:scale-95"
      >
        <span className="relative block rounded-full bg-emerald-900">
          <Foto nama={item.nama} foto={item.foto} besar="penuh" className={`ring-3 ${hadir ? cincin[hadir] : 'opacity-60 ring-white/40'}`} />
          {hadir && <span key={hadir} className={`hub-lenting absolute -right-0.5 -top-0.5 flex size-5.5 items-center justify-center rounded-full ${tanda[hadir]}`}><Ikon nama={hadir === 'hadir' ? 'centang' : hadir === 'alpa' ? 'silang' : hadir} className="size-3.5" /></span>}
          {setor && <span className="absolute -bottom-0.5 -right-0.5 flex size-5.5 items-center justify-center rounded-full bg-white text-emerald-800"><Ikon nama="baru" className="size-3.5" /></span>}
        </span>
        <span className={`truncate text-center text-[13px] font-semibold leading-tight lg:text-base ${melingkar ? 'absolute -inset-x-4 top-full pt-1.5' : 'block pt-1.5'}`}>{namaPendek(item.nama)}</span>
      </Link>
    );
  };

  const lingkaran = (
    <Panel className="px-2 py-6">
      <p className="text-center text-subjudul">{tulisLengkap(tanggal)}</p>
      {melingkar ? (
        <ul className="hub-urut relative mx-auto mb-4 aspect-square w-full max-w-xl">
          {/* Jari-jarinya sama dengan letak foto, jadi garisnya selalu lewat tengah foto */}
          <li aria-hidden="true" className="absolute inset-0">
            <svg viewBox="0 0 100 100" className="hub-putar size-full"><circle cx="50" cy="50" r={JARI} pathLength={144} fill="none" stroke="rgb(255 255 255 / 0.35)" strokeWidth="0.4" strokeDasharray="1 1" /></svg>
          </li>
          <li className="absolute inset-[33%]">{tengah}</li>
          {anggota.map((item, i) => {
            const sudut = (2 * Math.PI * i) / anggota.length;
            return (
              <li key={item.id} className="absolute w-[16%] -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + JARI * Math.sin(sudut)}%`, top: `${50 - JARI * Math.cos(sudut)}%` }}>{orang(item)}</li>
            );
          })}
        </ul>
      ) : (
        <>
          <div className="mx-auto my-6 w-32">{tengah}</div>
          <ul className="hub-urut grid grid-cols-4 gap-x-2 gap-y-4 px-2 sm:grid-cols-6">{anggota.map((item) => <li key={item.id} className="min-w-0">{orang(item)}</li>)}</ul>
        </>
      )}
    </Panel>
  );

  const angka = (label: string, nilai: number, warna: string) => (
    <div className="flex flex-col rounded-md border border-gray-200 bg-white p-4 lg:p-6">
      <dt className="text-ket text-gray-600">{label}</dt>
      <dd className="mt-1"><span className="text-angka">{nilai}</span><span className="text-subjudul text-gray-500">/{anggota.length}</span></dd>
      <dd aria-hidden="true" className="mt-3 h-2 overflow-hidden rounded-full bg-gray-200"><span className={`block h-full rounded-full transition-[width] duration-500 ${warna}`} style={{ width: `${(nilai / anggota.length) * 100}%` }} /></dd>
    </div>
  );
  const belumSetor = anggota.filter(({ id }) => !data[id].setor && (data[id].hadir ?? 'hadir') === 'hadir');

  return (
    <Layar judul={judul} utama={belum.length > 0 && <Tombol disabled={sibuk} onClick={semuaHadir}>{belum.length === anggota.length ? 'Semua hadir' : `${belum.length} sisanya hadir`}</Tombol>}>
      {atas}
      <Kolom
        utama={lingkaran}
        samping={
          <>
            <dl className="grid grid-cols-2 gap-4">
              {angka('Hadir', hitung(({ hadir }) => hadir === 'hadir'), 'bg-brand')}
              {angka('Setoran', sudahSetor, 'bg-tunggu')}
            </dl>
            {belumSetor.length > 0 ? (
              <div className="hidden lg:block">
                <Daftar judul="Belum setoran">
                  {belumSetor.map((item) => <Baris key={item.id} href={`/hub/santri/${item.id}/setoran`} depan={<Foto nama={item.nama} foto={item.foto} />} judul={item.nama} kanan={<span className="text-ket font-semibold text-brand">Catat</span>} />)}
                </Daftar>
              </div>
            ) : <p className="flex items-center justify-center gap-2 font-semibold text-brand"><Ikon nama="hadir" />Setoran hari ini lengkap</p>}
          </>
        }
      />
    </Layar>
  );
};

const Halaqah = () => {
  const { santri, izin, peran } = useHub();
  const daftar = useMemo(() => [...new Set(santri.map((item) => item.halaqah))].sort((a, b) => a.localeCompare(b, 'id')), [santri]);
  const [pilihan, setPilihan] = useIngat('hub-halaqah');
  const halaqah = daftar.find((nama) => nama === pilihan) ?? daftar[0];
  const anggota = useMemo(() => santri.filter((item) => item.halaqah === halaqah), [santri, halaqah]);
  const menunggu = (izin ?? []).filter((item) => izinMenunggu(item, peran)).length;

  if (!halaqah) return <Layar judul="Santri"><Empty title="Belum ada santri">Admin belum menaruh santri di halaqahmu.</Empty></Layar>;

  const atas = (menunggu > 0 || daftar.length > 1) && (
    <div className="flex flex-col gap-4 lg:flex-row-reverse lg:items-center lg:justify-between">
      {menunggu > 0 && (
        <Link href="/hub/izin" className="flex min-h-13 items-center gap-3 rounded-sm bg-tunggu-lembut px-4 font-semibold text-tunggu-teks">
          <Ikon nama="surat" /><span className="flex-1">{menunggu} izin perlu dijawab</span><Ikon nama="lanjut" className="size-5" />
        </Link>
      )}
      {daftar.length > 1 && (
        <div role="group" aria-label="Pilih halaqah" className="flex gap-2 overflow-x-auto lg:w-md">
          {daftar.map((nama) => (
            <button key={nama} type="button" aria-pressed={nama === halaqah} onClick={() => setPilihan(nama)} className={`min-h-12 flex-1 whitespace-nowrap rounded-sm border px-4 font-semibold ${nama === halaqah ? 'border-brand bg-brand text-white' : 'border-gray-300 bg-white text-gray-700'}`}>{nama}</button>
          ))}
        </div>
      )}
    </div>
  );

  return <Isi key={halaqah} judul={daftar.length > 1 ? 'Santri' : halaqah} atas={atas} anggota={anggota} />;
};

export default Halaqah;
