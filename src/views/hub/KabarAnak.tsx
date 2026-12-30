'use client';

import { useMemo, useState } from 'react';
import { Button, LoadError, Loading, Page } from '../../components/admin/ui';
import { useHub } from '../../hub/HubContext';
import LangkahIzin from '../../hub/LangkahIzin';
import { Angka, Kotak } from '../../hub/bagian';
import { Ikon } from '../../hub/gambar/Ikon';
import { PohonJuz } from '../../hub/gambar/PohonJuz';
import { Sosok } from '../../hub/gambar/Sosok';
import { GambarAnak } from '../../hub/gambar/Suasana';
import { useRekaman } from '../../hub/hooks';
import { keadaanAnak, susunKabar } from '../../hub/kabar';
import { hitungJuz } from '../../hub/quran';
import { geserHari, hariIni, izinAktif, labelAbsensi, namaPendek, tulisHari, tulisJam, tulisKelas, tulisLengkap, type Absensi, type Santri, type Setoran } from '../../hub/types';

const SEKALI_TAMPIL = 6;
const nadaKabar = { hijau: 'bg-teal-100 text-teal-900', kuning: 'bg-yellow-100 text-yellow-900', merah: 'bg-red-100 text-red-900' };
const nadaAbsen = { hadir: 'bg-teal-100 text-teal-900', izin: 'bg-yellow-100 text-yellow-900', sakit: 'bg-yellow-100 text-yellow-900', alpa: 'bg-red-100 text-red-900' };

/** Tujuh hari terakhir. Ketuk satu hari untuk menyaring kabar. */
const Pekan = ({ absensi, setoran, dipilih, onPilih }: { absensi: Absensi[]; setoran: Setoran[]; dipilih: string | null; onPilih: (tanggal: string | null) => void }) => (
  <div role="group" aria-label="Tujuh hari terakhir" className="grid grid-cols-7 sm:gap-1">
    {Array.from({ length: 7 }, (_, i) => geserHari(hariIni(), i - 6)).map((tanggal) => {
      const absen = absensi.find((item) => item.tanggal === tanggal);
      const setor = setoran.some((item) => item.tanggal === tanggal);
      const aktif = dipilih === tanggal;
      return (
        <button
          key={tanggal}
          type="button"
          aria-pressed={aktif}
          aria-label={`${tulisLengkap(tanggal)}: ${absen ? labelAbsensi[absen.status] : 'belum dicatat'}${setor ? ', ada setoran' : ''}`}
          onClick={() => onPilih(aktif ? null : tanggal)}
          className={`flex flex-col items-center gap-1 rounded-sm py-2 text-xs font-semibold ${aktif ? 'bg-brand-tint text-brand' : 'text-gray-600 hover:bg-gray-100'}`}
        >
          {tulisHari(tanggal)}
          <span className={`flex h-8 w-8 items-center justify-center rounded-full sm:h-9 sm:w-9 ${absen ? nadaAbsen[absen.status] : 'bg-gray-100 text-gray-500'}`}>
            {absen ? <Ikon nama={absen.status} className="h-5 w-5" /> : Number(tanggal.slice(8))}
          </span>
          <span className={`h-1.5 w-1.5 rounded-full ${setor ? 'bg-brand' : 'bg-transparent'}`} />
        </button>
      );
    })}
  </div>
);

