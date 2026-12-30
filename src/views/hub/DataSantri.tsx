'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Button, CheckField, Field, Page, PageHeader, inputClass } from '../../components/admin/ui';
import { useAdminUI } from '../../components/admin/useAdminUI';
import { classOptions } from '../../data/registrationData';
import { useHub } from '../../hub/HubContext';
import { Ikon } from '../../hub/gambar/Ikon';
import { Sosok } from '../../hub/gambar/Sosok';
import { useAksi } from '../../hub/hooks';
import { emailSah, tulisKelas, type DataSantri as Data, type Pegawai, type Santri } from '../../hub/types';

const pisah = (teks: string) => [...new Set(teks.toLowerCase().split(/[\s,;]+/).filter(Boolean))];

const FormSantri = ({ awal, daftarHalaqah, onSelesai }: { awal: Santri | null; daftarHalaqah: string[]; onSelesai: () => void }) => {
  const { store, muatUlang } = useHub();
  const { sibuk, jalankan } = useAksi();
  const [nama, setNama] = useState(awal?.nama ?? '');
  const [putri, setPutri] = useState(awal?.putri ?? false);
  const [kelas, setKelas] = useState(awal?.kelas ?? '7');
  const [halaqah, setHalaqah] = useState(awal?.halaqah ?? '');
  const [ustadz, setUstadz] = useState(awal?.ustadz ?? []);
  const [wali, setWali] = useState(awal?.wali.join('\n') ?? '');
  const [akun, setAkun] = useState(awal?.akun ?? '');
  const [juzAwal, setJuzAwal] = useState(awal?.juzAwal ?? []);
  const [izinOrtu, setIzinOrtu] = useState(awal?.izinOrtu ?? false);
  const [pengajar, setPengajar] = useState<Pegawai[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    store.ambilPegawai().then(
      (semua) => setPengajar(semua.filter((item) => item.peran.includes('ustadz'))),
      (gagal) => {
        console.error('Pegawai gagal dimuat:', gagal);
        setError('Daftar ustadz gagal dimuat. Buka ulang halaman ini.');
      }
    );
  }, [store]);

  const simpan = async (e: FormEvent) => {
    e.preventDefault();
    const data: Data = {
      nama: nama.trim(), putri, kelas, halaqah: halaqah.trim(), ustadz, wali: pisah(wali), akun: akun.trim().toLowerCase(),
      juzAwal: [...juzAwal].sort((a, b) => a - b), izinOrtu
    };
    const salah = [...data.wali, ...(data.akun ? [data.akun] : [])].filter((email) => !emailSah(email));
    const pesan =
      !data.nama || !data.halaqah ? 'Isi nama dan halaqah.'
      : salah.length > 0 ? `Periksa email: ${salah.join(', ')}`
      : data.wali.length > 4 ? 'Paling banyak 4 email orang tua.'
      : data.ustadz.length > 10 ? 'Paling banyak 10 ustadz.'
      : '';
    setError(pesan);
    if (pesan) return;
    if (await jalankan(`${data.nama} tersimpan.`, () => store.simpanSantri(awal?.id ?? null, data))) {
      await muatUlang();
      onSelesai();
    }
  };

  return (
    <form onSubmit={simpan} className="hub-kartu space-y-6 p-4 sm:p-6">
      <div role="group" aria-label="Putra atau putri" className="mx-auto grid max-w-xs grid-cols-2 gap-1 rounded-sm bg-gray-100 p-1">
        {[false, true].map((item) => (
          <button key={String(item)} type="button" aria-pressed={putri === item} onClick={() => setPutri(item)} className={`flex flex-col items-center rounded-[0.55rem] py-2 text-sm font-semibold ${putri === item ? 'bg-white text-brand shadow-sm' : 'text-gray-600'}`}>
            <Sosok id={awal?.id ?? 'baru'} putri={item} className="h-14 w-14" />
            {item ? 'Putri' : 'Putra'}
          </button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Nama lengkap" htmlFor="nama">
          <input id="nama" maxLength={100} value={nama} onChange={(e) => setNama(e.target.value)} className={inputClass} />
        </Field>
        <Field label="Email santri" optional htmlFor="akun">
          <input id="akun" type="email" maxLength={200} value={akun} onChange={(e) => setAkun(e.target.value)} className={inputClass} />
        </Field>
        <Field label="Kelas" htmlFor="kelas">
          <select id="kelas" value={kelas} onChange={(e) => setKelas(e.target.value)} className={inputClass}>
            {Object.values(classOptions).flat().map((item) => <option key={item} value={item}>{tulisKelas(item)}</option>)}
          </select>
        </Field>
        <Field label="Halaqah" htmlFor="halaqah">
          <input id="halaqah" list="daftar-halaqah" maxLength={60} value={halaqah} onChange={(e) => setHalaqah(e.target.value)} className={inputClass} />
          <datalist id="daftar-halaqah">{daftarHalaqah.map((item) => <option key={item} value={item} />)}</datalist>
        </Field>
        <fieldset>
          <legend className="mb-1.5 font-semibold text-gray-800">Ustadz</legend>
          {pengajar?.length === 0 && <Link href="/hub/akun" className="text-brand underline underline-offset-4">Tambah ustadz di Akun</Link>}
          <div className="flex flex-wrap gap-2">
            {pengajar?.map(({ email, nama: panggilan }) => {
              const dipilih = ustadz.includes(email);
              return (
                <button key={email} type="button" aria-pressed={dipilih} onClick={() => setUstadz(dipilih ? ustadz.filter((item) => item !== email) : [...ustadz, email])} className={`flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold ${dipilih ? 'border-brand bg-brand-tint text-brand' : 'border-gray-300 bg-white text-gray-700'}`}>
                  <Ikon nama={dipilih ? 'centang' : 'ustadz'} className="h-5 w-5" />{panggilan}
                </button>
              );
            })}
          </div>
        </fieldset>
        <Field label="Email orang tua" optional htmlFor="wali" hint="Satu email per baris.">
          <textarea id="wali" rows={2} value={wali} onChange={(e) => setWali(e.target.value)} className={inputClass} />
        </Field>
      </div>
      <fieldset>
        <legend className="mb-1.5 font-semibold text-gray-800">Juz yang sudah hafal</legend>
        <div className="grid grid-cols-6 gap-2 sm:grid-cols-10 lg:grid-cols-[repeat(15,minmax(0,1fr))]">
          {Array.from({ length: 30 }, (_, i) => i + 1).map((juz) => {
            const dipilih = juzAwal.includes(juz);
            return (
              <button key={juz} type="button" aria-label={`Juz ${juz}`} aria-pressed={dipilih} onClick={() => setJuzAwal(dipilih ? juzAwal.filter((item) => item !== juz) : [...juzAwal, juz])} className={`min-h-10 rounded-sm font-semibold ${dipilih ? 'bg-brand text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                {juz}
              </button>
            );
          })}
        </div>
      </fieldset>
      <CheckField
        label="Orang tua mengizinkan datanya disimpan"
        hint="Wajib, karena ini data pribadi anak. Simpan buktinya di sekolah."
        checked={izinOrtu}
        onChange={(e) => setIzinOrtu(e.target.checked)}
      />
      {error && <p role="alert" className="rounded-sm bg-red-100 px-4 py-3 text-red-900">{error}</p>}
      <div className="flex justify-center gap-3 *:w-32">
        <Button onClick={onSelesai} disabled={sibuk}>Batal</Button>
        <Button type="submit" variant="primary" disabled={sibuk || !izinOrtu || !pengajar}>{sibuk ? 'Menyimpan…' : 'Simpan'}</Button>
      </div>
    </form>
  );
};

const DataSantri = () => {
  const { store, santri, muatUlang } = useHub();
  const { confirm } = useAdminUI();
  const { sibuk, jalankan } = useAksi();
  const [disunting, setDisunting] = useState<Santri | 'baru' | null>(null);
  const [cari, setCari] = useState('');

  if (disunting) {
    return (
      <Page>
        <PageHeader title={disunting === 'baru' ? 'Santri baru' : disunting.nama} />
        <FormSantri
          awal={disunting === 'baru' ? null : disunting}
          daftarHalaqah={[...new Set(santri.map((item) => item.halaqah))]}
          onSelesai={() => setDisunting(null)}
        />
      </Page>
    );
  }

  const hapus = async (item: Santri) => {
    const yakin = await confirm({
      title: `Hapus ${item.nama}?`,
      body: 'Semua setoran, kehadiran, izin, dan catatannya ikut terhapus dan tidak bisa dikembalikan.',
      action: 'Hapus santri',
      danger: true
    });
    if (yakin && (await jalankan(`${item.nama} dihapus.`, () => store.hapusSantri(item.id)))) await muatUlang();
  };

  const kunci = cari.trim().toLowerCase();
  const hasil = santri.filter((item) => `${item.nama} ${item.halaqah} ${tulisKelas(item.kelas)}`.toLowerCase().includes(kunci));

  return (
    <Page>
      <PageHeader title="Santri" note={`${santri.length} santri`}>
        <Button variant="primary" onClick={() => setDisunting('baru')} className="gap-2"><Ikon nama="tambah" className="h-5 w-5" />Santri</Button>
      </PageHeader>
      <div className="relative mb-5">
        <Ikon nama="cari" className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" />
        <input type="search" aria-label="Cari santri" placeholder="Nama, kelas, halaqah" value={cari} onChange={(e) => setCari(e.target.value)} className={`${inputClass} pl-10!`} />
      </div>
      {hasil.length === 0 && <p className="py-10 text-center text-gray-600">{santri.length === 0 ? 'Belum ada santri' : 'Tidak ada yang cocok'}</p>}
      <ul className="grid gap-4 md:grid-cols-2">
        {hasil.map((item) => (
          <li key={item.id} className="hub-kartu flex min-w-0 items-center gap-3 p-3 sm:p-4">
            <Link href={`/hub/santri/${item.id}`} className="flex min-w-0 flex-1 items-center gap-3 rounded-sm">
              <Sosok id={item.id} putri={item.putri} className="h-14 w-14" />
              <span className="min-w-0">
                <span className="block wrap-break-word font-semibold leading-snug">{item.nama}</span>
                <span className="block text-sm text-gray-600">{tulisKelas(item.kelas)} · {item.halaqah}</span>
                {(item.ustadz.length === 0 || item.wali.length === 0) && (
                  <span className="block text-sm font-semibold text-yellow-900">{[item.ustadz.length === 0 && 'Tanpa ustadz', item.wali.length === 0 && 'Tanpa orang tua'].filter(Boolean).join(', ')}</span>
                )}
              </span>
            </Link>
            <Button variant="quiet" aria-label={`Ubah ${item.nama}`} disabled={sibuk} onClick={() => setDisunting(item)} className="min-h-11 px-2.5!"><Ikon nama="pensil" className="h-5 w-5" /></Button>
            <Button variant="danger" aria-label={`Hapus ${item.nama}`} disabled={sibuk} onClick={() => hapus(item)} className="min-h-11 px-2.5!"><Ikon nama="hapus" className="h-5 w-5" /></Button>
          </li>
        ))}
      </ul>
    </Page>
  );
};

export default DataSantri;
