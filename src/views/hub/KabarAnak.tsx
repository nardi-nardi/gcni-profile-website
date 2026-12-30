'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { LoadError, Loading } from '../../components/admin/ui';
import { useHub } from '../../hub/HubContext';
import { Baris, Bulat, Daftar, Foto, Kosong, Layar, Tanda, TandaIzin, TidakAda, Tombol, tombolClass, type Nada } from '../../hub/bagian';
import { Panel } from '../../hub/gambar/Grafik';
import { Ikon } from '../../hub/gambar/Ikon';
import { useRekaman } from '../../hub/hooks';
import { keadaanAnak, susunKabar, type Kabar, type Keadaan } from '../../hub/kabar';
import { jumlahJuz } from '../../hub/quran';
import { geserHari, hariIni, izinAktif, labelAbsensi, labelJenisIzin, namaPendek, tulisHari, tulisJam, tulisKelas, tulisTanggal, type Santri } from '../../hub/types';

const SEKALI_TAMPIL = 15;
const nadaKeadaan: Record<Keadaan, Nada> = { hadir: 'hijau', keluar: 'kuning', izin: 'kuning', sakit: 'kuning', alpa: 'merah', belum: 'abu' };

const cincin: Record<Nada, string> = { hijau: 'ring-emerald-300', kuning: 'ring-yellow-400', merah: 'ring-red-400', abu: 'ring-white/40' };
const bulatHari = { hadir: 'bg-emerald-300 text-emerald-950', izin: 'bg-yellow-400 text-gray-900', sakit: 'bg-yellow-400 text-gray-900', alpa: 'bg-red-600 text-white' };

const useKabar = (santri: Santri) => {
  const { izin: semuaIzin } = useHub();
  const setoran = useRekaman('setoran', santri, null);
  const absensi = useRekaman('absensi', santri, 40);
  const catatan = useRekaman('catatan', santri, 30);
  const izin = useMemo(() => (semuaIzin ?? []).filter((item) => item.santriId === santri.id), [semuaIzin, santri.id]);
  const kabar = useMemo(() => susunKabar(setoran.data ?? [], absensi.data ?? [], catatan.data ?? [], izin), [setoran.data, absensi.data, catatan.data, izin]);
  const semua = [setoran, absensi, catatan];
  return {
    izin, kabar, setoran: setoran.data, absensi: absensi.data,
    siap: semua.every((item) => item.data),
    gagal: semua.some((item) => item.gagal),
    ulang: () => semua.forEach((item) => item.ulang())
  };
};

const BarisKabar = ({ item }: { item: Kabar }) => (
  <Baris
    depan={<Bulat ikon={item.ikon} nada={item.nada} />}
    judul={item.judul}
    ket={item.isi}
    kanan={<span className="shrink-0 self-start text-sm text-gray-600">{item.tanggal === hariIni() ? tulisJam(item.waktu) : `${tulisHari(item.tanggal)}, ${tulisTanggal(item.tanggal)}`}</span>}
  />
);

