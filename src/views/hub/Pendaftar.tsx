'use client';

import { useCallback, useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { inputClass } from '../../components/admin/ui';
import { DocumentList, FormField, KetWajib, Wajib } from '../../components/RegistrationForm';
import { getWhatsAppLink } from '../../data/contactData';
import {
  classOptions, defaultAcademicYear, documentsFor, emptyValues, normalizePhone, quranOptions,
  registrationIdPattern, statuses, summary
} from '../../data/registrationData';
import { useData } from '../../services/dataStore';
import type { RegistrationProgress, RegistrationStatus, RegistrationValues } from '../../types';
import { FixDocuments } from '../StatusPendaftaran';
import { Layar, Memuat, Pilihan, Tombol, tombolClass } from '../../hub/bagian';
import { Panel } from '../../hub/gambar/Grafik';
import { Ikon, type NamaIkon } from '../../hub/gambar/Ikon';
import { Gambar, Jalur, type Adegan, type Keadaan } from '../../hub/gambar/Perjalanan';
import type { Draf, Gudang } from '../../hub/pendaftarStore';

type Nama = keyof RegistrationValues;

const TOKEN_LIFETIME = 11 * 60 * 60 * 1000;
const isianBaru = { langkah: 0, isian: emptyValues, berkas: {}, sesi: null };

const langkah: { label: string; judul: string; adegan: Adegan; ikon: NamaIkon; fase: number }[] = [
  { label: 'Santri', judul: 'Siapa calon santrinya?', adegan: 'isi', ikon: 'santri', fase: 0 },
  { label: 'Ortu', judul: 'Data orang tua', adegan: 'isi', ikon: 'akun', fase: 0 },
  { label: 'Berkas', judul: 'Foto berkasnya', adegan: 'berkas', ikon: 'surat', fase: 1 },
  { label: 'Bayar', judul: 'Biaya pendaftaran', adegan: 'bayar', ikon: 'bayar', fase: 2 },
  { label: 'Kirim', judul: 'Periksa lalu kirim', adegan: 'kirim', ikon: 'panah', fase: 2 }
];

const wajib: Partial<Record<Nama, string>>[] = [
  {
    jenjang: 'Jenjang', kelas: 'Kelas', namaLengkap: 'Nama lengkap', jenisKelamin: 'Jenis kelamin', tempatLahir: 'Tempat lahir',
    tanggalLahir: 'Tanggal lahir', asalSekolah: 'Asal sekolah', alamat: 'Alamat', bacaanQuran: 'Bacaan Al-Qur’an'
  },
  { namaAyah: 'Nama ayah', namaIbu: 'Nama ibu', whatsapp: 'Nomor WhatsApp' }
];

/** Tampilan tiap status: tahap yang menyala, warnanya, dan gambarnya. */
const tampilan: Record<RegistrationStatus, { fase: number; keadaan: Keadaan; adegan: Adegan }> = {
  baru: { fase: 3, keadaan: 'jalan', adegan: 'periksa' },
  perbaikan: { fase: 3, keadaan: 'perlu', adegan: 'perbaiki' },
  dikirim_ulang: { fase: 3, keadaan: 'jalan', adegan: 'periksa' },
  diverifikasi: { fase: 4, keadaan: 'jalan', adegan: 'tes' },
  diterima: { fase: 5, keadaan: 'lulus', adegan: 'diterima' },
  daftar_ulang: { fase: 5, keadaan: 'lulus', adegan: 'selesai' },
  ditolak: { fase: 5, keadaan: 'gagal', adegan: 'ditolak' }
};

const today = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD

const Kartu = ({ children }: { children: ReactNode }) => <section className="rounded-md border border-gray-200 bg-white p-4 lg:p-6">{children}</section>;

/* Status */

const Status = ({ nomor, nama, gudang }: { nomor: string; nama: string; gudang: Gudang }) => {
  const [data, setData] = useState<RegistrationProgress | null>(null);
  const [gagal, setGagal] = useState(false);
  const [tersalin, setTersalin] = useState(false);
  // Penanda berangkat dari tahap "Bayar" lalu meluncur, supaya terlihat prosesnya maju
  const [muncul, setMuncul] = useState(false);

  useEffect(() => gudang.pantau(nomor, setData, () => setGagal(true)), [gudang, nomor]);
  useEffect(() => {
    if (!data) return undefined;
    const tunda = setTimeout(() => setMuncul(true), 120);
    return () => clearTimeout(tunda);
  }, [data]);

  if (gagal) return <Kartu><p className="font-semibold text-red-700">Status gagal dimuat. Periksa koneksi internet.</p></Kartu>;
  if (!data) return <div className="hub-rangka h-80" />;

  const info = statuses[data.status];
  const rupa = tampilan[data.status];
  const salin = () => navigator.clipboard.writeText(nomor).then(() => setTersalin(true), () => setTersalin(false));

  return (
    <>
      <Panel className="space-y-5 px-2 py-5 lg:px-6">
        <Gambar adegan={rupa.adegan} />
        <div aria-live="polite" className="px-3 text-center">
          <h2 className="text-judul">{info.label}</h2>
          <p className="mx-auto mt-1 max-w-md text-emerald-50">{info.text}</p>
        </div>
        <Jalur kini={muncul ? rupa.fase : 2} keadaan={muncul ? rupa.keadaan : 'jalan'} />
      </Panel>

      {data.note && (
        <div className="hub-masuk rounded-md bg-tunggu-lembut px-4 py-3 text-tunggu-teks">
          <p className="font-semibold">Catatan panitia</p>
          <p className="whitespace-pre-line wrap-break-word">{data.note}</p>
        </div>
      )}
      {data.status === 'perbaikan' && <Kartu><FixDocuments key={nomor} id={nomor} onDone={async () => {}} /></Kartu>}

      <Kartu>
        <p className="text-ket text-gray-600">{nama || 'Nomor pendaftaran'}</p>
        <div className="flex items-center gap-3">
          <p className="min-w-0 flex-1 wrap-break-word text-subjudul font-bold tracking-wide">{nomor}</p>
          <button type="button" onClick={salin} aria-label="Salin nomor" className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-tint text-brand">
            <Ikon key={String(tersalin)} nama={tersalin ? 'centang' : 'salin'} className="hub-lenting size-5" />
          </button>
        </div>
      </Kartu>

      <a href={getWhatsAppLink(`Assalamu'alaikum, saya ingin bertanya soal pendaftaran nomor ${nomor}.`)} target="_blank" rel="noopener noreferrer" className={tombolClass('biasa')}>
        Tanya panitia lewat WhatsApp
      </a>
    </>
  );
};

/* Halaman */

export interface PendaftarProps {
  email: string;
  gudang: Gudang;
  /** Halaman sebelumnya, untuk akun yang sudah punya peran lain. */
  kembali?: string;
  onKeluar: () => void;
}

const Pendaftar = ({ email, gudang, kembali, onKeluar }: PendaftarProps) => {
  const { data: settings = {} } = useData('settings');
  const [draf, setDraf] = useState<Draf | null>(null);
  const [gagalMuat, setGagalMuat] = useState(false);
  const [simpanan, setSimpanan] = useState<'diam' | 'menyimpan' | 'tersimpan' | 'gagal'>('diam');
  const [buka, setBuka] = useState<'status' | 'isi'>('isi');
  const [pilih, setPilih] = useState('');
  const [error, setError] = useState('');
  const [mengirim, setMengirim] = useState(false);
  const [setuju, setSetuju] = useState(false);
  const [nomorLama, setNomorLama] = useState('');
  const mulai = useRef<Promise<string> | null>(null);
  const terbaru = useRef<Draf | null>(null);
  const tunda = useRef<ReturnType<typeof setTimeout>>(undefined);
  const awal = useRef(true);

  const muat = useCallback(async () => {
    setGagalMuat(false);
    try {
      const data = await gudang.muat();
      if (data.sesi) {
        // Koneksi bisa putus setelah terkirim: pindahkan ke daftar terkirim
        if (await gudang.cek(data.sesi.id)) {
          Object.assign(data, { anak: [...data.anak, { nomor: data.sesi.id, nama: data.isian.namaLengkap }], ...isianBaru });
        } else if (Date.now() - data.sesi.startedAt > TOKEN_LIFETIME) {
          // Izin upload kedaluwarsa: isian tetap, berkas diunggah ulang
          Object.assign(data, { sesi: null, berkas: {} });
        }
      }
      setBuka(data.anak.length ? 'status' : 'isi');
      setDraf(data);
    } catch (err) {
      console.error('Draf gagal dimuat:', err);
      setGagalMuat(true);
    }
  }, [gudang]);

  useEffect(() => { muat(); }, [muat]);

  const simpan = useCallback(() => {
    clearTimeout(tunda.current);
    tunda.current = undefined;
    const data = terbaru.current;
    if (!data) return;
    gudang.simpan(data).then(
      () => { if (terbaru.current === data) setSimpanan('tersimpan'); },
      (err) => {
        console.error('Draf gagal disimpan:', err);
        setSimpanan('gagal');
      }
    );
  }, [gudang]);

  // Setiap perubahan disimpan sendiri, sesaat setelah berhenti mengetik
  useEffect(() => {
    if (!draf) return;
    terbaru.current = draf;
    if (awal.current) {
      awal.current = false;
      return;
    }
    setSimpanan('menyimpan');
    clearTimeout(tunda.current);
    tunda.current = setTimeout(simpan, 600);
  }, [draf, simpan]);

  // Jangan sampai ada yang tertinggal saat aplikasi ditutup atau pindah halaman
  useEffect(() => {
    const sisa = () => { if (tunda.current) simpan(); };
    document.addEventListener('visibilitychange', sisa);
    return () => {
      document.removeEventListener('visibilitychange', sisa);
      sisa();
    };
  }, [simpan]);

  const keluar = (
    <button type="button" onClick={onKeluar} className="mx-auto flex min-h-12 items-center gap-2 px-4 font-semibold text-gray-600">
      <Ikon nama="keluarAkun" className="size-5" />Ganti akun
    </button>
  );

  if (gagalMuat) {
    return (
      <Layar judul="Pendaftaran" kembali={kembali}>
        <p className="text-center font-semibold text-red-700">Data gagal dimuat. Periksa koneksi internet.</p>
        <Tombol onClick={muat}>Coba lagi</Tombol>
        {keluar}
      </Layar>
    );
  }
  if (!draf) return <Layar judul="Pendaftaran" kembali={kembali}><Memuat /></Layar>;

  const { isian, berkas, anak } = draf;
  const ubah = (bagian: Partial<Draf> | ((lama: Draf) => Partial<Draf>)) =>
    setDraf((lama) => (lama ? { ...lama, ...(typeof bagian === 'function' ? bagian(lama) : bagian) } : lama));
  const isi = (nama: Nama, nilai: string) => {
    setError('');
    ubah((lama) => ({ isian: { ...lama.isian, [nama]: nilai, ...(nama === 'jenjang' && nilai !== lama.isian.jenjang && { kelas: '' }) } }));
  };

  if (buka === 'status' && anak.length > 0) {
    const kini = anak.find((item) => item.nomor === pilih) ?? anak[anak.length - 1];
    const lanjutIsi = Boolean(isian.namaLengkap);
    return (
      <Layar judul="Status pendaftaran" kembali={kembali}>
        <div className="mx-auto max-w-2xl space-y-4">
          {anak.length > 1 && (
            <div role="group" aria-label="Pilih calon santri" className="flex gap-2 overflow-x-auto pb-1">
              {anak.map((item) => (
                <button
                  key={item.nomor}
                  type="button"
                  aria-pressed={item.nomor === kini.nomor}
                  onClick={() => setPilih(item.nomor)}
                  className={`min-h-12 shrink-0 rounded-full border px-5 font-semibold ${item.nomor === kini.nomor ? 'border-brand bg-brand text-white' : 'border-gray-300 bg-white'}`}
                >
                  {item.nama || item.nomor}
                </button>
              ))}
            </div>
          )}
          <Status key={kini.nomor} nomor={kini.nomor} nama={kini.nama} gudang={gudang} />
          <Tombol onClick={() => { setError(''); setBuka('isi'); }}>
            <Ikon nama={lanjutIsi ? 'pensil' : 'tambah'} className="size-5" />
            {lanjutIsi ? `Lanjutkan isian ${isian.namaLengkap}` : 'Daftarkan anak lain'}
          </Tombol>
          {keluar}
        </div>
      </Layar>
    );
  }

  const tombolStatus = anak.length > 0 && (
    <button type="button" onClick={() => setBuka('status')} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-brand-tint px-4 font-semibold text-brand">
      <Ikon nama="cari" className="size-5" />Lihat status yang sudah dikirim
    </button>
  );

  if (settings.isOpen === false) {
    return (
      <Layar judul="Pendaftaran" kembali={kembali}>
        <div className="mx-auto max-w-2xl space-y-4">
          {tombolStatus}
          <Kartu>
            <h2 className="text-subjudul font-bold">Pendaftaran sedang ditutup</h2>
            <p className="mt-1 text-gray-600">Isianmu tetap tersimpan sampai dibuka lagi.</p>
          </Kartu>
          {keluar}
        </div>
      </Layar>
    );
  }

  const di = Math.min(Math.max(draf.langkah, 0), langkah.length - 1);
  const dokumen = documentsFor({ kelas: isian.kelas, needsPayment: Boolean(settings.rekening) });
  const dokumenBerkas = dokumen.filter((item) => item.key !== 'bukti_bayar');
  const dokumenBayar = dokumen.filter((item) => item.key === 'bukti_bayar');

  const kurang = (nomor: number): string[] => {
    if (nomor < 2) {
      return (Object.entries(wajib[nomor]) as [Nama, string][])
        .filter(([nama]) => (nama === 'whatsapp' ? !normalizePhone(isian.whatsapp) : !isian[nama].trim()))
        .map(([, label]) => label)
        .concat(nomor === 0 && isian.nisn && !/^[0-9]{10}$/.test(isian.nisn) ? ['NISN harus 10 angka'] : [])
        .concat(nomor === 1 && isian.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(isian.email.trim()) ? ['Format email'] : []);
    }
    const daftar = nomor === 2 ? dokumenBerkas : nomor === 3 ? dokumenBayar : [];
    return daftar.filter((item) => item.required && !berkas[item.key]).map((item) => item.label);
  };
  // Tanpa rekening, bukti bayar boleh menyusul: jangan dicentang sebelum berkasnya beres
  const beres = (nomor: number): boolean =>
    nomor < 4 && kurang(nomor).length === 0 && (nomor !== 3 || Boolean(settings.rekening || berkas.bukti_bayar) || beres(2));
  const terisi = [0, 1, 2, 3].filter(beres).length;

  const keLangkah = (tujuan: number) => {
    setError('');
    ubah({ langkah: tujuan });
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Nomor pendaftaran diminta saat berkas pertama diunggah. Janjinya dipakai bersama supaya tidak terbit dua nomor.
  const unggah = async (type: string, file: File) => {
    let sesi = draf.sesi;
    if (!sesi) {
      mulai.current ??= gudang.mulai().then(
        ({ id, token }) => {
          const baru = { id, token, startedAt: Date.now() };
          ubah({ sesi: baru });
          return JSON.stringify(baru);
        },
        (err) => {
          mulai.current = null;
          throw err;
        }
      );
      sesi = JSON.parse(await mulai.current) as NonNullable<Draf['sesi']>;
    }
    const hasil = await gudang.unggah(sesi.id, sesi.token, type, file);
    setError('');
    ubah((lama) => ({ berkas: { ...lama.berkas, [type]: hasil } }));
  };

  const kirim = async () => {
    const belum = [0, 1, 2, 3].find((nomor) => !beres(nomor));
    if (belum !== undefined) {
      keLangkah(belum);
      setError(`Belum lengkap: ${kurang(belum).join(', ')}.`);
      return;
    }
    if (!draf.sesi) {
      keLangkah(2);
      setError('Unggah berkasnya dulu.');
      return;
    }
    if (!setuju) {
      setError('Centang pernyataan di atas dulu.');
      return;
    }
    const nomor = draf.sesi.id;
    setError('');
    setMengirim(true);
    try {
      const rapi = Object.fromEntries(Object.entries(isian).map(([key, value]) => [key, value.trim()])) as unknown as RegistrationValues;
      await gudang.kirim(nomor, { ...rapi, whatsapp: normalizePhone(isian.whatsapp)!, tahunAjaran: settings.tahunAjaran || defaultAcademicYear(), persetujuan: true });
      mulai.current = null;
      setSetuju(false);
      ubah((lama) => ({ anak: [...lama.anak, { nomor, nama: rapi.namaLengkap }], ...isianBaru }));
      setPilih(nomor);
      setBuka('status');
      window.scrollTo(0, 0);
    } catch (err) {
      console.error('Pendaftaran gagal dikirim:', err);
      setError('Pendaftaran gagal dikirim. Isianmu masih tersimpan, coba lagi.');
    }
    setMengirim(false);
  };

  const lanjut = () => {
    const belum = kurang(di);
    if (belum.length) {
      setError(`Belum lengkap: ${belum.join(', ')}.`);
      return;
    }
    keLangkah(di + 1);
  };

  const tambahNomor = async () => {
    const nomor = nomorLama.trim().toUpperCase();
    if (!registrationIdPattern.test(nomor)) return setError('Format nomor belum benar. Contoh: GCNI-27-ABCDE-FGHJK.');
    if (anak.some((item) => item.nomor === nomor)) return setBuka('status');
    try {
      if (!(await gudang.cek(nomor))) return setError('Nomor itu tidak ditemukan.');
    } catch {
      return setError('Nomor gagal dicek. Coba lagi.');
    }
    setError('');
    setNomorLama('');
    ubah((lama) => ({ anak: [...lama.anak, { nomor, nama: '' }] }));
    setPilih(nomor);
    setBuka('status');
  };

  const kotak = (nama: Nama, label: string, props?: ComponentProps<'input'>, opsional?: boolean, lebar?: boolean) => (
    <FormField label={label} name={nama} optional={opsional} wide={lebar}>
      <input id={nama} name={nama} required={!opsional} value={isian[nama]} onChange={(e) => isi(nama, e.target.value)} maxLength={100} className={`${inputClass} min-h-13`} {...props} />
    </FormField>
  );
  const panjang = (nama: Nama, label: string, maks: number, opsional?: boolean) => (
    <FormField label={label} name={nama} optional={opsional} wide>
      <textarea id={nama} name={nama} required={!opsional} rows={3} value={isian[nama]} onChange={(e) => isi(nama, e.target.value)} maxLength={maks} className={inputClass} />
    </FormField>
  );
  const chip = (nama: Nama, label: string, items: string[], lebar?: boolean) => (
    <div className={lebar ? 'sm:col-span-2' : ''}>
      <p className="mb-1.5 font-semibold text-gray-800">{label}<Wajib /></p>
      <Pilihan label={label} items={Object.fromEntries(items.map((item) => [item, item]))} nilai={isian[nama]} onPilih={(nilai) => isi(nama, nilai)} />
    </div>
  );

  const catatan = { diam: 'Isian tersimpan otomatis', menyimpan: 'Menyimpan…', tersimpan: 'Tersimpan', gagal: 'Belum tersimpan. Periksa internet.' }[simpanan];

  return (
    <Layar
      judul="Daftar santri baru"
      kembali={kembali}
      bawah={
        <>
          {di > 0 && (
            <Tombol gaya="biasa" onClick={() => keLangkah(di - 1)} disabled={mengirim} aria-label="Langkah sebelumnya" className="w-16! shrink-0">
              <Ikon nama="panah" className="size-6 rotate-180" />
            </Tombol>
          )}
          {di < 4
            ? <Tombol onClick={lanjut}>Lanjut<Ikon nama="panah" className="size-5" /></Tombol>
            : <Tombol onClick={kirim} disabled={mengirim}>{mengirim ? 'Mengirim…' : 'Kirim pendaftaran'}</Tombol>}
        </>
      }
    >
      <div className="mx-auto max-w-2xl space-y-4">
        {tombolStatus}
        <Panel className="space-y-4 px-2 py-5 lg:px-6">
          <Gambar adegan={langkah[di].adegan} />
          <Jalur kini={langkah[di].fase} />
        </Panel>

        <nav aria-label="Bagian formulir" className="grid grid-cols-5 gap-1.5">
          {langkah.map((item, i) => (
            <button
              key={item.label}
              type="button"
              aria-current={i === di ? 'step' : undefined}
              onClick={() => keLangkah(i)}
              className={`flex min-h-16 flex-col items-center justify-center gap-1 rounded-sm border text-xs font-semibold ${i === di ? 'border-brand bg-brand text-white' : beres(i) ? 'border-emerald-200 bg-sukses-lembut text-sukses-teks' : 'border-gray-200 bg-white text-gray-600'}`}
            >
              <Ikon key={String(beres(i))} nama={beres(i) && i !== di ? 'centang' : item.ikon} className={`size-5 ${beres(i) ? 'hub-lenting' : ''}`} />
              <span className="max-w-full truncate px-0.5">{item.label}</span>
            </button>
          ))}
        </nav>

        <p role="status" className={`flex items-center justify-center gap-1.5 text-ket ${simpanan === 'gagal' ? 'font-semibold text-red-700' : 'text-gray-600'}`}>
          {simpanan === 'tersimpan' && <Ikon nama="centang" className="hub-lenting size-4 text-brand" />}
          {catatan}
          {terisi > 0 && ` · ${terisi} dari 4 lengkap`}
        </p>

        <div key={di} className="hub-geser space-y-4">
          <div>
            <h2 className="text-subjudul font-bold">{langkah[di].judul}</h2>
            {di < 4 && <KetWajib />}
          </div>

          {di === 0 && (
            <Kartu>
              <div className="grid gap-5 sm:grid-cols-2">
                {chip('jenjang', 'Jenjang', ['SMP', 'SMA'])}
                {isian.jenjang ? chip('kelas', 'Masuk kelas', classOptions[isian.jenjang] ?? []) : null}
                {kotak('namaLengkap', 'Nama lengkap', { autoComplete: 'off', placeholder: 'Sesuai akta kelahiran' }, false, true)}
                {chip('jenisKelamin', 'Jenis kelamin', ['Laki-laki', 'Perempuan'], true)}
                {kotak('tempatLahir', 'Tempat lahir', { maxLength: 60 })}
                {kotak('tanggalLahir', 'Tanggal lahir', { type: 'date', min: '1995-01-01', max: today() })}
                {kotak('asalSekolah', 'Asal sekolah', { maxLength: 120 }, false, true)}
                {kotak('nisn', 'NISN', { inputMode: 'numeric', maxLength: 10, placeholder: '10 angka' }, true, true)}
                {panjang('alamat', 'Alamat rumah', 400)}
                {chip('bacaanQuran', 'Bacaan Al-Qur’an', quranOptions, true)}
                {kotak('hafalan', 'Hafalan', { maxLength: 60, placeholder: 'Contoh: 2 juz' }, true, true)}
              </div>
            </Kartu>
          )}

          {di === 1 && (
            <Kartu>
              <div className="grid gap-5 sm:grid-cols-2">
                {kotak('namaAyah', 'Nama ayah')}
                {kotak('pekerjaanAyah', 'Pekerjaan ayah', { maxLength: 60 }, true)}
                {kotak('namaIbu', 'Nama ibu')}
                {kotak('pekerjaanIbu', 'Pekerjaan ibu', { maxLength: 60 }, true)}
                {kotak('namaWali', 'Nama wali', undefined, true, true)}
                {kotak('whatsapp', 'Nomor WhatsApp', { type: 'tel', autoComplete: 'tel', maxLength: 20, placeholder: '0812 3456 7890' }, false, true)}
                {kotak('email', 'Email', { type: 'email', autoComplete: 'email', maxLength: 200, placeholder: email }, true, true)}
                {panjang('catatan', 'Catatan untuk panitia', 1000, true)}
              </div>
            </Kartu>
          )}

          {di === 2 && (
            <Kartu>
              <p className="mb-3 text-gray-600">Foto dari HP boleh, asal terbaca. JPG, PNG, atau PDF, paling besar 5 MB.</p>
              <DocumentList items={dokumenBerkas.map((item) => ({ ...item, required: Boolean(item.required) }))} files={berkas} onUpload={unggah} />
            </Kartu>
          )}

          {di === 3 && (
            <Kartu>
              <p className="text-angka">{settings.biaya || 'Rp 100.000'}</p>
              <p className="mt-2 whitespace-pre-line wrap-break-word text-gray-700">
                {settings.rekening ? `Transfer ke:\n${settings.rekening}` : 'Panitia akan mengirim nomor rekening lewat WhatsApp. Bukti pembayaran boleh menyusul.'}
              </p>
              <div className="mt-4">
                <DocumentList items={dokumenBayar.map((item) => ({ ...item, required: Boolean(item.required) }))} files={berkas} onUpload={unggah} />
              </div>
            </Kartu>
          )}

          {di === 4 && (
            <>
              {summary.map(([judul, tujuan, baris]) => (
                <Kartu key={judul}>
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold">{judul}</h3>
                    <button type="button" onClick={() => keLangkah(tujuan)} aria-label={`Ubah ${judul}`} className="min-h-12 px-3 font-semibold text-brand">Ubah</button>
                  </div>
                  <dl className="divide-y divide-gray-200">
                    {baris.map(([label, baca]) => baca(isian).trim() && (
                      <div key={label} className="py-2">
                        <dt className="text-ket text-gray-600">{label}</dt>
                        <dd className="whitespace-pre-line wrap-break-word font-semibold">{baca(isian)}</dd>
                      </div>
                    ))}
                  </dl>
                </Kartu>
              ))}
              <label className="flex cursor-pointer items-start gap-3 rounded-md bg-brand-tint p-4">
                <input type="checkbox" checked={setuju} onChange={(e) => { setSetuju(e.target.checked); setError(''); }} className="accent-emerald-700" />
                <span>Saya orang tua atau wali calon santri. Data di atas benar, dan saya mengizinkan GCNI menyimpan data serta berkas ini untuk pendaftaran.<Wajib /></span>
              </label>
            </>
          )}
        </div>

        {error && <p role="alert" className="hub-masuk rounded-sm bg-bahaya-lembut px-4 py-3 font-semibold text-bahaya-teks">{error}</p>}

        {di === 0 && (
          <details className="rounded-md border border-gray-200 bg-white px-4">
            <summary className="flex min-h-13 cursor-pointer items-center font-semibold text-gray-700">Sudah punya nomor pendaftaran?</summary>
            <div className="space-y-3 pb-4">
              <input aria-label="Nomor pendaftaran" value={nomorLama} onChange={(e) => setNomorLama(e.target.value)} placeholder="GCNI-27-ABCDE-FGHJK" autoCapitalize="characters" autoComplete="off" className={`${inputClass} min-h-13`} />
              <Tombol gaya="biasa" onClick={tambahNomor} disabled={!nomorLama.trim()}>Lihat statusnya</Tombol>
            </div>
          </details>
        )}

        <p className="wrap-break-word text-center text-ket text-gray-600">
          Masuk sebagai {email}. Orang tua santri atau pengajar? Minta sekolah mendaftarkan email ini.
        </p>
        {keluar}
      </div>
    </Layar>
  );
};

export default Pendaftar;
