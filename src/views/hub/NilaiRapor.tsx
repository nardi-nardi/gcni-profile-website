'use client';

import { useMemo, useState, type KeyboardEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Field, LoadError, inputClass } from '../../components/admin/ui';
import { useHub } from '../../hub/HubContext';
import { Baris, Daftar, Foto, Kosong,Layar, Memuat, PilihAtauTulis, PilihBaris, Pilihan, Tahap, TidakAda, Tombol, tombolClass, useLangkah } from '../../hub/bagian';
import { Grade, KetPredikat, warnaPredikat } from '../../hub/gambar/Grade';
import { Panel } from '../../hub/gambar/Grafik';
import { Ikon } from '../../hub/gambar/Ikon';
import { useAksi, useIngat, useRekaman } from '../../hub/hooks';
import { jumlahJuz } from '../../hub/quran';
import {
  bisaMencatat, bisaMenilai, daftarMapel, hariIni, labelAbsensi, labelAdab, labelJenisNilai, periodeDari, predikat, rataMapel, rataSemua, tulisKelas, tulisPeriode,
  tulisTanggal, type Absensi, type Isian, type Nilai, type Rapor, type Santri
} from '../../hub/types';
import { AnalitikNilai } from './AnalitikNilai';
import { LayarSantri, TombolHapus } from './CatatanSantri';
import { PilihKelas, PilihPeriode, useRingkas } from './RingkasNilai';

const kelasDari = (santri: Santri[]) => [...new Set(santri.map((item) => item.kelas))].sort((a, b) => Number(a) - Number(b));

/** Satu batang per pelajaran. */
const Batang = ({ mapel }: { mapel: { nama: string; angka: number }[] }) => (
  <ul className="hub-urut space-y-5">
    {mapel.map(({ nama, angka }) => (
      <li key={nama}>
        <div className="flex items-baseline justify-between gap-3">
          <span className="min-w-0 flex-1 self-center wrap-break-word font-semibold">{nama}</span>
          <strong className="self-center text-subjudul tabular-nums">{angka}</strong>
          <Grade angka={angka} />
        </div>
        <div aria-hidden="true" className="mt-2 h-2.5 overflow-hidden rounded-full bg-gray-200"><div className="h-full rounded-full bg-brand" style={{ width: `${angka}%` }} /></div>
      </li>
    ))}
  </ul>
);

/* Nilai satu santri */

