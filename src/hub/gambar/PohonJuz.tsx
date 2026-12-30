'use client';

import { useState } from 'react';
import { isiJuz } from '../quran';
import { W } from './Sosok';

// Lima baris daun, membentuk tajuk pohon
const DAUN = [4, 6, 7, 7, 6].flatMap((jumlah, baris) =>
  Array.from({ length: jumlah }, (_, i) => ({ x: 180 + (i - (jumlah - 1) / 2) * 50, y: 34 + baris * 46 + Math.abs(i - (jumlah - 1) / 2) * 3 }))
);

const persen = (bagian: number) => (bagian === 0 || bagian === 1 ? bagian * 100 : Math.min(99, Math.max(1, Math.round(bagian * 100))));

/** Satu daun untuk satu juz. Ketuk daun untuk melihat isinya. */
export const PohonJuz = ({ juz }: { juz: number[] }) => {
  const mulai = juz.findIndex((bagian) => bagian > 0 && bagian < 1);
  const [dipilih, setDipilih] = useState<number | null>(null);
  const aktif = dipilih ?? (mulai >= 0 ? mulai : 29);

  return (
    <div>
      <svg viewBox="0 0 360 330" className="mx-auto block w-full max-w-md">
        <ellipse cx="180" cy="314" rx="120" ry="12" fill={W.kabut} />
        <path d="M160 316q14-40 8-96l24 0q-6 56 8 96z" fill={W.kayu} />
        <path d="M172 250Q120 220 84 160M188 250Q240 220 276 160M180 240V90M176 210Q140 170 130 110M184 210Q220 170 230 110" fill="none" stroke={W.kayu} strokeWidth="7" strokeLinecap="round" />
        {DAUN.map(({ x, y }, i) => {
          const isi = persen(juz[i]);
          const gelap = isi >= 55;
          return (
            <g
              key={i}
              role="button"
              tabIndex={0}
              aria-label={`Juz ${i + 1}, ${isi}%`}
              aria-pressed={aktif === i}
              onClick={() => setDipilih(i)}
              onKeyDown={(e) => {
                if (e.key !== 'Enter' && e.key !== ' ') return;
                e.preventDefault();
                setDipilih(i);
              }}
              className="hub-daun cursor-pointer outline-none"
              transform={`translate(${x} ${y})`}
            >
              <path
                d="M-23 4C-22 -16 -4 -22 22 -20 24 4 12 21 -8 20 -17 19 -23 14 -23 4Z"
                fill={isi === 0 ? '#ece7db' : `color-mix(in srgb, ${W.daun} ${25 + isi * 0.75}%, #e3f1ea)`}
                stroke={aktif === i ? W.emas : W.kertas}
                strokeWidth={aktif === i ? 4 : 2}
              />
              <text y="5" textAnchor="middle" fontSize="14" fontWeight="700" fill={gelap ? '#fff' : W.tinta}>{i + 1}</text>
            </g>
          );
        })}
      </svg>
      <p aria-live="polite" className="mt-1 text-center">
        <strong>Juz {aktif + 1}</strong> · {persen(juz[aktif])}%
        <span className="block text-sm text-gray-600">{isiJuz(aktif + 1)}</span>
      </p>
    </div>
  );
};
