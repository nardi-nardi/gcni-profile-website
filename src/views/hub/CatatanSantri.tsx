'use client';

import { useState, type FormEvent, type ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LoadError, inputClass } from '../../components/admin/ui';
import { useAdminUI } from '../../components/admin/useAdminUI';
import FormSetoran from '../../hub/FormSetoran';
import { useHub } from '../../hub/HubContext';
import { Bulat, Daftar, Foto, Kolom, Kosong, Layar, Memuat, PilihBaris, Tahap, TandaNilai, TidakAda, Tombol, tombolClass, useLangkah, type Nada } from '../../hub/bagian';
import { Ikon, type NamaIkon } from '../../hub/gambar/Ikon';
import { CincinJuz, Panel } from '../../hub/gambar/Grafik';
import { KotakJuz } from '../../hub/gambar/KotakJuz';
import { useAksi, useRekaman } from '../../hub/hooks';
import { jumlahJuz, juzSantri, tulisBacaan } from '../../hub/quran';
import {
  bisaMencatat, geserHari, hariIni, labelAbsensi, labelCatatan, labelSetoran, tulisLengkap, tulisTanggal, type Absensi, type Catatan, type Jenis, type Santri
} from '../../hub/types';

const SEKALI_TAMPIL = 10;
const warnaHari = { hadir: 'bg-sukses text-sukses-teks', izin: 'bg-info text-info-teks', sakit: 'bg-tunggu text-tunggu-teks', alpa: 'bg-bahaya text-white' };
const nadaCatatan = { prestasi: 'hijau', pelanggaran: 'merah', kesehatan: 'kuning' } as const;

/** Layar satu santri. `khususPencatat` untuk layar yang hanya dipakai ustadz dan admin, `guru` untuk layar yang juga dibuka guru. */
export const LayarSantri = ({ id, judul, induk, khususPencatat, guru, utama, children }: {
  id: string;
  judul: string;
  induk?: string;
  khususPencatat?: boolean;
  guru?: boolean;
  utama?: ReactNode;
  children: (santri: Santri, mencatat: boolean) => ReactNode;
}) => {
  const { santri: semua, peran } = useHub();
  const santri = semua.find((item) => item.id === id);
  const mencatat = bisaMencatat(peran);
  if (!santri || (khususPencatat && !mencatat) || (peran === 'guru' && !guru)) return <TidakAda judul="Santri tidak ditemukan" />;
  return <Layar judul={judul} kembali={induk ?? (mencatat ? `/hub/santri/${id}` : '/hub')} utama={utama}>{children(santri, mencatat)}</Layar>;
};

export const TombolHapus = ({ jenis, santriId, id, nama }: { jenis: Jenis; santriId: string; id: string; nama: string }) => {
  const { store } = useHub();
  const { confirm } = useAdminUI();
  const { sibuk, jalankan } = useAksi();
  const hapus = async () => {
    if (!(await confirm({ title: `Hapus ${nama}?`, body: 'Tidak bisa dikembalikan.', action: 'Hapus', danger: true }))) return;
    await jalankan('Sudah dihapus.', () => store.hapus(jenis, santriId, id));
  };
  return (
    <button type="button" aria-label={`Hapus ${nama}`} disabled={sibuk} onClick={hapus} className="-mr-2 flex size-12 shrink-0 items-center justify-center rounded-full text-gray-500 hover:bg-red-50 hover:text-red-700 active:bg-red-50 disabled:opacity-40">
      <Ikon nama="hapus" className="size-5" />
    </button>
  );
};

export const Catat = ({ ikon, nada, judul, ket, tanda, hapus }: { ikon: NamaIkon; nada: Nada; judul: string; ket: ReactNode; tanda?: ReactNode; hapus?: ReactNode }) => (
  <li className="flex min-h-16 items-center gap-3 px-4 py-3">
    <Bulat ikon={ikon} nada={nada} />
    <div className="min-w-0 flex-1">
      <p className="whitespace-pre-line wrap-break-word font-semibold">{judul}</p>
      <p className="wrap-break-word text-ket text-gray-600">{ket}</p>
    </div>
    {tanda}
    {hapus}
  </li>
);

/* Hafalan */

