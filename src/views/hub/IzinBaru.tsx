'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Field, LoadError, Loading, inputClass } from '../../components/admin/ui';
import { useHub } from '../../hub/HubContext';
import { Baris, Daftar, Foto, Layar, PilihAtauTulis, PilihBaris, Pilihan, Tanya, TidakAda, Tombol, tombolClass, useLangkah } from '../../hub/bagian';
import { BintangSelesai } from '../../hub/gambar/Grafik';
import { useAksi } from '../../hub/hooks';
import { geserHari, hariIni, izinAktif, labelJenisIzin, tulisKelas, tulisLengkap, type DataIzin, type Izin } from '../../hub/types';

const ALASAN = ['Acara keluarga', 'Berobat', 'Keperluan'];
const PENJEMPUT = ['Ayah', 'Ibu', 'Kakak'];
const TANPA_PENJEMPUT = 'Tidak dijemput';

const pertanyaan = { anak: 'Untuk siapa?', jenis: 'Izin apa?', berangkat: 'Kapan berangkat?', kembali: 'Kapan kembali?', alasan: 'Alasannya apa?', penjemput: 'Siapa yang menjemput?', cek: 'Sudah benar?' };
type Langkah = keyof typeof pertanyaan;

const PilihTanggal = ({ id, label, pilihan, minimal, nilai, onUbah, onLanjut }: {
  id: string;
  label: string;
  pilihan: Record<string, string>;
  minimal: string;
  nilai: string;
  onUbah: (tanggal: string) => void;
  onLanjut: () => void;
}) => (
  <div className="space-y-5">
    <Pilihan label={label} items={pilihan} nilai={nilai} onPilih={onUbah} />
    <Field label="Atau pilih tanggal" htmlFor={id}>
      <input id={id} type="date" min={minimal} value={nilai} onChange={(e) => onUbah(e.target.value)} className={`${inputClass} min-h-13`} />
    </Field>
    <p aria-live="polite" className="text-center text-lg font-semibold">{nilai >= minimal ? tulisLengkap(nilai) : 'Pilih tanggal yang benar'}</p>
    <Tombol disabled={nilai < minimal} onClick={onLanjut}>Lanjut</Tombol>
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
        <div className="flex flex-col items-center gap-4 pt-12 text-center">
          <BintangSelesai />
          <h2 className="text-2xl font-bold">Izin terkirim</h2>
          <p className="mb-4 text-lg text-gray-600">Tunggu jawaban ustadz.</p>
          <Link href="/hub/izin" replace className={tombolClass()}>Selesai</Link>
        </div>
      </Layar>
    );
  }
  if (bebas.length === 0) return <TidakAda judul="Masih ada izin yang berjalan" />;

  const kirim = async () => {
    if (!santri || !jenis || penjemput === null) return;
    if (await jalankan('Izin terkirim.', () => store.ajukanIzin(santri, { jenis, tanggal, kembali, alasan, penjemput }))) setTerkirim(true);
  };

  const besok = geserHari(hariIni(), 1);

  return (
    <Layar judul="Ajukan izin" kembali="/hub/izin" onKembali={mundur}>
      <Tanya langkah={langkah} jumlah={urutan.length}>{pertanyaan[kini]}</Tanya>
      <div key={kini} className="hub-masuk">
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
            onLanjut={lanjut}
          />
        )}
        {kini === 'kembali' && (
          <PilihTanggal
            id="izin-kembali" label="Kembali" minimal={tanggal} nilai={kembali}
            pilihan={{ [tanggal]: 'Hari itu juga', [geserHari(tanggal, 1)]: '1 hari', [geserHari(tanggal, 2)]: '2 hari' }}
            onUbah={setKembali}
            onLanjut={lanjut}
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
          <div className="space-y-5">
            <Daftar>
              <Baris depan={<Foto nama={santri.nama} foto={santri.foto} />} judul={santri.nama} ket={`Izin ${labelJenisIzin[jenis].toLowerCase()}`} />
              <Baris ikon="kalender" judul={tulisLengkap(tanggal)} ket="Berangkat" />
              <Baris ikon="pondok" judul={tulisLengkap(kembali)} ket="Kembali" />
              <Baris ikon="surat" judul={alasan} ket="Alasan" />
              <Baris ikon="jemput" judul={penjemput || TANPA_PENJEMPUT} ket="Penjemput" />
            </Daftar>
            <Tombol disabled={sibuk} onClick={kirim}>{sibuk ? 'Mengirim…' : 'Kirim'}</Tombol>
          </div>
        )}
      </div>
    </Layar>
  );
};

const IzinBaru = () => {
  const { izin, izinGagal, peran, muatUlang } = useHub();
  if (peran !== 'wali') return <TidakAda judul="Izin diajukan oleh orang tua" />;
  if (izinGagal) return <Layar judul="Ajukan izin" kembali="/hub/izin"><LoadError onRetry={muatUlang} /></Layar>;
  if (!izin) return <Layar judul="Ajukan izin" kembali="/hub/izin"><Loading /></Layar>;
  return <Form izin={izin} />;
};

export default IzinBaru;
