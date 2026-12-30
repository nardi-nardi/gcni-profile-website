'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Field, LoadError, inputClass } from '../../components/admin/ui';
import { useHub } from '../../hub/HubContext';
import { Baris, Daftar, Foto, Layar, Memuat, PilihAtauTulis, PilihBaris, Pilihan, Tahap, TidakAda, Tombol, tombolClass, useLangkah } from '../../hub/bagian';
import { BintangSelesai } from '../../hub/gambar/Grafik';
import { useAksi } from '../../hub/hooks';
import { geserHari, hariIni, izinAktif, labelJenisIzin, tulisKelas, tulisLengkap, type DataIzin, type Izin } from '../../hub/types';

const ALASAN = ['Acara keluarga', 'Berobat', 'Keperluan'];
const PENJEMPUT = ['Ayah', 'Ibu', 'Kakak'];
const TANPA_PENJEMPUT = 'Tidak dijemput';

const pertanyaan = { anak: 'Untuk siapa?', jenis: 'Izin apa?', berangkat: 'Kapan berangkat?', kembali: 'Kapan kembali?', alasan: 'Alasannya apa?', penjemput: 'Siapa yang menjemput?', cek: 'Sudah benar?' };
type Langkah = keyof typeof pertanyaan;

const PilihTanggal = ({ id, label, pilihan, minimal, nilai, onUbah }: {
  id: string;
  label: string;
  pilihan: Record<string, string>;
  minimal: string;
  nilai: string;
  onUbah: (tanggal: string) => void;
}) => (
  <div className="space-y-6">
    <Pilihan label={label} items={pilihan} nilai={nilai} onPilih={onUbah} />
    <Field label="Atau pilih tanggal" htmlFor={id}>
      <input id={id} type="date" min={minimal} value={nilai} onChange={(e) => onUbah(e.target.value)} className={`${inputClass} min-h-13`} />
    </Field>
    <p aria-live="polite" className="rounded-md bg-brand-tint px-4 py-6 text-center text-judul text-brand">{nilai >= minimal ? tulisLengkap(nilai) : 'Pilih tanggal yang benar'}</p>
  </div>
);

