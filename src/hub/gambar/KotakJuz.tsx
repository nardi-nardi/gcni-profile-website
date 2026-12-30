'use client';

import { useState } from 'react';
import { isiJuz } from '../quran';

const persen = (bagian: number) => (bagian === 0 || bagian === 1 ? bagian * 100 : Math.min(99, Math.max(1, Math.round(bagian * 100))));

/** Satu kotak untuk satu juz, terisi sesuai hafalan. Ketuk untuk melihat isinya. */
export const KotakJuz = ({ juz }: { juz: number[] }) => {
  const mulai = juz.findIndex((bagian) => bagian > 0 && bagian < 1);
  const [dipilih, setDipilih] = useState<number | null>(null);
  const aktif = dipilih ?? (mulai >= 0 ? mulai : 29);

  return (
    <div>
      <div role="group" aria-label="Juz" className="grid grid-cols-6 gap-2 sm:max-lg:grid-cols-10 xl:grid-cols-10">
        {juz.map((bagian, i) => {
          const isi = persen(bagian);
          return (
            <button
              key={i}
              type="button"
              aria-pressed={aktif === i}
              aria-label={`Juz ${i + 1}, ${isi}%`}
              onClick={() => setDipilih(i)}
              className={`relative min-h-12 overflow-hidden rounded-lg font-semibold ${isi === 100 ? 'bg-brand text-white' : 'bg-gray-100 text-gray-800'} ${aktif === i ? 'ring-2 ring-gray-900 ring-offset-2' : ''}`}
            >
              {isi > 0 && isi < 100 && <span aria-hidden="true" className="absolute inset-x-0 bottom-0 bg-emerald-300" style={{ height: `${isi}%` }} />}
              <span className="relative">{i + 1}</span>
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="mt-4 text-center">
        <strong>Juz {aktif + 1}</strong>, {persen(juz[aktif])}%
        <span className="block text-ket text-gray-600">{isiJuz(aktif + 1)}</span>
      </p>
    </div>
  );
};
