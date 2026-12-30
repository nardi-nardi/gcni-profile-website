export const W = {
  tinta: '#123b33', hutan: '#065f46', daun: '#0f8a65', mint: '#a7d8c2', kabut: '#e3f1ea', kertas: '#fffdf7',
  pasir: '#f3e6c8', emas: '#f2b632', bata: '#c4523a', kulit: '#d9a07a', garis: '#c9d6cf', kayu: '#8a6a44'
};

const SARUNG = ['#c4523a', '#0f8a65', '#3b6ea5', '#d99a1c', '#7a5a9e', '#2f7f86', '#a8527a', '#6b7f2a'];

/** Warna tetap untuk tiap santri, dihitung dari id-nya. */
export const warnaSantri = (id: string) => SARUNG[[...id].reduce((jumlah, huruf) => (jumlah * 31 + huruf.charCodeAt(0)) >>> 0, 7) % SARUNG.length];

interface OrangProps {
  x?: number;
  y?: number;
  s?: number;
  putri?: boolean;
  warna: string;
  duduk?: boolean;
  tas?: boolean;
  merem?: boolean;
}

export const Kepala = ({ putri, warna, merem }: { putri?: boolean; warna: string; merem?: boolean }) => (
  <>
    {putri ? (
      <>
        <path d="M-17 21C-21 -1 -16 -17 0 -17S21 -1 17 21Q0 29 -17 21Z" fill={warna} />
        <circle r="11" fill={W.kulit} />
      </>
    ) : (
      <>
        <circle r="14" fill={W.kulit} />
        <path d="M-14 -4Q-13 -18 0 -18T14 -4Q0 -8 -14 -4Z" fill={W.tinta} />
      </>
    )}
    {merem ? (
      <path d="M-7 2q2 2 4 0M3 2q2 2 4 0" fill="none" stroke={W.tinta} strokeWidth="1.6" strokeLinecap="round" />
    ) : (
      <g fill={W.tinta}><circle cx="-4.5" cy="1" r="1.5" /><circle cx="4.5" cy="1" r="1.5" /></g>
    )}
    <path d={merem ? 'M-3 8h6' : 'M-3.5 6q3.5 3.5 7 0'} fill="none" stroke={W.tinta} strokeWidth="1.5" strokeLinecap="round" />
  </>
);

/** Titik x, y ada di telapak kaki. */
export const Orang = ({ x = 0, y = 0, s = 1, putri, warna, duduk, tas, merem }: OrangProps) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {duduk ? <path d="M-32 0Q-34 -22 -12 -25H12Q34 -22 32 0Q0 7 -32 0Z" fill={warna} /> : <path d="M-15 0-17 -42H17L15 0Q0 5 -15 0Z" fill={warna} />}
    <g transform={`translate(0 ${duduk ? 0 : -18})`}>
      {tas && <rect x="-25" y="-50" width="14" height="28" rx="6" fill={W.emas} />}
      <path d="M-18 -19Q-20 -53 0 -53T18 -19Q0 -13 -18 -19Z" fill={W.kertas} stroke={W.garis} strokeWidth="1.5" />
      {tas && <path d="M-9 -51Q-14 -36 -12 -24" fill="none" stroke={W.emas} strokeWidth="3" />}
      <g transform="translate(0 -65)"><Kepala putri={putri} warna={warna} merem={merem} /></g>
    </g>
  </g>
);

/** Gambar kecil pengganti foto santri. */
export const Sosok = ({ id, putri, className = 'h-12 w-12' }: { id: string; putri?: boolean; className?: string }) => (
  <svg viewBox="-42 -90 84 100" aria-hidden="true" className={`shrink-0 ${className}`}>
    <Orang duduk putri={putri} warna={warnaSantri(id)} />
  </svg>
);
