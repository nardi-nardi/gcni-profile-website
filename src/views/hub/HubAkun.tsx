'use client';

import { useCallback, useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Field, LoadError, inputClass } from '../../components/admin/ui';
import { useAdminUI } from '../../components/admin/useAdminUI';
import { useHub } from '../../hub/HubContext';
import { Baris, Daftar, Foto, Kolom, Kosong, Layar, Memuat, TidakAda, Tombol, tombolClass } from '../../hub/bagian';
import { Ikon } from '../../hub/gambar/Ikon';
import { useAksi } from '../../hub/hooks';
import { daftarMapel, emailSah, labelPeran, semuaKelas, type Pegawai, type PeranPegawai } from '../../hub/types';

const semuaPeran: Record<PeranPegawai, string> = { ustadz: 'Hafalan, nilai, rapor, dan izin', guru: 'Mengisi nilai', security: 'Menjaga gerbang', admin: 'Mengatur semua data' };

/** Penanda pegawai di alamat halaman, supaya emailnya tidak ikut tertulis di sana. */
const kunciDari = (email: string) => [...email].reduce((hasil, huruf) => (hasil * 31 + huruf.charCodeAt(0)) >>> 0, 7).toString(36);

const usePegawai = () => {
  const { store } = useHub();
  const [pegawai, setPegawai] = useState<Pegawai[] | null>(null);
  const [gagal, setGagal] = useState(false);
  const muat = useCallback(async () => {
    setGagal(false);
    try {
      setPegawai(await store.ambilPegawai());
    } catch (error) {
      console.error('Pegawai gagal dimuat:', error);
      setGagal(true);
    }
  }, [store]);
  useEffect(() => { muat(); }, [muat]);
  return { pegawai, tunggu: gagal ? <LoadError onRetry={muat} /> : <Memuat /> };
};

const DaftarPegawai = () => {
  const { pegawai, tunggu } = usePegawai();
  return (
    <Layar judul="Pegawai" utama={<Link href="/hub/akun/baru" className={tombolClass()}>Tambah pegawai</Link>}>
      {!pegawai ? tunggu : pegawai.length === 0 ? <Kosong>Belum ada pegawai</Kosong> : (
        <Daftar kotak>
          {pegawai.map((item) => (
            <Baris key={item.email} href={`/hub/akun/${kunciDari(item.email)}`} depan={<Foto nama={item.nama} />} judul={item.nama} ket={[...item.peran.map((peran) => labelPeran[peran]), ...(item.mapel ?? [])].join(', ')} />
          ))}
        </Daftar>
      )}
    </Layar>
  );
};

