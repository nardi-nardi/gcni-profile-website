'use client';

import { useCallback, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Button, Empty, LoadError, Loading, Page, PageHeader, buttonClass, inputClass } from '../../components/admin/ui';
import FormSetoran from '../../hub/FormSetoran';
import { useHub } from '../../hub/HubContext';
import KartuIzin from '../../hub/KartuIzin';
import { Angka, Pilihan } from '../../hub/bagian';
import { Ikon } from '../../hub/gambar/Ikon';
import { Sosok } from '../../hub/gambar/Sosok';
import { useAksi, usePantau } from '../../hub/hooks';
import { tulisBacaan } from '../../hub/quran';
import { hariIni, izinMenunggu, labelAbsensi, namaPendek, tulisLengkap, type Absensi, type Isian, type Santri, type Setoran } from '../../hub/types';

const MAKS_LINGKARAN = 12;

type Harian = Record<string, { setoran?: Setoran[]; hadir?: Absensi['status'] | null }>;
const nadaHadir = { hadir: 'bg-brand text-white', izin: 'bg-[#f2b632] text-gray-900', sakit: 'bg-[#f2b632] text-gray-900', alpa: 'bg-red-700 text-white' };

const useHarian = (anggota: Santri[], tanggal: string) => {
  const { store } = useHub();
  return usePantau<Harian>(
    useCallback(
      (ok, gagal) => {
        const isi: Harian = Object.fromEntries(anggota.map(({ id }) => [id, {}]));
        const catat = (id: string, bagian: Harian[string]) => {
          isi[id] = { ...isi[id], ...bagian };
          if (Object.values(isi).every((item) => item.setoran && item.hadir !== undefined)) ok({ ...isi });
        };
        const berhenti = anggota.flatMap((santri) => [
          store.pantau('setoran', santri, 10, (setoran) => catat(santri.id, { setoran }), gagal),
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
  const [dipilih, setDipilih] = useState<string | null>(null);
  const lembar = useRef<HTMLDivElement>(null);
  const { data, gagal, ulang } = useHarian(anggota, tanggal);

  if (gagal) return <LoadError onRetry={ulang} />;
  if (!data) return <Loading />;

  const setoranDari = (id: string) => data[id].setoran ?? [];
  const sudahSetor = (id: string) => setoranDari(id)[0]?.tanggal === tanggal;
  const belum = anggota.filter(({ id }) => !data[id].hadir);
  const jumlahHadir = anggota.filter(({ id }) => data[id].hadir === 'hadir').length;
  const santri = anggota.find(({ id }) => id === dipilih);
  const melingkar = anggota.length <= MAKS_LINGKARAN;

  const pilih = (id: string | null) => {
    setDipilih(id);
    if (id) requestAnimationFrame(() => lembar.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }));
  };

  const absen = (siapa: Santri[], status: Absensi['status']) =>
    jalankan(siapa.length === 1 ? `${namaPendek(siapa[0].nama)}: ${labelAbsensi[status]}` : `${siapa.length} santri hadir`, () =>
      Promise.all(siapa.map(({ id }) => store.tambah('absensi', id, { tanggal, status })))
    );

  const setor = async (siapa: Santri, isi: Isian<'setoran'>) => {
    if (!(await jalankan(`${namaPendek(siapa.nama)}: ${tulisBacaan(isi)}`, () => store.tambah('setoran', siapa.id, isi)))) return;
    // Lanjut ke santri berikutnya yang hadir dan belum setoran
    const mulai = anggota.indexOf(siapa);
    const urut = [...anggota.slice(mulai + 1), ...anggota.slice(0, mulai)];
    setDipilih(urut.find(({ id }) => !sudahSetor(id) && (data[id].hadir ?? 'hadir') === 'hadir')?.id ?? null);
  };

  const orang = (item: Santri) => {
    const { hadir } = data[item.id];
    const setorHariIni = sudahSetor(item.id);
    return (
      <button
        type="button"
        aria-pressed={dipilih === item.id}
        aria-label={`${item.nama}: ${hadir ? labelAbsensi[hadir] : 'belum dicatat'}, ${setorHariIni ? 'sudah setoran' : 'belum setoran'}`}
        onClick={() => pilih(dipilih === item.id ? null : item.id)}
        className={`flex w-full flex-col items-center rounded-sm p-1 ${dipilih === item.id ? 'bg-brand-tint shadow-sm' : 'hover:bg-gray-100'}`}
      >
        <span className="relative block w-full max-w-14">
          <Sosok id={item.id} putri={item.putri} className={`h-auto w-full ${hadir ? '' : 'opacity-45 grayscale'}`} />
          {hadir && <span className={`absolute -right-1 top-0 flex h-5 w-5 items-center justify-center rounded-full ${nadaHadir[hadir]}`}><Ikon nama={hadir === 'hadir' ? 'centang' : hadir} className="h-3.5 w-3.5" /></span>}
          {setorHariIni && <span className="absolute -left-1 top-0 flex h-5 w-5 items-center justify-center rounded-full bg-[#fffefc] text-brand shadow-sm"><Ikon nama="baru" className="h-3.5 w-3.5" /></span>}
        </span>
        <span className="w-full truncate text-xs font-semibold">{namaPendek(item.nama)}</span>
      </button>
    );
  };

  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <section aria-label="Santri" className="hub-kartu flex min-w-0 items-center justify-center p-3 sm:p-6">
        {melingkar ? (
          <ul className="relative aspect-square w-full max-w-md">
            <li aria-hidden="true" className="absolute inset-[24%] flex items-center justify-center rounded-full border-2 border-dashed border-[#d9c49a] bg-[#f6edd8]">
              <Ikon nama="ustadz" className="h-1/3 w-1/3 text-brand" />
            </li>
            {anggota.map((item, i) => {
              const sudut = (2 * Math.PI * i) / anggota.length - Math.PI / 2;
              return (
                <li key={item.id} className="absolute w-[19%] -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + 40 * Math.cos(sudut)}%`, top: `${50 + 40 * Math.sin(sudut)}%` }}>
                  {orang(item)}
                </li>
              );
            })}
          </ul>
        ) : (
          <ul className="grid w-full grid-cols-4 gap-2 self-start sm:grid-cols-6">{anggota.map((item) => <li key={item.id} className="min-w-0">{orang(item)}</li>)}</ul>
        )}
      </section>

      <div ref={lembar} className="hub-kartu min-w-0 scroll-mb-28 scroll-mt-4 p-4 sm:p-6">
        {santri ? (
          <div key={santri.id} className="hub-masuk space-y-4">
            <div className="flex items-center gap-3">
              <Sosok id={santri.id} putri={santri.putri} className="h-14 w-14" />
              <div className="min-w-0 flex-1">
                <h2 className="wrap-break-word text-lg font-bold leading-snug">{santri.nama}</h2>
                <p className="text-sm text-gray-600">{setoranDari(santri.id)[0] ? tulisBacaan(setoranDari(santri.id)[0]) : 'Belum pernah setoran'}</p>
              </div>
              <Link href={`/hub/santri/${santri.id}`} aria-label={`Profil ${santri.nama}`} className={`${buttonClass('secondary')} min-h-11 px-3!`}><Ikon nama="santri" /></Link>
            </div>
            <Pilihan label="Kehadiran" items={labelAbsensi} nilai={data[santri.id].hadir ?? undefined} disabled={sibuk} onPilih={(status) => absen([santri], status)} />
            <FormSetoran key={setoranDari(santri.id)[0]?.id} id={santri.id} riwayat={setoranDari(santri.id)} sibuk={sibuk} onSimpan={(isi) => setor(santri, isi)} />
          </div>
        ) : (
          <div className="hub-masuk flex h-full flex-col justify-center gap-7 py-4">
            <Angka
              items={[
                { ikon: 'hadir', label: 'Hadir', nilai: `${jumlahHadir}/${anggota.length}` },
                { ikon: 'alpa', label: 'Absen', nilai: anggota.length - jumlahHadir - belum.length },
                { ikon: 'baru', label: 'Setoran', nilai: `${anggota.filter(({ id }) => sudahSetor(id)).length}/${anggota.length}` }
              ]}
            />
            {belum.length > 0 ? (
              <Button variant="primary" disabled={sibuk} onClick={() => absen(belum, 'hadir')} className="min-h-14 w-full gap-2 text-base">
                <Ikon nama="hadir" />{belum.length === anggota.length ? 'Semua hadir' : `${belum.length} sisanya hadir`}
              </Button>
            ) : (
              <p className="flex items-center justify-center gap-2 font-semibold text-brand"><Ikon nama="hadir" />Kehadiran lengkap</p>
            )}
            <p className="text-center text-sm text-gray-600">Ketuk santri untuk mencatat</p>
          </div>
        )}
      </div>
    </div>
  );
};

const Halaqah = () => {
  const { santri, izin, peran } = useHub();
  const daftar = useMemo(() => [...new Set(santri.map((item) => item.halaqah))].sort((a, b) => a.localeCompare(b, 'id')), [santri]);
  const [pilihan, setPilihan] = useState(daftar[0]);
  const halaqah = daftar.includes(pilihan) ? pilihan : daftar[0];
  const anggota = useMemo(() => santri.filter((item) => item.halaqah === halaqah), [santri, halaqah]);
  const menunggu = (izin ?? []).filter((item) => izinMenunggu(item, peran));

  if (!halaqah) return <Page><Empty title="Belum ada santri">Admin belum menaruh santri di halaqahmu.</Empty></Page>;

  return (
    <Page>
      <PageHeader title={halaqah} note={tulisLengkap(hariIni())}>
        {daftar.length > 1 && (
          <select aria-label="Pilih halaqah" value={halaqah} onChange={(e) => setPilihan(e.target.value)} className={`${inputClass} sm:w-auto!`}>
            {daftar.map((nama) => <option key={nama}>{nama}</option>)}
          </select>
        )}
      </PageHeader>
      <Isi key={halaqah} anggota={anggota} />
      {menunggu.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold"><Ikon nama="surat" className="h-6 w-6 text-brand" />Izin menunggu</h2>
          <ul className="grid gap-5 xl:grid-cols-2">{menunggu.map((item) => <KartuIzin key={item.id} izin={item} />)}</ul>
        </section>
      )}
    </Page>
  );
};

export default Halaqah;
