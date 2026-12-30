import { useId, type ReactNode } from 'react';
import { Ikon } from './Ikon';

/** Pola bintang segi delapan, memenuhi bidang di belakang isinya. */
export const Pola = ({ className = '' }: { className?: string }) => {
  const id = useId();
  return (
    <svg aria-hidden="true" className={`absolute inset-0 -z-10 size-full text-white/10 ${className}`}>
      <defs>
        <pattern id={id} width="56" height="56" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M16 16h24v24H16z" />
            <path d="M16 16h24v24H16z" transform="rotate(45 28 28)" />
            <path d="M28 0v11M28 45v11M0 28h11M45 28h11" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
};

/** Bidang hijau untuk hal terpenting di satu layar. */
export const Panel = ({ className = '', children }: { className?: string; children: ReactNode }) => (
  <section className={`relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-emerald-700 to-emerald-950 text-white ${className}`}>
    <Pola />
    {children}
  </section>
);

const titik = (sudut: number, jari: number) => `${50 + jari * Math.sin(sudut)} ${50 - jari * Math.cos(sudut)}`;

/** Lingkaran 30 juz. Tiap ruas terisi sesuai hafalan. */
export const CincinJuz = ({ juz, children }: { juz: number[]; children: ReactNode }) => (
  <div className="relative mx-auto aspect-square w-full max-w-64 lg:max-w-80">
    <svg viewBox="0 0 100 100" aria-hidden="true" className="size-full">
      {juz.map((bagian, i) => {
        const [awal, akhir] = [((i + 0.12) / 30) * 2 * Math.PI, ((i + 0.88) / 30) * 2 * Math.PI];
        const busur = (sampai: number) => `M${titik(awal, 44)}A44 44 0 0 1 ${titik(sampai, 44)}`;
        return (
          <g key={i} fill="none" strokeWidth="8">
            <path d={busur(akhir)} stroke="rgb(255 255 255 / 0.18)" />
            {bagian > 0 && <path d={busur(awal + (akhir - awal) * Math.max(bagian, 0.12))} stroke="#facc15" className="hub-ruas" style={{ animationDelay: `${i * 25}ms` }} />}
          </g>
        );
      })}
    </svg>
    <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
  </div>
);

/** Cincin kemajuan di sekeliling foto. */
export const CincinMaju = ({ bagian, children }: { bagian: number; children: ReactNode }) => (
  <div className="relative p-[9%]">
    <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full -rotate-90" fill="none" strokeWidth="5" strokeLinecap="round">
      <circle cx="50" cy="50" r="46" stroke="rgb(255 255 255 / 0.2)" />
      {bagian > 0 && <circle cx="50" cy="50" r="46" stroke="#facc15" pathLength="100" strokeDasharray={`${bagian * 100} 100`} className="hub-isi" />}
    </svg>
    {children}
  </div>
);

/** Centang di atas bintang segi delapan. */
export const BintangSelesai = () => (
  <span className="relative flex size-36 items-center justify-center text-white">
    <svg viewBox="0 0 100 100" aria-hidden="true" className="hub-mekar absolute inset-0 size-full">
      <g fill="#a7f3d0"><path d="M18 18h64v64H18z" /><path d="M18 18h64v64H18z" transform="rotate(45 50 50)" /></g>
      <g fill="#047857"><path d="M27 27h46v46H27z" /><path d="M27 27h46v46H27z" transform="rotate(45 50 50)" /></g>
    </svg>
    <Ikon nama="centang" className="relative size-14" />
  </span>
);