const IsiHafalan = ({ santri, mencatat }: { santri: Santri; mencatat: boolean }) => {
  const [tampil, setTampil] = useState(SEKALI_TAMPIL);
  const { data, gagal, ulang } = useRekaman('setoran', santri, null);
  if (gagal) return <LoadError onRetry={ulang} />;
  if (!data) return <Memuat />;
  return (
    <Kolom
      utama={<>
      <Panel className="p-6 lg:p-10">
        <CincinJuz juz={juzSantri(santri, data)}>
          <strong className="text-angka">{jumlahJuz(santri, data)}</strong>
          <span className="mt-1 text-emerald-100">dari 30 juz</span>
        </CincinJuz>
      </Panel>
      <section className="rounded-md border border-gray-200 bg-white p-4 lg:p-6">
        <KotakJuz juz={juzSantri(santri, data)} />
      </section>
      </>}
      samping={<>
      {data.length > 0 && (
        <Daftar judul="Setoran">
          {data.slice(0, tampil).map((item) => (
            <Catat
              key={item.id}
              ikon={item.jenis}
              nada="hijau"
              judul={tulisBacaan(item)}
              ket={[tulisTanggal(item.tanggal), item.jenis === 'murojaah' && labelSetoran.murojaah, item.catatan].filter(Boolean).join(', ')}
              tanda={<TandaNilai nilai={item.nilai} />}
              hapus={mencatat && <TombolHapus jenis="setoran" santriId={santri.id} id={item.id} nama="setoran ini" />}
            />
          ))}
        </Daftar>
      )}
      {data.length > tampil && <Tombol gaya="biasa" onClick={() => setTampil(tampil + SEKALI_TAMPIL)}>Lihat lagi</Tombol>}
      </>}
    />
  );
};

export const Hafalan = ({ id }: { id: string }) => (
  <LayarSantri id={id} judul="Hafalan">{(santri, mencatat) => <IsiHafalan santri={santri} mencatat={mencatat} />}</LayarSantri>
);

/* Kehadiran */

const IsiKehadiran = ({ santri }: { santri: Santri }) => {
  const { data, gagal, ulang } = useRekaman('absensi', santri, 40);
  if (gagal) return <LoadError onRetry={ulang} />;
  if (!data) return <Memuat />;
  const bulan = data.filter((item) => item.tanggal.startsWith(hariIni().slice(0, 7)));
  const hari = hariIni();
  const awal = `${hari.slice(0, 7)}-01`;
  // Kalender dimulai hari Senin
  const kosong = (new Date(awal).getUTCDay() + 6) % 7;
  const jumlahHari = new Date(Date.UTC(Number(hari.slice(0, 4)), Number(hari.slice(5, 7)), 0)).getUTCDate();

  return (
    <Kolom
      utama={
        <section className="rounded-md border border-gray-200 bg-white p-4 lg:p-6">
          <h2 className="mb-4 text-center text-subjudul">{new Date(`${hari}T00:00`).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}</h2>
          <ol className="grid grid-cols-7 gap-1.5 text-center lg:gap-2">
            {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((nama) => <li key={nama} aria-hidden="true" className="pb-1 text-ket text-gray-600">{nama}</li>)}
            {Array.from({ length: jumlahHari }, (_, i) => geserHari(awal, i)).map((tanggal, i) => {
              const status = bulan.find((item) => item.tanggal === tanggal)?.status;
              return (
                <li
                  key={tanggal}
                  aria-label={`${tulisLengkap(tanggal)}: ${status ? labelAbsensi[status] : 'belum dicatat'}`}
                  style={i === 0 ? { gridColumnStart: kosong + 1 } : undefined}
                  className={`flex aspect-square items-center justify-center rounded-xl font-semibold lg:aspect-[4/3] lg:text-subjudul ${status ? warnaHari[status] : 'text-gray-500'} ${tanggal === hari ? 'ring-2 ring-gray-900 ring-offset-2' : ''}`}
                >
                  {i + 1}
                </li>
              );
            })}
          </ol>
        </section>
      }
      samping={
        <dl className="grid grid-cols-2 gap-4">
          {(Object.keys(labelAbsensi) as Absensi['status'][]).map((status) => (
            <div key={status} className="flex flex-col rounded-md border border-gray-200 bg-white p-4 lg:p-6">
              <dt className="flex items-center gap-2 text-gray-700"><span aria-hidden="true" className={`size-3 rounded-full ${warnaHari[status]}`} />{labelAbsensi[status]}</dt>
              <dd className="mt-2 text-angka">{bulan.filter((item) => item.status === status).length}</dd>
            </div>
          ))}
        </dl>
      }
    />
  );
};

export const Kehadiran = ({ id }: { id: string }) => <LayarSantri id={id} judul="Kehadiran">{(santri) => <IsiKehadiran santri={santri} />}</LayarSantri>;

/* Catat setoran */

const IsiSetoranBaru = ({ santri }: { santri: Santri }) => {
  const { store, peran } = useHub();
  const { sibuk, jalankan } = useAksi();
  const router = useRouter();
  const [tersimpan, setTersimpan] = useState(false);
  const { data, gagal, ulang } = useRekaman('setoran', santri, 10);
  if (gagal) return <LoadError onRetry={ulang} />;
  if (!data) return <Memuat />;
  return (
    <FormSetoran
      riwayat={data}
      sibuk={sibuk || tersimpan}
      onSimpan={async (isi) => {
        if (!(await jalankan(`${santri.nama}: ${tulisBacaan(isi)}`, () => store.tambah('setoran', santri.id, isi)))) return;
        setTersimpan(true);
        // Ustadz langsung kembali ke daftar untuk santri berikutnya
        router.replace(peran === 'ustadz' ? '/hub' : `/hub/santri/${santri.id}`);
      }}
    />
  );
};

