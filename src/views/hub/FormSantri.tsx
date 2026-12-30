'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { CheckField, Field, LoadError, inputClass } from '../../components/admin/ui';
import { classOptions } from '../../data/registrationData';
import { useHub } from '../../hub/HubContext';
import { Baris, Daftar, Layar, Pilihan, Tahap, TidakAda, Tombol, useLangkah } from '../../hub/bagian';
import { Ikon } from '../../hub/gambar/Ikon';
import { useAksi } from '../../hub/hooks';
import { emailSah, tulisKelas, type DataSantri, type Pegawai, type Santri } from '../../hub/types';

const pertanyaan = ['Siapa santrinya?', 'Kelas dan halaqah', 'Siapa ustadznya?', 'Email orang tua', 'Juz yang sudah hafal', 'Izin orang tua'];
const kelasPilihan = Object.values(classOptions).flat();
const kolom = `${inputClass} min-h-13`;
const pisah = (teks: string) => [...new Set(teks.toLowerCase().split(/[\s,;]+/).filter(Boolean))];

const Form = ({ awal }: { awal: Santri | null }) => {
  const { store, santri, muatUlang } = useHub();
  const { sibuk, jalankan } = useAksi();
  const router = useRouter();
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
  const [gagal, setGagal] = useState(false);
  const [kali, setKali] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    setGagal(false);
    store.ambilPegawai().then(
      (semua) => setPengajar(semua.filter((item) => item.peran.includes('ustadz'))),
      (salah) => {
        console.error('Pegawai gagal dimuat:', salah);
        setGagal(true);
      }
    );
  }, [store, kali]);

  const daftarWali = pisah(wali);
  const emailSantri = akun.trim().toLowerCase();
  const salah = [...daftarWali, ...(emailSantri ? [emailSantri] : [])].filter((email) => !emailSah(email));
  const masalah = [
    nama.trim() ? '' : 'Isi nama santri.',
    halaqah.trim() ? '' : 'Isi halaqah.',
    ustadz.length > 10 ? 'Paling banyak 10 ustadz.' : '',
    salah.length > 0 ? `Periksa email: ${salah.join(', ')}` : daftarWali.length > 4 ? 'Paling banyak 4 email orang tua.' : '',
    '',
    izinOrtu ? '' : 'Orang tua harus mengizinkan dulu.'
  ];
  const macet = masalah.findIndex(Boolean);
  const { langkah, lanjut, mundur } = useLangkah(macet < 0 ? pertanyaan.length : macet + 1);
  const terakhir = langkah === pertanyaan.length;
  const induk = awal ? `/hub/santri/${awal.id}` : '/hub';

  const kirim = async (e: FormEvent) => {
    e.preventDefault();
    const pesan = masalah[langkah - 1];
    setError(pesan);
    if (pesan) return;
    if (!terakhir) {
      lanjut();
      return;
    }
    const data: DataSantri = {
      nama: nama.trim(), putri, kelas, halaqah: halaqah.trim(), ustadz, wali: daftarWali, akun: emailSantri,
      juzAwal: [...juzAwal].sort((a, b) => a - b), izinOrtu,
      // Foto milik akun lama tidak ikut kalau akunnya diganti
      ...(awal?.foto && awal.akun === emailSantri && { foto: awal.foto })
    };
    if (!(await jalankan(`${data.nama} tersimpan.`, () => store.simpanSantri(awal?.id ?? null, data)))) return;
    router.replace(induk);
    await muatUlang();
  };

  return (
    <form onSubmit={kirim} noValidate className="flex min-h-full flex-1 flex-col">
      <Layar
        judul={awal ? 'Ubah data' : 'Santri baru'}
        kembali={induk}
        onKembali={mundur}
        bawah={<Tombol type="submit" disabled={sibuk || (langkah === 3 && !pengajar)}>{sibuk ? 'Menyimpan…' : terakhir ? 'Simpan' : 'Lanjut'}</Tombol>}
      >
        <Tahap langkah={langkah} jumlah={pertanyaan.length} tanya={pertanyaan[langkah - 1]}>
        {error && error === masalah[langkah - 1] && <p role="alert" className="rounded-sm bg-red-100 px-4 py-3 text-red-900">{error}</p>}

        {langkah === 1 && (
          <>
            <Field label="Nama lengkap" htmlFor="nama"><input id="nama" maxLength={100} value={nama} onChange={(e) => setNama(e.target.value)} className={kolom} /></Field>
            <Pilihan label="Putra atau putri" items={{ putra: 'Putra', putri: 'Putri' }} nilai={putri ? 'putri' : 'putra'} onPilih={(nilai) => setPutri(nilai === 'putri')} />
          </>
        )}
        {langkah === 2 && (
          <>
            <Field label="Kelas" htmlFor="kelas">
              <select id="kelas" value={kelas} onChange={(e) => setKelas(e.target.value)} className={kolom}>
                {kelasPilihan.map((item) => <option key={item} value={item}>{tulisKelas(item)}</option>)}
              </select>
            </Field>
            <Field label="Halaqah" htmlFor="halaqah">
              <input id="halaqah" list="daftar-halaqah" maxLength={60} value={halaqah} onChange={(e) => setHalaqah(e.target.value)} className={kolom} />
              <datalist id="daftar-halaqah">{[...new Set(santri.map((item) => item.halaqah))].map((item) => <option key={item} value={item} />)}</datalist>
            </Field>
          </>
        )}
        {langkah === 3 && (gagal ? <LoadError onRetry={() => setKali(kali + 1)} /> : (
          <Daftar>
            {pengajar?.map(({ email, nama: panggilan }) => {
              const dipilih = ustadz.includes(email);
              return (
                <li key={email}>
                  <button type="button" aria-pressed={dipilih} onClick={() => setUstadz(dipilih ? ustadz.filter((item) => item !== email) : [...ustadz, email])} className={`flex min-h-16 w-full items-center gap-3 px-4 py-3 text-left ${dipilih ? 'bg-brand-tint' : 'hover:bg-gray-50'}`}>
                    <span className="min-w-0 flex-1"><span className="block font-semibold">{panggilan}</span><span className="block truncate text-ket text-gray-600">{email}</span></span>
                    <span className={`flex size-6 shrink-0 items-center justify-center rounded-md ${dipilih ? 'bg-brand text-white' : 'border-2 border-gray-300'}`}>{dipilih && <Ikon nama="centang" className="size-4" />}</span>
                  </button>
                </li>
              );
            })}
            {pengajar?.length === 0 && <Baris href="/hub/akun/baru" judul="Tambah ustadz dulu" />}
          </Daftar>
        ))}
        {langkah === 4 && (
          <>
            <Field label="Email orang tua" optional htmlFor="wali" hint="Satu email per baris."><textarea id="wali" rows={3} value={wali} onChange={(e) => setWali(e.target.value)} className={inputClass} /></Field>
            <Field label="Email santri" optional htmlFor="akun"><input id="akun" type="email" maxLength={200} value={akun} onChange={(e) => setAkun(e.target.value)} className={kolom} /></Field>
          </>
        )}
        {langkah === 5 && (
          <div role="group" aria-label="Juz yang sudah hafal" className="grid grid-cols-5 gap-2 sm:max-xl:grid-cols-6 xl:grid-cols-10">
            {Array.from({ length: 30 }, (_, i) => i + 1).map((juz) => {
              const dipilih = juzAwal.includes(juz);
              return (
                <button key={juz} type="button" aria-label={`Juz ${juz}`} aria-pressed={dipilih} onClick={() => setJuzAwal(dipilih ? juzAwal.filter((item) => item !== juz) : [...juzAwal, juz])} className={`min-h-13 rounded-sm border font-semibold ${dipilih ? 'border-brand bg-brand text-white' : 'border-gray-300 bg-white text-gray-800'}`}>{juz}</button>
              );
            })}
          </div>
        )}
        {langkah === 6 && (
          <div className="rounded-md border border-gray-200 bg-white p-4">
            <CheckField label="Orang tua mengizinkan datanya disimpan" hint="Simpan buktinya di sekolah." checked={izinOrtu} onChange={(e) => setIzinOrtu(e.target.checked)} />
          </div>
        )}
        </Tahap>
      </Layar>
    </form>
  );
};

const FormSantri = ({ id }: { id?: string }) => {
  const { santri, peran } = useHub();
  const awal = id ? santri.find((item) => item.id === id) : null;
  if (peran !== 'admin' || awal === undefined) return <TidakAda judul={peran === 'admin' ? 'Santri tidak ditemukan' : 'Hanya untuk admin'} />;
  return <Form awal={awal} />;
};

export default FormSantri;