const Form = ({ izin }: { izin: Izin[] }) => {
  const { store, santri: semua } = useHub();
  const { sibuk, jalankan } = useAksi();
  const diminta = useSearchParams().get('santri');
  // Dihitung sekali, karena izin yang baru dikirim langsung ikut masuk daftar berjalan
  const [bebas] = useState(() => semua.filter((item) => !izin.some((i) => i.santriId === item.id && izinAktif(i))));
  const [awal] = useState(() => bebas.find((item) => item.id === diminta) ?? (semua.length === 1 ? bebas[0] : undefined));
  const [santri, setSantri] = useState(awal);
  const [jenis, setJenis] = useState<DataIzin['jenis']>();
  const [tanggal, setTanggal] = useState(hariIni);
  const [kembali, setKembali] = useState(hariIni);
  const [alasan, setAlasan] = useState('');
  const [penjemput, setPenjemput] = useState<string | null>(null);
  const [terkirim, setTerkirim] = useState(false);

  const urutan: { nama: Langkah; siap: boolean }[] = [
    ...(awal ? [] : [{ nama: 'anak' as const, siap: Boolean(santri) }]),
    { nama: 'jenis', siap: Boolean(jenis) },
    { nama: 'berangkat', siap: tanggal >= hariIni() },
    { nama: 'kembali', siap: kembali >= tanggal },
    { nama: 'alasan', siap: Boolean(alasan) },
    { nama: 'penjemput', siap: penjemput !== null && (jenis === 'keluar' || penjemput !== '') },
    { nama: 'cek', siap: false }
  ];
  const { langkah, lanjut, mundur } = useLangkah(urutan.findIndex((item) => !item.siap) + 1);
  const kini = urutan[langkah - 1].nama;

  if (terkirim) {
    return (
      <Layar judul="Izin" kembali="/hub/izin">
        <div className="mx-auto flex max-w-sm flex-col items-center gap-4 pt-12 text-center lg:pt-20">
          <BintangSelesai />
          <h2 className="text-judul">Izin terkirim</h2>
          <p className="mb-4 text-subjudul font-normal! text-gray-600">Tunggu jawaban ustadz.</p>
          <Link href="/hub/izin" replace className={tombolClass()}>Selesai</Link>
        </div>
      </Layar>
    );
  }
  if (bebas.length === 0) return <TidakAda judul="Masih ada izin yang berjalan" />;

  const kirim = async () => {
    if (!santri || !jenis || penjemput === null) return;
    if (await jalankan('', () => store.ajukanIzin(santri, { jenis, tanggal, kembali, alasan, penjemput }))) setTerkirim(true);
  };

  const besok = geserHari(hariIni(), 1);

  return (
    <Layar
      judul="Ajukan izin"
      kembali="/hub/izin"
      onKembali={mundur}
      bawah={
        kini === 'cek' ? <Tombol disabled={sibuk} onClick={kirim}>{sibuk ? 'Mengirim…' : 'Kirim'}</Tombol>
        : (kini === 'berangkat' || kini === 'kembali') && <Tombol disabled={!urutan[langkah - 1].siap} onClick={lanjut}>Lanjut</Tombol>
      }
    >
      <Tahap langkah={langkah} jumlah={urutan.length} tanya={pertanyaan[kini]}>
        {kini === 'anak' && (
          <PilihBaris
            items={bebas.map((item) => ({ nilai: item.id, judul: item.nama, ket: tulisKelas(item.kelas), depan: <Foto nama={item.nama} foto={item.foto} /> }))}
            dipilih={santri?.id}
            onPilih={(id) => { setSantri(bebas.find((item) => item.id === id)); lanjut(); }}
          />
        )}
        {kini === 'jenis' && (
          <PilihBaris
            items={[{ nilai: 'pulang', judul: 'Pulang', ket: 'Pulang ke rumah' }, { nilai: 'keluar', judul: 'Keluar', ket: 'Keluar sebentar dari pondok' }]}
            dipilih={jenis}
            onPilih={(nilai) => {
              setJenis(nilai);
              if (nilai === 'pulang' && penjemput === '') setPenjemput(null);
              lanjut();
            }}
          />
        )}
        {kini === 'berangkat' && (
          <PilihTanggal
            id="izin-berangkat" label="Berangkat" minimal={hariIni()} nilai={tanggal}
            pilihan={{ [hariIni()]: 'Hari ini', [besok]: 'Besok' }}
            onUbah={(baru) => { setTanggal(baru); if (kembali < baru) setKembali(baru); }}
          />
        )}
        {kini === 'kembali' && (
          <PilihTanggal
            id="izin-kembali" label="Kembali" minimal={tanggal} nilai={kembali}
            pilihan={{ [tanggal]: 'Hari itu juga', [geserHari(tanggal, 1)]: '1 hari', [geserHari(tanggal, 2)]: '2 hari' }}
            onUbah={setKembali}
          />
        )}
        {kini === 'alasan' && <PilihAtauTulis items={ALASAN} nilai={alasan} label="Tulis alasan" maks={200} onPilih={(teks) => { setAlasan(teks); lanjut(); }} />}
        {kini === 'penjemput' && (
          <PilihAtauTulis
            items={jenis === 'keluar' ? [...PENJEMPUT, TANPA_PENJEMPUT] : PENJEMPUT}
            nilai={penjemput === '' ? TANPA_PENJEMPUT : penjemput}
            label="Nama penjemput"
            maks={100}
            onPilih={(teks) => { setPenjemput(teks === TANPA_PENJEMPUT ? '' : teks); lanjut(); }}
          />
        )}
        {kini === 'cek' && santri && jenis && (
          <Daftar>
            <Baris depan={<Foto nama={santri.nama} foto={santri.foto} />} judul={santri.nama} ket={`Izin ${labelJenisIzin[jenis].toLowerCase()}`} />
            <Baris ikon="kalender" judul={tulisLengkap(tanggal)} ket="Berangkat" />
            <Baris ikon="pondok" judul={tulisLengkap(kembali)} ket="Kembali" />
            <Baris ikon="surat" judul={alasan} ket="Alasan" />
            <Baris ikon="jemput" judul={penjemput || TANPA_PENJEMPUT} ket="Penjemput" />
          </Daftar>
        )}
      </Tahap>
    </Layar>
  );
};

const IzinBaru = () => {
  const { izin, izinGagal, peran, santri, muatUlang } = useHub();
  if (peran !== 'wali') return <TidakAda judul="Izin diajukan oleh orang tua" />;
  if (santri.length === 0) return <TidakAda judul="Belum ada santri" />;
  if (izinGagal) return <Layar judul="Ajukan izin" kembali="/hub/izin"><LoadError onRetry={muatUlang} /></Layar>;
  if (!izin) return <Layar judul="Ajukan izin" kembali="/hub/izin"><Memuat /></Layar>;
  return <Form izin={izin} />;
};

export default IzinBaru;
