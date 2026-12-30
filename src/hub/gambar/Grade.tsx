import { predikat, rentangPredikat, type Predikat } from '../types';

export const warnaPredikat: Record<Predikat, string> = { A: 'bg-emerald-700 text-white', B: 'bg-sky-700 text-white', C: 'bg-amber-400 text-gray-900', D: 'bg-red-700 text-white' };

const ukuran = { kecil: 'size-9 text-base', besar: 'size-20 text-4xl lg:size-24 lg:text-5xl' };

/** Huruf predikat. Hurufnya selalu tertulis, jadi tidak bergantung pada warna. */
export const Grade = ({ angka, besar = 'kecil' }: { angka: number; besar?: keyof typeof ukuran }) => (
  <span aria-label={`Predikat ${predikat(angka)}`} role="img" className={`flex shrink-0 items-center justify-center rounded-sm font-bold ${ukuran[besar]} ${warnaPredikat[predikat(angka)]}`}>{predikat(angka)}</span>
);

export const KetPredikat = () => (
  <ul className="flex flex-wrap gap-x-4 gap-y-2 text-ket text-gray-600">
    {(Object.keys(rentangPredikat) as Predikat[]).map((huruf) => (
      <li key={huruf} className="flex items-center gap-1.5"><span className={`size-3 rounded-full ${warnaPredikat[huruf].split(' ')[0]}`} /><strong className="text-gray-900">{huruf}</strong>{rentangPredikat[huruf]}</li>
    ))}
  </ul>
);