const Form = ({ awal, pegawai }: { awal?: Pegawai; pegawai: Pegawai[] }) => {
  const { store } = useHub();
  const { confirm } = useAdminUI();
  const { sibuk, jalankan } = useAksi();
  const router = useRouter();
  const [nama, setNama] = useState(awal?.nama ?? '');
  const [email, setEmail] = useState(awal?.email ?? '');
  const [peran, setPeran] = useState<PeranPegawai[]>(awal?.peran ?? ['ustadz']);
  const [kelas, setKelas] = useState<string[]>(awal?.kelas ?? []);
  const [mapel, setMapel] = useState<string[]>(awal?.mapel ?? []);
  const [mapelLain, setMapelLain] = useState('');
  const [error, setError] = useState('');

  const simpan = async (e: FormEvent) => {
    e.preventDefault();
    const data = { nama: nama.trim(), email: email.trim().toLowerCase(), peran, ...(peran.includes('guru') && { kelas, mapel }) };
    const pesan = !data.nama ? 'Isi nama.'
      : !emailSah(data.email) ? 'Periksa penulisan email.'
      : !awal && pegawai.some((item) => item.email === data.email) ? 'Email ini sudah terdaftar.'
      : peran.length === 0 ? 'Pilih minimal satu tugas.'
      : peran.includes('guru') && kelas.length === 0 ? 'Pilih kelas yang diajar guru.'
      : peran.includes('guru') && mapel.length === 0 ? 'Pilih pelajaran yang diajar guru.'
      : '';
    setError(pesan);
    if (!pesan && (await jalankan(`${data.nama} tersimpan.`, () => store.simpanPegawai(data)))) router.replace('/hub/akun');
  };

  const tambahMapel = () => {
    const nama = mapelLain.trim();
    if (!nama) return;
    // Pakai tulisan yang sudah ada, supaya satu pelajaran tidak jadi dua di rapor
    const ada = [...daftarMapel, ...mapel].find((item) => item.toLowerCase() === nama.toLowerCase()) ?? nama;
    if (!mapel.includes(ada)) setMapel([...mapel, ada]);
    setMapelLain('');
  };

  const hapus = async () => {
    if (!awal || !(await confirm({ title: `Hapus ${awal.nama}?`, body: 'Pegawai ini langsung tidak bisa masuk.', action: 'Hapus', danger: true }))) return;
    if (await jalankan(`${awal.nama} dihapus.`, () => store.hapusPegawai(awal.email))) router.replace('/hub/akun');
  };

  return (
    <form onSubmit={simpan} noValidate className="flex min-h-full flex-1 flex-col">
      <Layar judul={awal ? 'Ubah pegawai' : 'Pegawai baru'} kembali="/hub/akun" bawah={<Tombol type="submit" disabled={sibuk}>{sibuk ? 'Menyimpan…' : 'Simpan'}</Tombol>}>
        {error && <p role="alert" className="rounded-sm bg-red-100 px-4 py-3 text-red-900">{error}</p>}
        <Kolom
          utama={<>
        <Field label="Nama" htmlFor="pegawai-nama"><input id="pegawai-nama" maxLength={100} value={nama} onChange={(e) => setNama(e.target.value)} className={`${inputClass} min-h-13`} /></Field>
        {awal ? <p className="wrap-break-word text-gray-600">{awal.email}</p> : (
          <Field label="Email Google" htmlFor="pegawai-email"><input id="pegawai-email" type="email" maxLength={200} value={email} onChange={(e) => setEmail(e.target.value)} className={`${inputClass} min-h-13`} /></Field>
        )}
          </>}
          samping={<>
        <Daftar judul="Tugas">
          {(Object.keys(semuaPeran) as PeranPegawai[]).map((item) => {
            const dipilih = peran.includes(item);
            return (
              <li key={item}>
                <button type="button" aria-pressed={dipilih} onClick={() => setPeran(dipilih ? peran.filter((lain) => lain !== item) : [...peran, item])} className={`flex min-h-16 w-full items-center gap-3 px-4 py-3 text-left ${dipilih ? 'bg-brand-tint' : 'hover:bg-gray-50'}`}>
                  <span className="flex-1"><span className="block font-semibold">{labelPeran[item]}</span><span className="block text-ket text-gray-600">{semuaPeran[item]}</span></span>
                  <span className={`flex size-6 shrink-0 items-center justify-center rounded-md ${dipilih ? 'bg-brand text-white' : 'border-2 border-gray-300'}`}>{dipilih && <Ikon nama="centang" className="size-4" />}</span>
                </button>
              </li>
            );
          })}
        </Daftar>
        {peran.includes('guru') && (
          <section className="hub-masuk">
            <h2 className="mb-2 px-1 text-ket font-semibold text-gray-600">Mengajar kelas</h2>
            <div role="group" aria-label="Mengajar kelas" className="grid grid-cols-6 gap-2">
              {semuaKelas.map((item) => {
                const dipilih = kelas.includes(item);
                return <button key={item} type="button" aria-pressed={dipilih} onClick={() => setKelas(semuaKelas.filter((lain) => (lain === item ? !dipilih : kelas.includes(lain))))} className={`min-h-13 rounded-sm border font-semibold ${dipilih ? 'border-brand bg-brand text-white' : 'border-gray-300 bg-white text-gray-800 hover:bg-gray-50'}`}>{item}</button>;
              })}
            </div>
            <h2 className="mb-2 mt-6 px-1 text-ket font-semibold text-gray-600">Mengajar pelajaran</h2>
            <div role="group" aria-label="Mengajar pelajaran" className="flex flex-wrap gap-2">
              {[...new Set([...daftarMapel, ...mapel])].map((item) => {
                const dipilih = mapel.includes(item);
                return (
                  <button key={item} type="button" aria-pressed={dipilih} onClick={() => setMapel(dipilih ? mapel.filter((lain) => lain !== item) : [...mapel, item])} className={`flex min-h-12 items-center gap-1.5 rounded-full border px-4 font-semibold ${dipilih ? 'border-brand bg-brand text-white' : 'border-gray-300 bg-white text-gray-800 hover:bg-gray-50'}`}>
                    {dipilih && <Ikon nama="centang" className="size-4" />}{item}
                  </button>
                );
              })}
            </div>
            <div className="mt-3 flex gap-2">
              <input
                aria-label="Pelajaran lain"
                placeholder="Pelajaran lain"
                maxLength={60}
                value={mapelLain}
                onChange={(e) => setMapelLain(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); tambahMapel(); } }}
                className={`${inputClass} min-h-13`}
              />
              <Tombol gaya="biasa" className="w-auto! shrink-0" disabled={!mapelLain.trim()} onClick={tambahMapel}>Tambah</Tombol>
            </div>
          </section>
        )}
        {awal && <Daftar><Baris onClick={hapus} disabled={sibuk} ikon="hapus" judul="Hapus pegawai" bahaya /></Daftar>}
          </>}
        />
      </Layar>
    </form>
  );
};

const Buka = ({ kunci }: { kunci?: string }) => {
  const { pegawai, tunggu } = usePegawai();
  if (!pegawai) return <Layar judul="Pegawai" kembali="/hub/akun">{tunggu}</Layar>;
  const awal = kunci ? pegawai.find((item) => kunciDari(item.email) === kunci) : undefined;
  if (kunci && !awal) return <TidakAda judul="Pegawai tidak ditemukan" />;
  return <Form awal={awal} pegawai={pegawai} />;
};

const KhususAdmin = <TidakAda judul="Hanya untuk admin" />;
export const FormPegawai = ({ kunci }: { kunci?: string }) => (useHub().peran === 'admin' ? <Buka kunci={kunci} /> : KhususAdmin);
const HubAkun = () => (useHub().peran === 'admin' ? <DaftarPegawai /> : KhususAdmin);

export default HubAkun;
