'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { LoadError } from '../../components/admin/ui';
import { useHub } from '../../hub/HubContext';
import { Baris, Bulat, Daftar, Foto, Kolom, Kosong, Layar, Memuat, Tanda, TandaIzin, TidakAda, Tombol, tombolClass, type Nada } from '../../hub/bagian';
import { Panel } from '../../hub/gambar/Grafik';
import { Ikon } from '../../hub/gambar/Ikon';
import { useIngat, useRekaman } from '../../hub/hooks';
import { keadaanAnak, susunKabar, type Kabar, type Keadaan } from '../../hub/kabar';
import { jumlahJuz, juzSantri } from '../../hub/quran';
import {
  geserHari, hariIni, izinAktif, labelAbsensi, labelJenisIzin, lewatTempo, namaPendek, periodeDari, perluDibayar,
  rataMapel, rataSemua, tulisHari, tulisJam, tulisKelas, tulisRupiah, tulisTanggal, type Santri
} from '../../hub/types';

const SEKALI_TAMPIL = 15;
const nadaKeadaan: Record<Keadaan, Nada> = { hadir: 'hijau', keluar: 'biru', izin: 'biru', sakit: 'kuning', alpa: 'merah', belum: 'abu' };

const cincin: Record<Nada, string> = { hijau: 'ring-sukses', kuning: 'ring-tunggu', biru: 'ring-info', merah: 'ring-bahaya', abu: 'ring-white/40' };
const bulatHari = { hadir: 'bg-sukses text-sukses-teks', izin: 'bg-info text-info-teks', sakit: 'bg-tunggu text-tunggu-teks', alpa: 'bg-bahaya text-white' };

