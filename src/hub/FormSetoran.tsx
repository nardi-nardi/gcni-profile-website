'use client';

import { useState } from 'react';
import { Button, Field, inputClass } from '../components/admin/ui';
import { Pilihan } from './bagian';
import { Ikon } from './gambar/Ikon';
import { lanjutan, surat } from './quran';
import { hariIni, labelNilai, labelSetoran, type Isian, type Setoran } from './types';

interface Props {
  id: string;
  /** Setoran sebelumnya, terbaru di atas. */
  riwayat: Setoran[];
  sibuk: boolean;
  onSimpan: (data: Isian<'setoran'>) => void;
  onBatal?: () => void;
}

const warnaNilai = { lancar: 'bg-teal-100 text-teal-900', cukup: 'bg-yellow-100 text-yellow-900', ulang: 'bg-red-100 text-red-900' };

/** Bacaan sudah terisi lanjutan setoran terakhir, dan memilih nilai langsung menyimpan. */
const FormSetoran = ({ id, riwayat, sibuk, onSimpan, onBatal }: Props) => {
  const [jenis, setJenis] = useState<Setoran['jenis']>('baru');
  const [bacaan, setBacaan] = useState(() => lanjutan(riwayat.find((item) => item.jenis === 'baru')));
  const [catatan, setCatatan] = useState('');
  const ayat = surat[bacaan.surat - 1].ayat;
  const sah = bacaan.dari >= 1 && bacaan.sampai >= bacaan.dari && bacaan.sampai <= ayat;

  const gantiJenis = (baru: Setoran['jenis']) => {
    setJenis(baru);
    setBacaan(lanjutan(riwayat.find((item) => item.jenis === baru)));
  };

  const inputAyat = (kunci: 'dari' | 'sampai', label: string) => (
    <Field label={label} htmlFor={`${id}-${kunci}`}>
      <input
        id={`${id}-${kunci}`}
        type="number"
        inputMode="numeric"
        min={1}
        max={ayat}
        value={bacaan[kunci] || ''}
        onFocus={(e) => e.target.select()}
        onChange={(e) => setBacaan({ ...bacaan, [kunci]: Math.trunc(Number(e.target.value)) })}
        className={inputClass}
      />
    </Field>
  );

  return (
    <div className="hub-masuk @container rounded-sm bg-gray-50 p-3 sm:p-4">
      <div className="grid gap-4 @lg:grid-cols-2">
        <div className="@lg:col-span-2">
          <Pilihan label="Jenis setoran" items={labelSetoran} nilai={jenis} onPilih={gantiJenis} />
        </div>
        <div className="@lg:col-span-2"><Field label="Surat" htmlFor={`${id}-surat`}>
          <select
            id={`${id}-surat`}
            value={bacaan.surat}
            onChange={(e) => {
              const no = Number(e.target.value);
              setBacaan({ surat: no, dari: 1, sampai: Math.min(5, surat[no - 1].ayat) });
            }}
            className={inputClass}
          >
            {surat.map((item, i) => <option key={item.nama} value={i + 1}>{i + 1}. {item.nama}</option>)}
          </select>
        </Field></div>
        <div className="grid grid-cols-2 gap-3">
          {inputAyat('dari', 'Dari')}
          {inputAyat('sampai', 'Sampai')}
        </div>
        <Field label="Catatan" optional htmlFor={`${id}-catatan`}>
          <input id={`${id}-catatan`} value={catatan} maxLength={500} onChange={(e) => setCatatan(e.target.value)} className={inputClass} />
        </Field>
      </div>
      {!sah && <p role="alert" className="mt-3 text-sm text-red-700">Surat ini punya {ayat} ayat. Periksa lagi nomor ayatnya.</p>}
      <div className="mt-4">
        <p className="mb-1.5 text-center text-sm text-gray-600">{sibuk ? 'Menyimpan…' : 'Simpan sebagai'}</p>
        <div className="grid grid-cols-3 gap-2">
          {(Object.keys(labelNilai) as Setoran['nilai'][]).map((nilai) => (
            <button
              key={nilai}
              type="button"
              disabled={sibuk || !sah}
              onClick={() => onSimpan({ ...bacaan, jenis, nilai, catatan: catatan.trim(), tanggal: hariIni() })}
              className={`flex min-h-16 flex-col items-center justify-center gap-1 rounded-sm text-sm font-semibold hover:brightness-95 focus-visible:outline-2 focus-visible:outline-brand disabled:opacity-50 ${warnaNilai[nilai]}`}
            >
              <Ikon nama={nilai} />
              {labelNilai[nilai]}
            </button>
          ))}
        </div>
      </div>
      {onBatal && <Button variant="quiet" onClick={onBatal} disabled={sibuk} className="mx-auto mt-2 flex!">Batal</Button>}
    </div>
  );
};

export default FormSetoran;
