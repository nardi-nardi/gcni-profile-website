'use client';

import { useState } from 'react';
import { Field, inputClass } from '../components/admin/ui';
import { Pilihan } from './bagian';
import { lanjutan, surat, tulisBacaan } from './quran';
import { hariIni, labelNilai, labelSetoran, type Isian, type Setoran } from './types';

interface Props {
  /** Setoran sebelumnya, terbaru di atas. */
  riwayat: Setoran[];
  sibuk: boolean;
  onSimpan: (data: Isian<'setoran'>) => void;
}

const warnaNilai = { lancar: 'bg-emerald-100 text-emerald-900', cukup: 'bg-amber-100 text-amber-900', ulang: 'bg-red-100 text-red-900' };
const tautan = 'min-h-12 px-4 font-semibold text-brand';

/** Bacaan sudah terisi lanjutan setoran terakhir, dan memilih nilai langsung menyimpan. */
const FormSetoran = ({ riwayat, sibuk, onSimpan }: Props) => {
  const [jenis, setJenis] = useState<Setoran['jenis']>('baru');
  const [bacaan, setBacaan] = useState(() => lanjutan(riwayat.find((item) => item.jenis === 'baru')));
  const [mengubah, setMengubah] = useState(false);
  const [catatan, setCatatan] = useState<string | null>(null);
  const ayat = surat[bacaan.surat - 1].ayat;
  const sah = bacaan.dari >= 1 && bacaan.sampai >= bacaan.dari && bacaan.sampai <= ayat;

  const inputAyat = (kunci: 'dari' | 'sampai', label: string) => (
    <Field label={label} htmlFor={`setoran-${kunci}`}>
      <input
        id={`setoran-${kunci}`}
        type="number"
        inputMode="numeric"
        min={1}
        max={ayat}
        value={bacaan[kunci] || ''}
        onFocus={(e) => e.target.select()}
        onChange={(e) => setBacaan({ ...bacaan, [kunci]: Math.trunc(Number(e.target.value)) })}
        className={`${inputClass} min-h-13`}
      />
    </Field>
  );

  return (
    <div className="space-y-5">
      <Pilihan
        label="Jenis setoran"
        items={labelSetoran}
        nilai={jenis}
        onPilih={(baru) => {
          setJenis(baru);
          setBacaan(lanjutan(riwayat.find((item) => item.jenis === baru)));
        }}
      />
      <section className="rounded-md border border-gray-200 bg-white p-4">
        {mengubah ? (
          <div className="hub-masuk space-y-4">
            <Field label="Surat" htmlFor="setoran-surat">
              <select
                id="setoran-surat"
                value={bacaan.surat}
                onChange={(e) => {
                  const no = Number(e.target.value);
                  setBacaan({ surat: no, dari: 1, sampai: Math.min(5, surat[no - 1].ayat) });
                }}
                className={`${inputClass} min-h-13`}
              >
                {surat.map((item, i) => <option key={item.nama} value={i + 1}>{i + 1}. {item.nama}</option>)}
              </select>
            </Field>
            <div className="grid grid-cols-2 gap-3">
              {inputAyat('dari', 'Dari ayat')}
              {inputAyat('sampai', 'Sampai ayat')}
            </div>
            {!sah && <p role="alert" className="text-red-700">Surat ini punya {ayat} ayat.</p>}
          </div>
        ) : (
          <div className="flex items-center justify-between gap-3">
            <p className="min-w-0 wrap-break-word text-xl font-bold">{tulisBacaan(bacaan)}</p>
            <button type="button" onClick={() => setMengubah(true)} className={`${tautan} -mr-2 shrink-0`}>Ubah</button>
          </div>
        )}
      </section>

      <div className="grid grid-cols-3 gap-2">
        {(Object.keys(labelNilai) as Setoran['nilai'][]).map((nilai) => (
          <button
            key={nilai}
            type="button"
            disabled={sibuk || !sah}
            onClick={() => onSimpan({ ...bacaan, jenis, nilai, catatan: (catatan ?? '').trim(), tanggal: hariIni() })}
            className={`min-h-20 rounded-md text-lg font-bold hover:brightness-95 active:brightness-90 focus-visible:outline-2 focus-visible:outline-brand disabled:opacity-50 ${warnaNilai[nilai]}`}
          >
            {labelNilai[nilai]}
          </button>
        ))}
      </div>
      <p className="text-center text-[15px] text-gray-600">{sibuk ? 'Menyimpan…' : 'Ketuk nilai untuk menyimpan'}</p>

      {catatan === null ? (
        <button type="button" onClick={() => setCatatan('')} className={`${tautan} w-full`}>Tambah catatan</button>
      ) : (
        <textarea autoFocus aria-label="Catatan" placeholder="Catatan" rows={3} maxLength={500} value={catatan} onChange={(e) => setCatatan(e.target.value)} className={inputClass} />
      )}
    </div>
  );
};

export default FormSetoran;
