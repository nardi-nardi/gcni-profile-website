import type { ReactNode } from 'react';
import { Ikon, type NamaIkon } from './Ikon';

export const fase: { label: string; ikon: NamaIkon }[] = [
  { label: 'Data', ikon: 'pensil' },
  { label: 'Berkas', ikon: 'surat' },
  { label: 'Bayar', ikon: 'bayar' },
  { label: 'Dicek', ikon: 'cari' },
  { label: 'Tes', ikon: 'baru' },
  { label: 'Hasil', ikon: 'prestasi' }
];

export type Keadaan = 'jalan' | 'perlu' | 'gagal' | 'lulus';
export type Adegan = 'isi' | 'berkas' | 'bayar' | 'kirim' | 'periksa' | 'perbaiki' | 'tes' | 'diterima' | 'selesai' | 'ditolak';

const warnaKini: Record<Keadaan, string> = {
  jalan: 'bg-amber-300 text-emerald-950',
  perlu: 'bg-orange-500 text-white',
  gagal: 'bg-red-600 text-white',
  lulus: 'bg-emerald-300 text-emerald-950'
};

/** Jalur enam tahap. Penandanya meluncur ke tahap yang sedang berjalan. */
export const Jalur = ({ kini, keadaan = 'jalan' }: { kini: number; keadaan?: Keadaan }) => {
  const lebar = 100 / fase.length;
  return (
    <div className="relative">
      <span aria-hidden="true" className="absolute top-5 h-1 rounded-full bg-white/20" style={{ left: `${lebar / 2}%`, right: `${lebar / 2}%` }} />
      <span aria-hidden="true" className="pj-garis absolute top-5 h-1 rounded-full bg-emerald-300" style={{ left: `${lebar / 2}%`, width: `${kini * lebar}%` }} />
      <span aria-hidden="true" className="pj-penanda pointer-events-none absolute top-0 flex justify-center" style={{ left: `${kini * lebar}%`, width: `${lebar}%` }}>
        <span className={`pj-denyut size-11 rounded-full ${warnaKini[keadaan]}`} />
      </span>
      <ol className="relative flex" aria-label="Tahap pendaftaran">
        {fase.map(({ label, ikon }, i) => {
          const lewat = i < kini;
          const sekarang = i === kini;
          const gambar: NamaIkon = lewat || (sekarang && keadaan === 'lulus') ? 'centang' : sekarang && keadaan === 'gagal' ? 'silang' : ikon;
          return (
            <li key={label} aria-current={sekarang ? 'step' : undefined} className="flex min-w-0 flex-1 flex-col items-center gap-2">
              <span className={`flex size-11 items-center justify-center rounded-full transition-colors duration-500 ${sekarang ? warnaKini[keadaan] : lewat ? 'bg-emerald-300 text-emerald-950' : 'bg-emerald-900 text-emerald-200'}`}>
                <Ikon nama={gambar} className="size-5" />
              </span>
              <span className={`max-w-full truncate text-xs ${sekarang ? 'font-bold text-white' : 'text-emerald-100'}`}>{label}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
};

const garis = { fill: 'none', stroke: '#064e3b', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const Kertas = ({ x, y, putar = 0 }: { x: number; y: number; putar?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${putar})`}>
    <path d="M0 0h38l14 14v52H0z" fill="#fff" />
    <path d="M38 0v14h14" {...garis} />
    <path d="M10 26h24M10 38h32M10 50h20" {...garis} stroke="#6ee7b7" />
  </g>
);

// Kelas animasi dipasang di <g> tanpa atribut transform, supaya posisinya tidak tertimpa
const GAMBAR: Record<Adegan, ReactNode> = {
  isi: (
    <>
      <Kertas x={72} y={22} />
      <g className="pj-tulis">
        <path d="m116 80 8-24 30-30 16 16-30 30z" fill="#fcd34d" />
        <path d="m116 80 8-24 16 16z" fill="#fff7ed" />
      </g>
    </>
  ),
  berkas: (
    <>
      <g className="pj-goyang"><Kertas x={46} y={34} putar={-12} /></g>
      <g className="pj-goyang pj-telat"><Kertas x={118} y={24} putar={12} /></g>
      <g className="pj-naik"><Kertas x={74} y={24} /></g>
    </>
  ),
  bayar: (
    <>
      <g className="pj-jatuh">
        <circle cx="100" cy="30" r="17" fill="#fcd34d" />
        <path d="M100 21v18M94 26h12M94 34h12" {...garis} stroke="#92400e" />
      </g>
      <rect x="54" y="52" width="92" height="50" rx="10" fill="#fff" />
      <rect x="78" y="50" width="44" height="7" rx="3.5" fill="#064e3b" />
      <rect x="108" y="66" width="38" height="22" rx="8" fill="#6ee7b7" />
      <circle cx="120" cy="77" r="4" fill="#064e3b" />
    </>
  ),
  kirim: (
    <g className="pj-goyang">
      <path d="m48 52 112-34-40 84-20-34z" fill="#fff" />
      <path d="m100 68 60-50-72 40z" fill="#a7f3d0" />
      <path d="M36 82h26M30 94h40" {...garis} stroke="#6ee7b7" />
    </g>
  ),
  periksa: (
    <>
      <Kertas x={72} y={24} />
      <g className="pj-cari">
        <circle cx="104" cy="54" r="22" fill="rgb(167 243 208 / 0.55)" stroke="#fcd34d" strokeWidth="7" />
        <path d="m121 71 18 18" stroke="#fcd34d" strokeWidth="10" strokeLinecap="round" />
      </g>
    </>
  ),
  perbaiki: (
    <>
      <Kertas x={66} y={24} putar={-6} />
      <g className="pj-goyang">
        <path d="m132 42 30 52h-60z" fill="#fb923c" />
        <path d="M132 60v14M132 84v1" {...garis} stroke="#fff" strokeWidth="6" />
      </g>
    </>
  ),
  tes: (
    <>
      <path d="M100 46C86 34 66 32 46 38v58c20-6 40-4 54 6z" fill="#fff" />
      <path d="M100 46c14-12 34-14 54-8v58c-20-6-40-4-54 6z" fill="#d1fae5" />
      <path d="M62 54h24M62 68h24M114 54h24M114 68h24" {...garis} stroke="#6ee7b7" />
      <path className="pj-goyang" d="m100 8 5 11 12 2-9 8 2 12-10-6-10 6 2-12-9-8 12-2z" fill="#fcd34d" />
    </>
  ),
  diterima: (
    <>
      <g className="pj-konfeti" strokeWidth="6" strokeLinecap="round">
        <path d="M44 30l8 8" stroke="#fcd34d" />
        <path d="M156 28l-8 9" stroke="#f9a8d4" />
        <path d="M34 66h11" stroke="#7dd3fc" />
        <path d="M166 66h-11" stroke="#fcd34d" />
        <path d="M54 100l8-7" stroke="#f9a8d4" />
        <path d="M146 100l-8-7" stroke="#7dd3fc" />
      </g>
      <circle cx="100" cy="60" r="36" fill="#fff" />
      <path d="m82 61 13 13 24-26" {...garis} stroke="#047857" strokeWidth="9" />
    </>
  ),
  selesai: (
    <g className="pj-goyang">
      <path d="M58 58h84v46H58z" fill="#fff" />
      <path d="M46 60 100 22l54 38" {...garis} stroke="#fcd34d" strokeWidth="9" />
      <path d="M88 104V84a12 12 0 0 1 24 0v20z" fill="#047857" />
    </g>
  ),
  ditolak: (
    <g className="pj-goyang">
      <rect x="54" y="36" width="92" height="62" rx="8" fill="#fff" />
      <path d="m56 42 44 32 44-32" {...garis} />
      <circle cx="144" cy="38" r="17" fill="#dc2626" />
      <path d="m137 31 14 14M151 31l-14 14" {...garis} stroke="#fff" strokeWidth="4" />
    </g>
  )
};

/** Gambar bergerak untuk tahap yang sedang dibuka. */
export const Gambar = ({ adegan }: { adegan: Adegan }) => (
  <svg key={adegan} viewBox="0 0 200 116" aria-hidden="true" className="hub-masuk mx-auto h-28 w-full max-w-60 lg:h-36 lg:max-w-72">
    {GAMBAR[adegan]}
  </svg>
);
