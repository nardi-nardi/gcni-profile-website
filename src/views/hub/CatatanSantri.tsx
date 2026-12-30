'use client';

import { useState, type FormEvent, type ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LoadError, Loading, inputClass } from '../../components/admin/ui';
import { useAdminUI } from '../../components/admin/useAdminUI';
import FormSetoran from '../../hub/FormSetoran';
import { useHub } from '../../hub/HubContext';
import { Bulat, Daftar, Kosong, Layar, PilihBaris, Tanda, TandaNilai, Tanya, TidakAda, Tombol, nadaAbsen, tombolClass, useLangkah } from '../../hub/bagian';
import { Ikon, type NamaIkon } from '../../hub/gambar/Ikon';
import { CincinJuz, Panel } from '../../hub/gambar/Grafik';
import { KotakJuz } from '../../hub/gambar/KotakJuz';
import { useAksi, useRekaman } from '../../hub/hooks';
import { jumlahJuz, juzSantri, tulisBacaan } from '../../hub/quran';
import {
  bisaMencatat, hariIni, labelAbsensi, labelCatatan, labelSetoran, tulisLengkap, tulisTanggal, type Absensi, type Catatan, type Jenis, type Santri
} from '../../hub/types';

const SEKALI_TAMPIL = 10;
const nadaCatatan = { prestasi: 'hijau', pelanggaran: 'merah', kesehatan: 'kuning' } as const;

/** Layar satu santri. `khususPencatat` untuk layar yang hanya dipakai ustadz dan admin. */
const LayarSantri = ({ id, judul, induk, khususPencatat, children }: {
  id: string;
  judul: string;
  induk?: string;
  khususPencatat?: boolean;
  children: (santri: Santri, mencatat: boolean) => ReactNode;
}) => {
  const { santri: semua, peran } = useHub();
  const santri = semua.find((item) => item.id === id);
  const mencatat = bisaMencatat(peran);
  if (!santri || (khususPencatat && !mencatat)) return <TidakAda judul="Santri tidak ditemukan" />;
  return <Layar judul={judul} kembali={induk ?? (mencatat ? `/hub/santri/${id}` : '/hub')}>{children(santri, mencatat)}</Layar>;
};

const TombolHapus = ({ jenis, santriId, id, nama }: { jenis: Jenis; santriId: string; id: string; nama: string }) => {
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

const Catat = ({ ikon, nada, judul, ket, tanda, hapus }: { ikon: NamaIkon; nada: 'hijau' | 'kuning' | 'merah'; judul: string; ket: ReactNode; tanda?: ReactNode; hapus?: ReactNode }) => (
  <li className="flex min-h-16 items-center gap-3 px-4 py-3">
    <Bulat ikon={ikon} nada={nada} />
    <div className="min-w-0 flex-1">
      <p className="whitespace-pre-line wrap-break-word font-semibold">{judul}</p>
      <p className="wrap-break-word text-[15px] text-gray-600">{ket}</p>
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
  if (!data) return <Loading />;
  return (
    <>
      <Panel className="p-6">
        <CincinJuz juz={juzSantri(santri, data)}>
          <strong className="text-6xl">{jumlahJuz(santri, data)}</strong>
          <span className="mt-1 text-lg text-emerald-100">dari 30 juz</span>
        </CincinJuz>
      </Panel>
      <section className="rounded-md border border-gray-200 bg-white p-4">
        <KotakJuz juz={juzSantri(santri, data)} />
      </section>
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
    </>
  );
};

export const Hafalan = ({ id }: { id: string }) => (
  <LayarSantri id={id} judul="Hafalan">{(santri, mencatat) => <IsiHafalan santri={santri} mencatat={mencatat} />}</LayarSantri>
);

/* Kehadiran */

const IsiKehadiran = ({ santri }: { santri: Santri }) => {
  const { data, gagal, ulang } = useRekaman('absensi', santri, 40);
  if (gagal) return <LoadError onRetry={ulang} />;
  if (!data) return <Loading />;
  const bulan = data.filter((item) => item.tanggal.startsWith(hariIni().slice(0, 7)));
  return (
    <>
      <section>
        <h2 className="mb-2 px-1 font-semibold text-gray-600">Bulan ini</h2>
        <dl className="grid grid-cols-4 divide-x divide-gray-200 rounded-md border border-gray-200 bg-white py-4 text-center">
          {(Object.keys(labelAbsensi) as Absensi['status'][]).map((status) => (
            <div key={status} className="flex flex-col">
              <dt className="order-last text-gray-600">{labelAbsensi[status]}</dt>
              <dd className="text-2xl font-bold">{bulan.filter((item) => item.status === status).length}</dd>
            </div>
          ))}
        </dl>
      </section>
      {data.length === 0 ? <Kosong>Belum ada catatan kehadiran</Kosong> : (
        <Daftar>
          {data.map((item) => (
            <li key={item.id} className="flex min-h-14 items-center justify-between gap-3 px-4 py-2">
              <span>{tulisLengkap(item.tanggal)}</span>
              <Tanda nada={nadaAbsen[item.status]}>{labelAbsensi[item.status]}</Tanda>
            </li>
          ))}
        </Daftar>
      )}
    </>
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
  if (!data) return <Loading />;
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
        <p className="text-lg font-semibold">{santri.nama}</p>
        <IsiSetoranBaru santri={santri} />
      </>
    )}
  </LayarSantri>
);

/* Catatan */

const IsiCatatan = ({ santri }: { santri: Santri }) => {
  const { data, gagal, ulang } = useRekaman('catatan', santri, 30);
  if (gagal) return <LoadError onRetry={ulang} />;
  if (!data) return <Loading />;
  return (
    <>
      <Link href={`/hub/santri/${santri.id}/catatan/baru`} className={tombolClass()}>Tambah catatan</Link>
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

export const DaftarCatatan = ({ id }: { id: string }) => <LayarSantri id={id} judul="Catatan" khususPencatat>{(santri) => <IsiCatatan santri={santri} />}</LayarSantri>;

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
      <Tanya langkah={langkah} jumlah={3}>{pertanyaan[langkah - 1]}</Tanya>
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
    </Layar>
  );
};
