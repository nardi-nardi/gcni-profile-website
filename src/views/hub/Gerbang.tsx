'use client';

import { useState } from 'react';
import { LoadError, Loading, Page, PageHeader } from '../../components/admin/ui';
import { useHub } from '../../hub/HubContext';
import KartuIzin from '../../hub/KartuIzin';
import { Ikon, type NamaIkon } from '../../hub/gambar/Ikon';
import { GambarGerbang } from '../../hub/gambar/Suasana';
import { hariIni, izinTerlambat, tulisLengkap, type Izin } from '../../hub/types';

const tamu = (daftar: Izin[]) => daftar.map(({ santriId, putri }) => ({ id: santriId, putri }));

const Gerbang = () => {
  const { izin, izinGagal, muatUlang } = useHub();
  const [saring, setSaring] = useState<'keluar' | 'luar' | 'telat' | null>(null);

  if (izinGagal) return <Page><LoadError onRetry={muatUlang} /></Page>;
  if (!izin) return <Page><Loading /></Page>;

  const keluar = izin.filter((item) => item.tahap === 'security');
  const luar = izin.filter((item) => item.tahap === 'keluar');
  const telat = luar.filter(izinTerlambat);
  const kelompok: { kunci: 'keluar' | 'luar' | 'telat'; label: string; ikon: NamaIkon; isi: Izin[] }[] = [
    { kunci: 'keluar', label: 'Mau keluar', ikon: 'gerbang', isi: keluar },
    { kunci: 'luar', label: 'Di luar', ikon: 'keluar', isi: luar },
    { kunci: 'telat', label: 'Terlambat', ikon: 'jam', isi: telat }
  ];
  const tampil = kelompok.find((item) => item.kunci === saring)?.isi ?? [...keluar, ...telat, ...luar.filter((item) => !izinTerlambat(item))];

  return (
    <Page>
      <PageHeader title="Gerbang" note={tulisLengkap(hariIni())} />
      <section className="hub-kartu mb-5 overflow-hidden">
        <GambarGerbang dalam={tamu(keluar)} luar={tamu(luar)} keterangan={`${keluar.length} santri mau keluar, ${luar.length} di luar`} />
        <div role="group" aria-label="Saring" className="grid grid-cols-3 gap-1 p-2">
          {kelompok.map(({ kunci, label, ikon, isi }) => (
            <button
              key={kunci}
              type="button"
              aria-pressed={saring === kunci}
              onClick={() => setSaring(saring === kunci ? null : kunci)}
              className={`flex flex-col items-center rounded-sm py-3 ${saring === kunci ? 'bg-brand-tint' : 'hover:bg-gray-100'} ${kunci === 'telat' && isi.length > 0 ? 'text-red-700' : 'text-gray-900'}`}
            >
              <span className="flex items-center gap-2 text-3xl font-bold tabular-nums"><Ikon nama={ikon} />{isi.length}</span>
              <span className="text-sm font-semibold">{label}</span>
            </button>
          ))}
        </div>
      </section>
      {tampil.length === 0 ? (
        <p className="py-10 text-center text-gray-600">Gerbang sepi</p>
      ) : (
        <ul className="grid gap-5 xl:grid-cols-2">{tampil.map((item) => <KartuIzin key={item.id} izin={item} />)}</ul>
      )}
    </Page>
  );
};

export default Gerbang;