const useKabar = (santri: Santri) => {
  const { izin: semuaIzin } = useHub();
  const setoran = useRekaman('setoran', santri, null);
  const absensi = useRekaman('absensi', santri, 40);
  const catatan = useRekaman('catatan', santri, 30);
  const nilai = useRekaman('nilai', santri, 30);
  const rapor = useRekaman('rapor', santri, 10);
  const izin = useMemo(() => (semuaIzin ?? []).filter((item) => item.santriId === santri.id), [semuaIzin, santri.id]);
  const kabar = useMemo(() => susunKabar(setoran.data ?? [], absensi.data ?? [], catatan.data ?? [], izin, nilai.data ?? [], rapor.data ?? []), [setoran.data, absensi.data, catatan.data, izin, nilai.data, rapor.data]);
  const semua = [setoran, absensi, catatan, nilai, rapor];
  return {
    izin, kabar, setoran: setoran.data, absensi: absensi.data, nilai: nilai.data, rapor: rapor.data,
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
  const { tagihan } = useHub();
  const { izin, kabar, setoran, absensi, nilai, rapor, siap, gagal, ulang } = useKabar(santri);
  if (gagal) return <LoadError onRetry={ulang} />;
  if (!siap || !setoran || !absensi || !nilai || !rapor) return <Memuat />;

  const { keadaan, label, waktu } = keadaanAnak(absensi, izin);
  const berjalan = izin.find(izinAktif);
  const alamat = `/hub/santri/${santri.id}`;
  const bulan = hariIni().slice(0, 7);
  const rataNilai = rataSemua(rataMapel(nilai.filter((item) => periodeDari(item.tanggal) === periodeDari(hariIni()))));
  const kurang = (tagihan ?? []).filter((item) => item.santriId === santri.id && perluDibayar(item));

  const kepala = (
    <Panel className="p-5 lg:p-8">
      <div className="flex items-center gap-4">
        <Foto nama={santri.nama} foto={santri.foto} besar="besar" className={`lg:size-28! ring-4 ${cincin[nadaKeadaan[keadaan]]}`} />
        <div className="min-w-0 flex-1">
          <h2 className="wrap-break-word text-judul">{santri.nama}</h2>
          <p className="mb-2 text-emerald-100">{tulisKelas(santri.kelas)}</p>
          <Tanda nada={nadaKeadaan[keadaan]}>{label}{waktu ? `, ${tulisJam(waktu)}` : ''}</Tanda>
        </div>
      </div>
      <Link href={`${alamat}/kehadiran`} aria-label="Kehadiran sepekan" className="mt-6 grid grid-cols-7 rounded-2xl bg-white/10 px-1 py-3 text-center text-sm hover:bg-white/15 active:bg-white/20">
        {Array.from({ length: 7 }, (_, i) => geserHari(hariIni(), i - 6)).map((tanggal) => {
          const status = absensi.find((item) => item.tanggal === tanggal)?.status;
          return (
            <span key={tanggal} className="flex flex-col items-center gap-1.5">
              {tulisHari(tanggal)}
              <span className={`flex size-8 items-center justify-center rounded-full lg:size-11 ${status ? bulatHari[status] : 'border border-white/30'}`}>
                {status && <Ikon nama={status === 'hadir' ? 'centang' : status === 'alpa' ? 'silang' : status} className="size-4.5" />}
                <span className="sr-only">{status ? labelAbsensi[status] : 'belum dicatat'}</span>
              </span>
            </span>
          );
          })}
        </Link>
      </Panel>
  );

  const samping = (
    <>
      {berjalan && (
        <Daftar><Baris href={`/hub/izin/${berjalan.id}`} ikon="surat" judul={`Izin ${labelJenisIzin[berjalan.jenis].toLowerCase()}`} kanan={<TandaIzin izin={berjalan} />} /></Daftar>
      )}
      <Link href={`${alamat}/hafalan`} className="hub-angkat flex items-center gap-4 rounded-md border border-gray-200 bg-white p-4 lg:p-6">
        <span className="min-w-0 flex-1">
          <span className="block text-ket text-gray-600">Hafalan</span>
          <span className="block text-angka text-brand">{jumlahJuz(santri, setoran)}</span>
          <span className="mt-1 block text-ket text-gray-600">dari 30 juz</span>
        </span>
        <span className="grid grid-cols-6 gap-1.5" aria-hidden="true">
          {juzSantri(santri, setoran).map((bagian, i) => <span key={i} className={`size-3.5 rounded-[4px] lg:size-4 ${bagian >= 1 ? 'bg-brand' : bagian > 0 ? 'bg-tunggu' : 'bg-gray-200'}`} />)}
        </span>
        <Ikon nama="lanjut" className="size-5 text-gray-400" />
      </Link>
      <Daftar>
        <Baris href={`${alamat}/kehadiran`} ikon="kalender" judul="Kehadiran" kanan={<span className="text-gray-700">{absensi.filter((item) => item.status === 'hadir' && item.tanggal.startsWith(bulan)).length} hari</span>} />
        <Baris href={`${alamat}/nilai`} ikon="nilai" judul="Nilai" kanan={rataNilai !== null && <span className="text-gray-700">{rataNilai}</span>} />
        <Baris href={`${alamat}/rapor`} ikon="rapor" judul="Rapor" />
        {kurang.length > 0 && <Baris href="/hub/bayar" ikon="bayar" judul="Tagihan" kanan={<Tanda nada={kurang.some(lewatTempo) ? 'merah' : 'kuning'}>{tulisRupiah(kurang.reduce((jumlah, item) => jumlah + item.jumlah, 0))}</Tanda>} />}
      </Daftar>
    </>
  );

  const terbaru = kabar.length > 0 && (
    <Daftar judul="Kabar terbaru">
      {kabar.slice(0, 4).map((item) => <BarisKabar key={item.id} item={item} />)}
      {kabar.length > 4 && <Baris href={`${alamat}/kabar`} judul="Lihat semua" />}
    </Daftar>
  );

  return <Kolom utama={kepala} samping={samping} lanjutan={terbaru} />;
};

const KabarAnak = () => {
  const { santri, peran, izin } = useHub();
  const [dipilih, setDipilih] = useIngat('hub-anak');
  const anak = santri.find((item) => item.id === dipilih) ?? santri[0];
  if (!anak) return null;
  const bisaAjukan = peran === 'wali' && izin && !izin.some((item) => item.santriId === anak.id && izinAktif(item));

  return (
    <Layar judul="Beranda" utama={bisaAjukan && <Link href={`/hub/izin/baru?santri=${anak.id}`} className={tombolClass()}>Ajukan izin</Link>}>
      {santri.length > 1 && (
        <div role="group" aria-label="Pilih anak" className="flex gap-2 overflow-x-auto lg:max-w-md">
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
  if (!siap) return <Memuat />;
  if (kabar.length === 0) return <Kosong>Belum ada kabar</Kosong>;
  return (
    <>
      <Daftar>{kabar.slice(0, tampil).map((item) => <BarisKabar key={item.id} item={item} />)}</Daftar>
      {kabar.length > tampil && <Tombol gaya="biasa" onClick={() => setTampil(tampil + SEKALI_TAMPIL)}>Lihat lagi</Tombol>}
    </>
  );
};

export const SemuaKabar = ({ id }: { id: string }) => {
  const { santri: semua, peran } = useHub();
  const santri = semua.find((item) => item.id === id);
  if (!santri || peran === 'guru') return <TidakAda judul="Santri tidak ditemukan" />;
  return <Layar judul="Kabar" kembali="/hub"><Semua santri={santri} /></Layar>;
};

export default KabarAnak;