const Isi = ({ santri }: { santri: Santri }) => {
  const { izin: semuaIzin, peran } = useHub();
  const setoran = useRekaman('setoran', santri, null);
  const absensi = useRekaman('absensi', santri, 40);
  const catatan = useRekaman('catatan', santri, 30);
  const [hari, setHari] = useState<string | null>(null);
  const [tampil, setTampil] = useState(SEKALI_TAMPIL);

  const izin = useMemo(() => (semuaIzin ?? []).filter((item) => item.santriId === santri.id), [semuaIzin, santri.id]);
  const kabar = useMemo(() => susunKabar(setoran.data ?? [], absensi.data ?? [], catatan.data ?? [], izin), [setoran.data, absensi.data, catatan.data, izin]);

  if (setoran.gagal || absensi.gagal || catatan.gagal) {
    return <LoadError onRetry={() => [setoran, absensi, catatan].forEach((item) => item.ulang())} />;
  }
  if (!setoran.data || !absensi.data || !catatan.data) return <Loading />;

  const juz = hitungJuz(santri.juzAwal, setoran.data.filter((item) => item.jenis === 'baru' && item.nilai !== 'ulang'));
  const { keadaan, label, waktu } = keadaanAnak(absensi.data, izin);
  const awalPekan = geserHari(hariIni(), -6);
  const berjalan = izin.find(izinAktif);
  const disaring = hari ? kabar.filter((item) => item.tanggal === hari) : kabar;

  const angka = (
    <Angka
      items={[
        { ikon: 'baru', label: 'Juz', nilai: juz.reduce((jumlah, item) => jumlah + item, 0).toLocaleString('id-ID', { maximumFractionDigits: 1 }) },
        { ikon: 'murojaah', label: 'Setoran', nilai: setoran.data.filter((item) => item.tanggal >= awalPekan).length },
        { ikon: 'hadir', label: 'Hadir', nilai: absensi.data.filter((item) => item.tanggal >= awalPekan && item.status === 'hadir').length }
      ]}
    />
  );

  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <div className="flex min-w-0 flex-col gap-5">
        {peran === 'santri' ? (
          <section className="hub-kartu p-4 sm:p-6">
            <PohonJuz juz={juz} />
            <div className="mt-6">{angka}</div>
          </section>
        ) : (
          <section className="hub-kartu overflow-hidden">
            <div key={keadaan} className="hub-masuk relative">
              <GambarAnak id={santri.id} putri={santri.putri} keadaan={keadaan} keterangan={`${santri.nama}: ${label}`} />
              <p className="absolute left-3 top-3 rounded-full bg-white/95 px-4 py-1.5 font-bold text-gray-900 shadow-sm">
                {label}{waktu && <span className="ml-2 font-normal text-gray-600">{tulisJam(waktu)}</span>}
              </p>
            </div>
            <div className="px-3 py-5">{angka}</div>
          </section>
        )}
        {berjalan && <section aria-label="Izin berjalan" className="hub-kartu p-4 sm:p-6"><LangkahIzin izin={berjalan} /></section>}
        {peran === 'wali' && <Kotak judul="Hafalan" ikon="baru"><PohonJuz juz={juz} /></Kotak>}
      </div>

      <Kotak judul="Kabar" ikon="jam">
        <Pekan absensi={absensi.data} setoran={setoran.data} dipilih={hari} onPilih={(tanggal) => { setHari(tanggal); setTampil(SEKALI_TAMPIL); }} />
        <ol key={hari} className="hub-masuk relative mt-5 space-y-5 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-0.5 before:bg-gray-200">
          {disaring.slice(0, tampil).map((item) => (
            <li key={item.id} className="relative flex gap-3">
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ring-4 ring-[#fffefc] ${nadaKabar[item.nada]}`}><Ikon nama={item.ikon} className="h-5 w-5" /></span>
              <div className="min-w-0 flex-1 pt-0.5">
                <p className="flex items-baseline justify-between gap-3">
                  <span className="min-w-0 wrap-break-word font-semibold">{item.judul}</span>
                  <span className="shrink-0 text-sm text-gray-600">{item.tanggal === hariIni() || hari ? tulisJam(item.waktu) : tulisHari(item.tanggal)}</span>
                </p>
                {item.isi && <p className="wrap-break-word text-[15px] text-gray-700">{item.isi}</p>}
              </div>
            </li>
          ))}
        </ol>
        {disaring.length === 0 && <p className="py-6 text-center text-gray-600">Belum ada kabar</p>}
        {disaring.length > tampil && <Button className="mx-auto mt-5 flex!" onClick={() => setTampil(tampil + SEKALI_TAMPIL)}>Lagi</Button>}
      </Kotak>
    </div>
  );
};

const KabarAnak = () => {
  const { santri } = useHub();
  const [dipilih, setDipilih] = useState(santri[0]?.id);
  const anak = santri.find((item) => item.id === dipilih) ?? santri[0];
  if (!anak) return null;

  return (
    <Page>
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <h1 className="wrap-break-word text-2xl font-bold">{anak.nama}</h1>
          <p className="text-gray-600">{tulisKelas(anak.kelas)} · {anak.halaqah}</p>
        </div>
        {santri.length > 1 && (
          <div role="group" aria-label="Pilih anak" className="flex gap-2">
            {santri.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === anak.id}
                onClick={() => setDipilih(item.id)}
                className={`flex w-20 flex-col items-center rounded-sm px-1 py-2 text-sm font-semibold ${item.id === anak.id ? 'bg-brand-tint text-brand' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                <Sosok id={item.id} putri={item.putri} />
                <span className="w-full truncate">{namaPendek(item.nama)}</span>
              </button>
            ))}
          </div>
        )}
      </header>
      <Isi key={anak.id} santri={anak} />
    </Page>
  );
};

export default KabarAnak;