const IsiNilai = ({ santri, mencatat }: { santri: Santri; mencatat: boolean }) => {
  const { store, peran, mapel: diajar } = useHub();
  const [periode, setPeriode] = useState(() => periodeDari(hariIni()));
  const { data, gagal, ulang } = useRekaman('nilai', santri, null);
  if (gagal) return <LoadError onRetry={ulang} />;
  if (!data) return <Memuat />;
  const nilai = data.filter((item) => periodeDari(item.tanggal) === periode && (peran !== 'guru' || diajar.includes(item.mapel))).sort((a, b) => b.tanggal.localeCompare(a.tanggal) || b.dibuat - a.dibuat);
  const mapel = rataMapel(nilai);
  const rata = rataSemua(mapel);
  const urut = [...mapel].sort((a, b) => b.angka - a.angka);

  return (
    <>
      <div className="flex lg:max-w-xs"><PilihPeriode nilai={periode} onPilih={setPeriode} /></div>
      {rata === null ? <Kosong>Belum ada nilai</Kosong> : (
        <div className="space-y-6">
          <Panel className="p-6 lg:p-8">
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0"><p className="wrap-break-word text-subjudul">{santri.nama}</p><p className="text-emerald-100">Rata-rata</p><strong className="block text-angka tabular-nums">{rata}</strong></div>
              <Grade angka={rata} besar="besar" />
            </div>
            {urut.length > 1 && (
              <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-white/20 pt-4">
                {([['Paling tinggi', urut[0]], ['Perlu ditingkatkan', urut[urut.length - 1]]] as const).map(([label, { nama, angka }]) => (
                  <div key={label} className="min-w-0"><dt className="text-ket text-emerald-100">{label}</dt><dd className="wrap-break-word font-semibold">{nama} · {angka}</dd></div>
                ))}
              </dl>
            )}
          </Panel>
          <ul className="hub-urut grid items-start gap-3 md:grid-cols-2 lg:gap-4">
            {mapel.map(({ nama, angka }) => {
              const rincian = nilai.filter((item) => item.mapel === nama);
              return (
                <li key={nama} className="min-w-0 overflow-hidden rounded-md border border-gray-200 bg-white">
                  <details className="group">
                    <summary className="cursor-pointer list-none p-4 hover:bg-gray-50 focus:outline-hidden focus-visible:bg-brand-tint [&::-webkit-details-marker]:hidden">
                      <span className="flex items-center gap-3">
                        <Grade angka={angka} />
                        <span className="min-w-0 flex-1"><span className="block wrap-break-word font-semibold">{nama}</span><span className="block text-ket text-gray-600">{rincian.length} nilai</span></span>
                        <strong className="text-judul tabular-nums">{angka}</strong>
                        <Ikon nama="lanjut" className="size-5 rotate-90 text-gray-400 transition-transform group-open:-rotate-90" />
                      </span>
                      <span aria-hidden="true" className="mt-3 block h-2 overflow-hidden rounded-full bg-gray-100"><span className={`block h-full rounded-full ${warnaPredikat[predikat(angka)].split(' ')[0]}`} style={{ width: `${angka}%` }} /></span>
                    </summary>
                    <ul className="divide-y divide-gray-100 border-t border-gray-200">
                      {rincian.map((item) => (
                        <li key={item.id} className="flex min-h-14 items-center gap-3 px-4 py-2">
                          <span className="min-w-0 flex-1"><span className="block">{labelJenisNilai[item.jenis]}</span><span className="block text-ket text-gray-600">{tulisTanggal(item.tanggal)}</span></span>
                          <strong className="text-subjudul tabular-nums">{item.angka}</strong>
                          {(mencatat || (peran === 'guru' && item.oleh === store.email)) && <TombolHapus jenis="nilai" santriId={santri.id} id={item.id} nama="nilai ini" />}
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>
              );
            })}
          </ul>
          <KetPredikat />
        </div>
      )}
    </>
  );
};

export const NilaiSantri = ({ id }: { id: string }) => (
  <LayarSantri id={id} judul="Nilai" guru>{(santri, mencatat) => <IsiNilai santri={santri} mencatat={mencatat} />}</LayarSantri>
);

/* Nilai semua santri seorang ustadz atau guru */

const DaftarSantri = () => {
  const { santri: semua, peran, mapel } = useHub();
  const [pilihan, setPilihan] = useIngat('hub-kelas');
  // Santri seorang guru bisa banyak, jadi dibuka satu kelas saja
  const kelas = kelasDari(semua);
  const dibuka = kelas.find((item) => item === pilihan) ?? (peran === 'guru' ? kelas[0] : '');
  const santri = useMemo(() => (dibuka ? semua.filter((item) => item.kelas === dibuka) : semua), [semua, dibuka]);
  const { data, gagal, ulang } = useRingkas(santri);
  const periode = periodeDari(hariIni());
  return (
    <>
      {kelas.length > 1 && <div className="flex lg:max-w-xs"><PilihKelas kelas={kelas} nilai={dibuka} semua={peran !== 'guru'} onPilih={setPilihan} /></div>}
      {santri.length === 0 ? <Kosong>Belum ada santri</Kosong> : gagal ? <LoadError onRetry={ulang} /> : !data ? <Memuat /> : (
        <Daftar kotak judul={[peran === 'guru' && mapel.join(', '), tulisPeriode(periode)].filter(Boolean).join(' · ')}>
          {santri.map((item) => {
            const { nilai = [], rapor = [] } = data[item.id] ?? {};
            const angka = rataSemua(rataMapel(nilai.filter((isi) => periodeDari(isi.tanggal) === periode && (peran !== 'guru' || mapel.includes(isi.mapel)))));
            return (
              <Baris
                key={item.id}
                href={`/hub/santri/${item.id}/nilai`}
                depan={<Foto nama={item.nama} foto={item.foto} />}
                judul={item.nama}
                ket={angka === null ? 'Belum ada nilai' : rapor.some((isi) => isi.periode === periode) ? 'Rapor sudah terbit' : tulisKelas(item.kelas)}
                kanan={angka !== null && <span className="flex items-center gap-2"><strong className="text-subjudul tabular-nums">{angka}</strong><Grade angka={angka} /></span>}
              />
            );
          })}
        </Daftar>
      )}
    </>
  );
};

const NilaiPengajar = () => {
  const { santri } = useHub();
  const [tab, setTab] = useIngat('hub-tab-nilai');
  const dibuka = tab === 'santri' ? 'santri' : 'dashboard';
  return (
    <Layar judul="Nilai" utama={santri.length > 0 && <Link href="/hub/nilai/baru" className={tombolClass()}>Isi nilai</Link>}>
      <div className="lg:max-w-md"><Pilihan label="Tampilan" items={{ dashboard: 'Dashboard', santri: 'Santri' }} nilai={dibuka} onPilih={setTab} /></div>
      {santri.length === 0 ? <Kosong>Belum ada santri</Kosong> : dibuka === 'santri' ? <DaftarSantri /> : <AnalitikNilai />}
    </Layar>
  );
};

/* Isi nilai satu kelas sekaligus */

export const NilaiBaru = () => {
  const { store, santri, peran, mapel: diajar } = useHub();
  const { sibuk, jalankan } = useAksi();
  const router = useRouter();
  const guru = peran === 'guru';
  const semuaKelas = kelasDari(santri);
  const [kelas, setKelas] = useState(semuaKelas.length === 1 ? semuaKelas[0] : '');
  const [mapel, setMapel] = useState(guru && diajar.length === 1 ? diajar[0] : '');
  const [jenis, setJenis] = useState<Nilai['jenis']>();
  const [tanggal, setTanggal] = useState(hariIni);
  const [angka, setAngka] = useState<Record<string, string>>({});
  const [tersimpan, setTersimpan] = useState(false);
  const [kunci] = useState(() => crypto.randomUUID());

  const urutan = [
    ...(semuaKelas.length > 1 ? [{ nama: 'kelas', tanya: 'Kelas berapa?', siap: Boolean(kelas) }] : []),
    // Guru dengan satu pelajaran tidak perlu memilih lagi
    ...(guru && diajar.length === 1 ? [] : [{ nama: 'mapel', tanya: 'Pelajaran apa?', siap: Boolean(mapel) }]),
    { nama: 'jenis', tanya: 'Nilai apa?', siap: Boolean(jenis) },
    { nama: 'angka', tanya: 'Isi nilainya', siap: false }
  ];
  const { langkah, lanjut, mundur } = useLangkah(urutan.findIndex((item) => !item.siap) + 1);
  const kini = urutan[langkah - 1];
  if (!bisaMenilai(peran)) return <TidakAda judul="Halaman ini untuk ustadz dan guru" />;
  if (guru && diajar.length === 0) return <TidakAda judul="Minta admin memilih pelajaranmu dulu" />;

  const peserta = santri.filter((item) => item.kelas === kelas);
  const terisi = peserta.filter(({ id }) => angka[id]);
  const induk = peran === 'ustadz' ? '/hub/nilai' : '/hub';

  const simpan = async () => {
    if (!jenis || sibuk || tersimpan || terisi.length === 0 || !tanggal) return;
    const berhasil = await jalankan(`${terisi.length} nilai tersimpan.`, () => store.tambahNilai(kunci, terisi.map(({ id }) => ({ santriId: id, data: { mapel, jenis, tanggal, angka: Number(angka[id]) } }))));
    if (!berhasil) return;
    setTersimpan(true);
    router.replace(induk);
  };

  // Enter berpindah ke santri berikutnya
  const pindah = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    const semua = [...document.querySelectorAll<HTMLInputElement>('input[data-angka]')];
    const berikut = semua[semua.indexOf(e.currentTarget) + 1];
    if (berikut) berikut.focus();
    else e.currentTarget.blur();
  };

  return (
    <Layar
      judul="Isi nilai"
      kembali={induk}
      onKembali={mundur}
      bawah={kini.nama === 'angka' && <Tombol disabled={sibuk || tersimpan || terisi.length === 0 || !tanggal} onClick={simpan}>{sibuk ? 'Menyimpan…' : terisi.length > 0 ? `Simpan ${terisi.length} nilai` : 'Simpan'}</Tombol>}
    >
      <Tahap langkah={langkah} jumlah={urutan.length} tanya={kini.tanya}>
        {kini.nama === 'kelas' && (
          <PilihBaris
            items={semuaKelas.map((item) => ({ nilai: item, judul: `Kelas ${tulisKelas(item)}`, ket: `${santri.filter((orang) => orang.kelas === item).length} santri` }))}
            dipilih={kelas}
            onPilih={(nilai) => { if (nilai !== kelas) setAngka({}); setKelas(nilai); lanjut(); }}
          />
        )}
        {kini.nama === 'mapel' && guru && <PilihBaris items={diajar.map((nilai) => ({ nilai, judul: nilai }))} dipilih={mapel} onPilih={(nilai) => { setMapel(nilai); lanjut(); }} />}
        {kini.nama === 'mapel' && !guru && <PilihAtauTulis items={daftarMapel} nilai={mapel} label="Nama pelajaran" maks={60} onPilih={(nilai) => { setMapel(nilai); lanjut(); }} />}
        {kini.nama === 'jenis' && (
          <PilihBaris
            items={(Object.keys(labelJenisNilai) as Nilai['jenis'][]).map((nilai) => ({ nilai, judul: labelJenisNilai[nilai] }))}
            dipilih={jenis}
            onPilih={(nilai) => { setJenis(nilai); lanjut(); }}
          />
        )}
        {kini.nama === 'angka' && jenis && (
          <>
            <div className="flex items-end justify-between gap-4">
              <p className="min-w-0 wrap-break-word"><strong className="block text-subjudul">{mapel}</strong><span className="text-ket text-gray-600">{labelJenisNilai[jenis]}, kelas {tulisKelas(kelas)}</span></p>
              <input type="date" aria-label="Tanggal" max={hariIni()} value={tanggal} onChange={(e) => setTanggal(e.target.value)} className={`${inputClass} min-h-13 w-40! shrink-0`} />
            </div>
            <Daftar>
              {peserta.map((item) => (
                <li key={item.id}>
                  <label className="flex min-h-18 items-center gap-3 px-4 py-2">
                    <Foto nama={item.nama} foto={item.foto} />
                    <span className="min-w-0 flex-1 wrap-break-word font-semibold">{item.nama}</span>
                    <input
                      data-angka
                      inputMode="numeric"
                      enterKeyHint="next"
                      autoComplete="off"
                      aria-label={`Nilai ${item.nama}`}
                      placeholder="–"
                      value={angka[item.id] ?? ''}
                      onFocus={(e) => e.target.select()}
                      onKeyDown={pindah}
                      onChange={(e) => {
                        const teks = e.target.value.replace(/\D/g, '');
                        if (teks === '' || Number(teks) <= 100) setAngka({ ...angka, [item.id]: teks && String(Number(teks)) });
                      }}
                      className={`${inputClass} min-h-13 w-20! shrink-0 text-center text-subjudul! tabular-nums ${angka[item.id] ? 'border-brand! bg-brand-tint!' : ''}`}
                    />
                  </label>
                </li>
              ))}
            </Daftar>
          </>
        )}
      </Tahap>
    </Layar>
  );
};

/* Rapor */

const angkaHadir = (hadir: Rapor['hadir']) => (Object.keys(labelAbsensi) as Absensi['status'][]).map((status) => [labelAbsensi[status], hadir[status]] as const);

/** Lembar rapor, bentuknya sama di layar dan di kertas. */
const LembarRapor = ({ santri, rapor }: { santri: Santri; rapor: Isian<'rapor'> }) => (
  <article className="mx-auto max-w-3xl overflow-hidden rounded-md border border-gray-200 bg-white print:max-w-none print:rounded-none print:border-0">
    <header className="flex items-center gap-4 border-b-4 border-brand p-5 lg:p-8 print:px-0 print:pb-4 print:pt-0">
      <img src="/gcni-logo.png" alt="" className="size-16 rounded-full lg:size-20 print:size-14" />
      <div className="min-w-0">
        <h2 className="text-judul">Rapor Santri</h2>
        <p className="text-gray-700">GCNI Purwakarta</p>
      </div>
    </header>
    <div className="space-y-8 p-5 lg:p-8 print:space-y-4 print:px-0 print:py-4 print:text-sm">
      <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-3 print:grid-cols-3">
        {[['Nama', santri.nama], ['Kelas', tulisKelas(rapor.kelas)], ['Semester', tulisPeriode(rapor.periode).replace('Semester ', '')]].map(([label, isi]) => (
          <div key={label} className="min-w-0"><dt className="text-ket text-gray-600">{label}</dt><dd className="wrap-break-word font-semibold">{isi}</dd></div>
        ))}
      </dl>
      <table className="w-full">
        <thead><tr className="border-b-2 border-gray-900 text-left text-ket text-gray-600"><th scope="col" className="pb-2 font-semibold">Pelajaran</th><th scope="col" className="pb-2 text-right font-semibold">Nilai</th><th scope="col" className="w-24 pb-2 text-right font-semibold">Predikat</th></tr></thead>
        <tbody>
          {rapor.mapel.map(({ nama, angka }) => (
            <tr key={nama} className="border-b border-gray-200"><th scope="row" className="py-3 text-left font-normal print:py-1">{nama}</th><td className="py-3 text-right font-semibold tabular-nums print:py-1">{angka}</td><td className="py-3 text-right font-bold print:py-1">{predikat(angka)}</td></tr>
          ))}
        </tbody>
        <tfoot><tr className="text-brand"><th scope="row" className="pt-4 text-left text-subjudul">Rata-rata</th><td className="pt-4 text-right text-judul tabular-nums">{rataSemua(rapor.mapel)}</td><td className="pt-4 text-right text-judul">{predikat(rataSemua(rapor.mapel) ?? 0)}</td></tr></tfoot>
      </table>
      <dl className="grid grid-cols-2 gap-6 border-t border-gray-200 pt-6 print:pt-4">
        <div><dt className="text-ket text-gray-600">Hafalan</dt><dd className="text-subjudul">{rapor.juz} juz</dd></div>
        <div><dt className="text-ket text-gray-600">Adab</dt><dd className="text-subjudul">{labelAdab[rapor.adab]}</dd></div>
      </dl>
      <dl className="grid grid-cols-4 gap-2 border-t border-gray-200 pt-6 print:pt-4 text-center">
        {angkaHadir(rapor.hadir).map(([label, jumlah]) => <div key={label} className="flex flex-col-reverse"><dt className="text-ket text-gray-600">{label}</dt><dd className="text-judul tabular-nums">{jumlah}</dd></div>)}
      </dl>
      {rapor.pesan && <div className="border-t border-gray-200 pt-6 print:pt-4"><h3 className="text-ket text-gray-600">Pesan ustadz</h3><p className="mt-1 whitespace-pre-line wrap-break-word">{rapor.pesan}</p></div>}
      <div className="hidden break-inside-avoid grid-cols-2 gap-16 pt-2 text-center print:grid">
        {['Orang tua', 'Ustadz'].map((nama) => <div key={nama}><p>{nama}</p><div className="mt-14 border-b border-gray-900" /></div>)}
      </div>
    </div>
  </article>
);

const IsiDaftarRapor = ({ santri }: { santri: Santri }) => {
  const { data, gagal, ulang } = useRekaman('rapor', santri, null);
  if (gagal) return <LoadError onRetry={ulang} />;
  if (!data) return <Memuat />;
  if (data.length === 0) return <Kosong>Belum ada rapor</Kosong>;
  return (
    <Daftar kotak>
      {[...data].sort((a, b) => b.periode.localeCompare(a.periode)).map((item) => (
        <Baris key={item.id} href={`/hub/santri/${santri.id}/rapor/${item.periode}`} ikon="rapor" judul={tulisPeriode(item.periode)} ket={`Kelas ${tulisKelas(item.kelas)}`} kanan={<strong className="text-subjudul tabular-nums">{rataSemua(item.mapel)}</strong>} />
      ))}
    </Daftar>
  );
};

export const DaftarRapor = ({ id }: { id: string }) => {
  const mencatat = bisaMencatat(useHub().peran);
  return (
    <LayarSantri id={id} judul="Rapor" utama={mencatat && <Link href={`/hub/santri/${id}/rapor/baru`} className={tombolClass()}>Buat rapor</Link>}>
      {(santri) => <IsiDaftarRapor santri={santri} />}
    </LayarSantri>
  );
};

const IsiRapor = ({ santri, periode, mencatat }: { santri: Santri; periode: string; mencatat: boolean }) => {
  const { data, gagal, ulang } = useRekaman('rapor', santri, null);
  if (gagal) return <LoadError onRetry={ulang} />;
  if (!data) return <Memuat />;
  const rapor = data.find((item) => item.periode === periode);
  if (!rapor) return <Kosong>Rapor tidak ditemukan</Kosong>;
  return (
    <>
      <LembarRapor santri={santri} rapor={rapor} />
      {mencatat && <div className="mx-auto flex max-w-3xl justify-end print:hidden"><TombolHapus jenis="rapor" santriId={santri.id} id={rapor.id} nama="rapor ini" /></div>}
    </>
  );
};

export const LihatRapor = ({ id, periode }: { id: string; periode: string }) => (
  <LayarSantri id={id} judul="Rapor" induk={`/hub/santri/${id}/rapor`} utama={<Tombol onClick={() => window.print()}><Ikon nama="cetak" className="size-5" />Cetak atau simpan PDF</Tombol>}>
    {(santri, mencatat) => <IsiRapor santri={santri} periode={periode} mencatat={mencatat} />}
  </LayarSantri>
);

const pertanyaan = ['Semester mana?', 'Bagaimana adabnya?', 'Pesan untuk orang tua', 'Sudah benar?'];

const FormRapor = ({ santri }: { santri: Santri }) => {
  const { store } = useHub();
  const { sibuk, jalankan } = useAksi();
  const router = useRouter();
  const [periode, setPeriode] = useState(() => periodeDari(hariIni()));
  const [adab, setAdab] = useState<Rapor['adab']>();
  const [pesan, setPesan] = useState('');
  const [tersimpan, setTersimpan] = useState(false);
  const nilai = useRekaman('nilai', santri, null);
  const absensi = useRekaman('absensi', santri, null);
  const setoran = useRekaman('setoran', santri, null);
  const lama = useRekaman('rapor', santri, null);
  const mapel = rataMapel((nilai.data ?? []).filter((item) => periodeDari(item.tanggal) === periode));
  const { langkah, lanjut, mundur } = useLangkah(mapel.length === 0 ? 1 : !adab ? 2 : 4);

  const induk = `/hub/santri/${santri.id}/rapor`;
  const semua = [nilai, absensi, setoran, lama];
  if (semua.some((item) => item.gagal)) return <Layar judul="Buat rapor" kembali={induk}><LoadError onRetry={() => semua.forEach((item) => item.ulang())} /></Layar>;
  if (!nilai.data || !absensi.data || !setoran.data || !lama.data) return <Layar judul="Buat rapor" kembali={induk}><Memuat /></Layar>;

  const hadir = { hadir: 0, izin: 0, sakit: 0, alpa: 0 };
  absensi.data.filter((item) => periodeDari(item.tanggal) === periode).forEach(({ status }) => { hadir[status] += 1; });
  const setoranSampai = setoran.data.filter((item) => periodeDari(item.tanggal) <= periode);
  const rapor: Isian<'rapor'> | null = adab
    ? { periode, tanggal: hariIni(), kelas: santri.kelas, mapel, juz: String(jumlahJuz(santri, setoranSampai)), hadir, adab, pesan: pesan.trim() }
    : null;
  const menimpa = lama.data.some((item) => item.periode === periode);

  const terbitkan = async () => {
    if (!rapor || sibuk || tersimpan) return;
    if (!(await jalankan('Rapor terbit.', () => store.tambah('rapor', santri.id, rapor)))) return;
    setTersimpan(true);
    router.replace(`${induk}/${periode}`);
  };

  return (
    <Layar
      judul="Buat rapor"
      kembali={induk}
      onKembali={mundur}
      bawah={
        langkah === 4 ? <Tombol disabled={sibuk || tersimpan} onClick={terbitkan}>{sibuk ? 'Menerbitkan…' : menimpa ? 'Ganti rapor lama' : 'Terbitkan'}</Tombol>
        : langkah !== 2 && <Tombol disabled={mapel.length === 0} onClick={lanjut}>Lanjut</Tombol>
      }
    >
      {langkah === 4 && rapor ? <LembarRapor santri={santri} rapor={rapor} /> : (
        <Tahap langkah={langkah} jumlah={4} tanya={pertanyaan[langkah - 1]}>
          {langkah === 1 && (
            <>
              <div className="flex"><PilihPeriode nilai={periode} onPilih={setPeriode} /></div>
              <section className="rounded-md border border-gray-200 bg-white p-4 lg:p-6">{mapel.length > 0 ? <Batang mapel={mapel} /> : <Kosong>Belum ada nilai di semester ini</Kosong>}</section>
            </>
          )}
          {langkah === 2 && (
            <PilihBaris
              items={(Object.keys(labelAdab) as Rapor['adab'][]).map((item) => ({ nilai: item, judul: labelAdab[item] }))}
              dipilih={adab}
              onPilih={(item) => { setAdab(item); lanjut(); }}
            />
          )}
          {langkah === 3 && (
            <Field label="Pesan" optional htmlFor="pesan">
              <textarea id="pesan" autoFocus rows={5} maxLength={1000} value={pesan} onChange={(e) => setPesan(e.target.value)} className={inputClass} />
            </Field>
          )}
        </Tahap>
      )}
    </Layar>
  );
};

export const RaporBaru = ({ id }: { id: string }) => {
  const { santri: semua, peran } = useHub();
  const santri = semua.find((item) => item.id === id);
  if (!santri || !bisaMencatat(peran)) return <TidakAda judul="Santri tidak ditemukan" />;
  return <FormRapor santri={santri} />;
};

const HubNilai = () => {
  const { peran } = useHub();
  return bisaMenilai(peran) ? <NilaiPengajar /> : <TidakAda judul="Halaman ini untuk ustadz dan guru" />;
};

export default HubNilai;