const Isi = ({ santri }: { santri: Santri }) => {
  const { peran } = useHub();
  const { izin, kabar, setoran, absensi, siap, gagal, ulang } = useKabar(santri);
  if (gagal) return <LoadError onRetry={ulang} />;
  if (!siap || !setoran || !absensi) return <Loading />;

  const { keadaan, label, waktu } = keadaanAnak(absensi, izin);
  const berjalan = izin.find(izinAktif);
  const alamat = `/hub/santri/${santri.id}`;
  const bulan = hariIni().slice(0, 7);

  return (
    <>
      <Panel className="p-5">
        <div className="flex items-center gap-4">
          <Foto nama={santri.nama} foto={santri.foto} besar="besar" className={`ring-4 ${cincin[nadaKeadaan[keadaan]]}`} />
          <div className="min-w-0 flex-1">
            <h2 className="wrap-break-word text-xl font-bold leading-snug">{santri.nama}</h2>
            <p className="mb-2 text-emerald-100">{tulisKelas(santri.kelas)}</p>
            <Tanda nada={nadaKeadaan[keadaan]}>{label}{waktu ? `, ${tulisJam(waktu)}` : ''}</Tanda>
          </div>
        </div>
        <Link href={`${alamat}/kehadiran`} aria-label="Kehadiran sepekan" className="mt-5 grid grid-cols-7 rounded-2xl bg-white/10 px-1 py-3 text-center text-sm hover:bg-white/15 active:bg-white/20">
          {Array.from({ length: 7 }, (_, i) => geserHari(hariIni(), i - 6)).map((tanggal) => {
            const status = absensi.find((item) => item.tanggal === tanggal)?.status;
            return (
              <span key={tanggal} className="flex flex-col items-center gap-1.5">
                {tulisHari(tanggal)}
                <span className={`flex size-8 items-center justify-center rounded-full ${status ? bulatHari[status] : 'border border-white/30'}`}>
                  {status && <Ikon nama={status === 'hadir' ? 'centang' : status === 'alpa' ? 'silang' : status} className="size-4.5" />}
                  <span className="sr-only">{status ? labelAbsensi[status] : 'belum dicatat'}</span>
                </span>
              </span>
            );
          })}
        </Link>
      </Panel>

      {berjalan ? (
        <Daftar><Baris href={`/hub/izin/${berjalan.id}`} ikon="surat" judul={`Izin ${labelJenisIzin[berjalan.jenis].toLowerCase()}`} kanan={<TandaIzin izin={berjalan} />} /></Daftar>
      ) : peran === 'wali' && (
        <Link href={`/hub/izin/baru?santri=${santri.id}`} className={tombolClass()}>Ajukan izin</Link>
      )}

      <Daftar>
        <Baris href={`${alamat}/hafalan`} ikon="baru" judul="Hafalan" kanan={<span className="text-gray-700">{jumlahJuz(santri, setoran)} juz</span>} />
        <Baris href={`${alamat}/kehadiran`} ikon="kalender" judul="Kehadiran" kanan={<span className="text-gray-700">{absensi.filter((item) => item.status === 'hadir' && item.tanggal.startsWith(bulan)).length} hari</span>} />
      </Daftar>

      {kabar.length > 0 && (
        <Daftar judul="Kabar terbaru">
          {kabar.slice(0, 3).map((item) => <BarisKabar key={item.id} item={item} />)}
          {kabar.length > 3 && <Baris href={`${alamat}/kabar`} judul="Lihat semua" />}
        </Daftar>
      )}
    </>
  );
};

const KabarAnak = () => {
  const { santri } = useHub();
  const [dipilih, setDipilih] = useState(santri[0]?.id);
  const anak = santri.find((item) => item.id === dipilih) ?? santri[0];
  if (!anak) return null;

  return (
    <Layar judul="GCNI Hub">
      {santri.length > 1 && (
        <div role="group" aria-label="Pilih anak" className="flex gap-2 overflow-x-auto">
          {santri.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === anak.id}
              onClick={() => setDipilih(item.id)}
              className={`min-h-12 flex-1 whitespace-nowrap rounded-sm border px-4 font-semibold ${item.id === anak.id ? 'border-brand bg-brand text-white' : 'border-gray-300 bg-white text-gray-700'}`}
            >
              {namaPendek(item.nama)}
            </button>
          ))}
        </div>
      )}
      <Isi key={anak.id} santri={anak} />
    </Layar>
  );
};

const Semua = ({ santri }: { santri: Santri }) => {
  const [tampil, setTampil] = useState(SEKALI_TAMPIL);
  const { kabar, siap, gagal, ulang } = useKabar(santri);
  if (gagal) return <LoadError onRetry={ulang} />;
  if (!siap) return <Loading />;
  if (kabar.length === 0) return <Kosong>Belum ada kabar</Kosong>;
  return (
    <>
      <Daftar>{kabar.slice(0, tampil).map((item) => <BarisKabar key={item.id} item={item} />)}</Daftar>
      {kabar.length > tampil && <Tombol gaya="biasa" onClick={() => setTampil(tampil + SEKALI_TAMPIL)}>Lihat lagi</Tombol>}
    </>
  );
};

export const SemuaKabar = ({ id }: { id: string }) => {
  const santri = useHub().santri.find((item) => item.id === id);
  if (!santri) return <TidakAda judul="Santri tidak ditemukan" />;
  return <Layar judul="Kabar" kembali="/hub"><Semua santri={santri} /></Layar>;
};

export default KabarAnak;
