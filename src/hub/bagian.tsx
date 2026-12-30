import type { ReactNode } from 'react';
import { Ikon, type NamaIkon } from './gambar/Ikon';
import { labelNilai, type Setoran } from './types';

const warna = { hijau: 'bg-teal-100 text-teal-900', kuning: 'bg-yellow-100 text-yellow-900', merah: 'bg-red-100 text-red-900', abu: 'bg-gray-100 text-gray-800' };

export const Tanda = ({ nada, children }: { nada: keyof typeof warna; children: ReactNode }) => (
  <span className={`inline-flex shrink-0 items-center gap-1 rounded-sm px-2 py-0.5 text-sm font-semibold ${warna[nada]}`}>{children}</span>
);

/** Pilihan satu dari beberapa: gambar dengan satu kata, cukup sekali ketuk. */
export const Pilihan = <T extends NamaIkon>({ label, items, nilai, onPilih, disabled }: {
  label: string;
  items: Record<T, string>;
  nilai?: T;
  onPilih: (nilai: T) => void;
  disabled?: boolean;
}) => (
  <div role="group" aria-label={label} className="grid auto-cols-[1fr] grid-flow-col gap-1 rounded-sm bg-gray-100 p-1">
    {(Object.keys(items) as T[]).map((key) => (
      <button
        key={key}
        type="button"
        disabled={disabled}
        aria-pressed={nilai === key}
        onClick={() => onPilih(key)}
        className={`flex min-h-16 flex-col items-center justify-center gap-1 rounded-[0.55rem] px-0.5 text-[11px] min-[375px]:text-[13px] font-semibold focus-visible:outline-2 focus-visible:outline-brand disabled:opacity-60 ${nilai === key ? 'bg-white text-brand shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
      >
        <Ikon nama={key} />
        {items[key]}
      </button>
    ))}
  </div>
);

/** Jawaban cepat yang mengisi kolom tulisan. */
export const Cepat = ({ items, nilai, onPilih }: { items: string[]; nilai: string; onPilih: (nilai: string) => void }) => (
  <div className="flex flex-wrap gap-2">
    {items.map((item) => (
      <button
        key={item}
        type="button"
        aria-pressed={nilai === item}
        onClick={() => onPilih(item)}
        className={`min-h-10 rounded-full border px-4 text-sm font-semibold ${nilai === item ? 'border-brand bg-brand-tint text-brand' : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-100'}`}
      >
        {item}
      </button>
    ))}
  </div>
);

export const Angka = ({ items }: { items: { ikon: NamaIkon; label: string; nilai: string | number }[] }) => (
  <dl className="grid auto-cols-fr grid-flow-col divide-x divide-gray-200">
    {items.map((item) => (
      <div key={item.label} className="flex flex-col items-center px-1 text-center">
        <Ikon nama={item.ikon} className="h-6 w-6 text-brand" />
        <dd className="mt-1 text-2xl font-bold leading-tight tabular-nums">{item.nilai}</dd>
        <dt className="order-last text-sm text-gray-600">{item.label}</dt>
      </div>
    ))}
  </dl>
);

export const Kotak = ({ judul, ikon, aksi, children }: { judul: string; ikon: NamaIkon; aksi?: ReactNode; children: ReactNode }) => (
  <section className="hub-kartu min-w-0 p-4 sm:p-6">
    <div className="mb-4 flex min-h-10 items-center justify-between gap-3">
      <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900"><Ikon nama={ikon} className="h-6 w-6 text-brand" />{judul}</h2>
      {aksi}
    </div>
    {children}
  </section>
);

export const nadaNilai = { lancar: 'hijau', cukup: 'kuning', ulang: 'merah' } as const;

export const TandaNilai = ({ nilai }: { nilai: Setoran['nilai'] }) => <Tanda nada={nadaNilai[nilai]}><Ikon nama={nilai} className="h-4 w-4" />{labelNilai[nilai]}</Tanda>;