export const SetoranBaru = ({ id }: { id: string }) => (
  <LayarSantri id={id} judul="Catat setoran" khususPencatat>
    {(santri) => (
      <>
        <div className="flex items-center gap-3"><Foto nama={santri.nama} foto={santri.foto} /><p className="text-subjudul">{santri.nama}</p></div>
        <IsiSetoranBaru santri={santri} />
      </>
    )}
  </LayarSantri>
);

/* Catatan */

const IsiCatatan = ({ santri }: { santri: Santri }) => {
  const { data, gagal, ulang } = useRekaman('catatan', santri, 30);
  if (gagal) return <LoadError onRetry={ulang} />;
  if (!data) return <Memuat />;
  return (
    <>
      {data.length === 0 ? <Kosong>Belum ada catatan</Kosong> : (
        <Daftar>
          {data.map((item) => (
            <Catat
              key={item.id}
              ikon={item.jenis}
              nada={nadaCatatan[item.jenis]}
              judul={item.isi}
              ket={`${tulisTanggal(item.tanggal)}, ${item.dibagikan ? 'dilihat orang tua' : 'hanya pondok'}`}
              hapus={<TombolHapus jenis="catatan" santriId={santri.id} id={item.id} nama="catatan ini" />}
            />
          ))}
        </Daftar>
      )}
    </>
  );
};

export const DaftarCatatan = ({ id }: { id: string }) => <LayarSantri id={id} judul="Catatan" khususPencatat utama={<Link href={`/hub/santri/${id}/catatan/baru`} className={tombolClass()}>Tambah catatan</Link>}>{(santri) => <IsiCatatan santri={santri} />}</LayarSantri>;

const pertanyaan = ['Catatan apa?', 'Tulis catatannya', 'Siapa yang boleh lihat?'];

export const CatatanBaru = ({ id }: { id: string }) => {
  const { store, santri: semua, peran } = useHub();
  const { sibuk, jalankan } = useAksi();
  const router = useRouter();
  const [jenis, setJenis] = useState<Catatan['jenis']>();
  const [isi, setIsi] = useState('');
  const [tersimpan, setTersimpan] = useState(false);
  const { langkah, lanjut, mundur } = useLangkah(!jenis ? 1 : !isi.trim() ? 2 : 3);
  const santri = semua.find((item) => item.id === id);
  if (!santri || !bisaMencatat(peran)) return <TidakAda judul="Santri tidak ditemukan" />;
  const induk = `/hub/santri/${id}/catatan`;

  const simpan = async (dibagikan: boolean) => {
    if (!jenis || sibuk || tersimpan) return;
    if (!(await jalankan('Tersimpan.', () => store.tambah('catatan', id, { jenis, isi: isi.trim(), dibagikan, tanggal: hariIni() })))) return;
    setTersimpan(true);
    router.replace(induk);
  };

  return (
    <Layar judul="Tambah catatan" kembali={induk} onKembali={mundur}>
      <Tahap langkah={langkah} jumlah={3} tanya={pertanyaan[langkah - 1]}>
      {langkah === 1 && (
        <PilihBaris
          items={(Object.keys(labelCatatan) as Catatan['jenis'][]).map((nilai) => ({ nilai, judul: labelCatatan[nilai], depan: <Bulat ikon={nilai} nada={nadaCatatan[nilai]} /> }))}
          dipilih={jenis}
          onPilih={(nilai) => { setJenis(nilai); lanjut(); }}
        />
      )}
      {langkah === 2 && (
        <form onSubmit={(e: FormEvent) => { e.preventDefault(); lanjut(); }} className="space-y-4">
          <textarea autoFocus aria-label="Isi catatan" rows={5} maxLength={1000} value={isi} onChange={(e) => setIsi(e.target.value)} className={inputClass} />
          <Tombol type="submit" disabled={!isi.trim()}>Lanjut</Tombol>
        </form>
      )}
      {langkah === 3 && (
        <div className="space-y-3">
          <Tombol disabled={sibuk || tersimpan} onClick={() => simpan(true)}>{jenis === 'prestasi' ? 'Orang tua dan santri' : 'Orang tua'}</Tombol>
          <Tombol gaya="biasa" disabled={sibuk || tersimpan} onClick={() => simpan(false)}>Hanya pondok</Tombol>
        </div>
      )}
      </Tahap>
    </Layar>
  );
};
