// Tokoh kartun untuk semua gambar. Titik (0, 0) ada di telapak kaki, tinggi orang berdiri sekitar 108.
import type { ReactNode } from 'react';
import k from './Kartun.module.css';

const KULIT = '#e2a878';
const KULIT_TUA = '#c98556';
const RAMBUT = '#2b1d18';
const PECI = '#1f2d30';
const TEDUH = '#0d2b26';

export type Tokoh = 'putra' | 'putri' | 'ustadz' | 'bapak';

interface KepalaProps {
  tokoh?: Tokoh;
  /** Arah pandang, dari -1 (kiri) sampai 1 (kanan). */
  hadap?: number;
  pejam?: boolean;
  tawa?: boolean;
  kerudung?: string;
  belakang?: boolean;
  /** Jeda kedipan, supaya tidak berkedip bersamaan. */
  jeda?: number;
}

/** Kepala dengan titik tengah di (0, 0). Dagu ada di y 17. */
export const Kepala = ({ tokoh = 'putra', hadap = 0, pejam = false, tawa = false, kerudung = '#fff', jeda = 0, belakang = false }: KepalaProps) => {
  const putri = tokoh === 'putri';
  if (belakang) return putri ? (
    <>
      <path d="M-19 4 C-22 -20 -12 -29 0 -29 C12 -29 22 -20 19 4 C18 16 11 23 0 24 C-11 23 -18 16 -19 4 Z" fill={kerudung} />
      <path d="M8 -27 C20 -22 21 -8 19 4 C18 16 11 23 0 24 C14 14 19 -8 8 -27 Z" fill={TEDUH} opacity=".1" />
    </>
  ) : (
    <>
      <ellipse cx="-15.8" cy="3" rx="3.4" ry="4.4" fill={KULIT} /><ellipse cx="15.8" cy="3" rx="3.4" ry="4.4" fill={KULIT} />
      <path d="M-15.6 -6 C-15.6 -20 15.6 -20 15.6 -6 C16 7 9.5 17 0 17 C-9.5 17 -16 7 -15.6 -6 Z" fill={KULIT} />
      <path d="M-16 -8 H16 C16.6 0 14 7 9 9.5 C3 11.5 -3 11.5 -9 9.5 C-14 7 -16.6 0 -16 -8 Z" fill={RAMBUT} />
      <path d="M-16.6 -5 C-17 -13 -16 -21 -14.6 -25.5 C-6 -28.5 6 -28.5 14.6 -25.5 C16 -21 17 -13 16.6 -5 C7 -2.5 -7 -2.5 -16.6 -5 Z" fill={PECI} />
      <path d="M8 -27.3 C10.5 -27 12.6 -26.3 14.6 -25.5 C16 -21 17 -13 16.6 -5 C14 -4.3 11.5 -3.8 9 -3.5 C10.3 -12 10 -21 8 -27.3 Z" fill={TEDUH} opacity=".45" />
    </>
  );
  return (
    <>
      {putri ? (
        <>
          <path d="M-19 4 C-22 -20 -12 -29 0 -29 C12 -29 22 -20 19 4 C18 16 11 23 0 24 C-11 23 -18 16 -19 4 Z" fill={kerudung} />
          <path d="M8 -27 C20 -22 21 -8 19 4 C18 16 11 23 0 24 C14 14 19 -8 8 -27 Z" fill={TEDUH} opacity=".1" />
          <ellipse cx={hadap * 2} cy="1" rx="15" ry="16.8" fill={TEDUH} opacity=".16" />
          <ellipse cx={hadap * 2} cy="1.6" rx="14" ry="15.6" fill={KULIT} />
        </>
      ) : (
        <>
          <ellipse cx={-15.8 + hadap * 1.5} cy="3" rx="3.4" ry="4.4" fill={KULIT} /><ellipse cx={15.8 + hadap * 1.5} cy="3" rx="3.4" ry="4.4" fill={KULIT} />
          <path d={`M${-16.6 + hadap * 1.5} 1.4 c1.8 .6 1.8 3 .2 4 M${16.6 + hadap * 1.5} 1.4 c-1.8 .6 -1.8 3 -.2 4`} fill="none" stroke={KULIT_TUA} strokeWidth="1.1" strokeLinecap="round" />
          <path d="M-15.6 -6 C-15.6 -20 15.6 -20 15.6 -6 C16 7 9.5 17 0 17 C-9.5 17 -16 7 -15.6 -6 Z" fill={KULIT} />
          <path d="M9 -15 C14 -13 15.6 -10 15.6 -6 C16 7 9.5 17 0 17 C9 12 13 0 9 -15 Z" fill={KULIT_TUA} opacity=".28" />
        </>
      )}

      {tokoh === 'ustadz' && <path d={`M-15.4 1 C-14 7 -10 8.5 -6 7 C-3 5.6 3 5.6 6 7 C10 8.5 14 7 15.4 1 C16 12 9 21 0 21 C-9 21 -16 12 -15.4 1 Z`} fill={RAMBUT} />}

      <g transform={`translate(${hadap * 4} 0)`}>
        <path d="M-9.4 -4.8 C-7.8 -6.6 -5 -6.6 -3.6 -5.4 M9.4 -4.8 C7.8 -6.6 5 -6.6 3.6 -5.4" fill="none" stroke={RAMBUT} strokeWidth={putri ? 1.1 : 1.7} strokeLinecap="round" />
        {pejam ? (
          <path d="M-9 1.5 C-7.5 3.8 -4.8 3.8 -3.4 1.5 M9 1.5 C7.5 3.8 4.8 3.8 3.4 1.5" fill="none" stroke={RAMBUT} strokeWidth="1.5" strokeLinecap="round" />
        ) : (
          <g className={k.kedip} style={{ animationDelay: `${jeda}s` }}>
            <ellipse cx="-6.2" cy="1.2" rx="2.5" ry="3.3" fill={RAMBUT} /><ellipse cx="6.2" cy="1.2" rx="2.5" ry="3.3" fill={RAMBUT} />
            <circle cx="-5.4" cy="0" r="1" fill="#fff" /><circle cx="7" cy="0" r="1" fill="#fff" /><circle cx="-7" cy="2.6" r=".5" fill="#fff" /><circle cx="5.4" cy="2.6" r=".5" fill="#fff" />
            {putri && <path d="M-8.6 -.4 L-10.4 -1.6 M8.6 -.4 L10.4 -1.6" stroke={RAMBUT} strokeWidth="1.2" strokeLinecap="round" />}
          </g>
        )}
        <ellipse cx="-9.6" cy="6.4" rx="2.9" ry="1.8" fill="#e5735a" opacity={tokoh === 'ustadz' ? 0 : .42} /><ellipse cx="9.6" cy="6.4" rx="2.9" ry="1.8" fill="#e5735a" opacity={tokoh === 'ustadz' ? 0 : .42} />
        <path d="M-1.3 4.7 C-.6 5.6 .8 5.6 1.5 4.7" fill="none" stroke={KULIT_TUA} strokeWidth="1.3" strokeLinecap="round" />
        {tawa ? (
          <>
            <path d="M-4.6 8.6 C-3 9.4 3 9.4 4.6 8.6 C4.2 14 -4.2 14 -4.6 8.6 Z" fill="#7c2d25" /><path d="M-4.2 8.7 C-2.6 9.4 2.6 9.4 4.2 8.7 L3.8 10.3 C2 10.9 -2 10.9 -3.8 10.3 Z" fill="#fff" />
          </>
        ) : (
          <path d="M-3.4 9.2 C-1.8 11.6 1.8 11.6 3.4 9.2" fill="none" stroke={tokoh === 'ustadz' ? '#e98f78' : '#8a3a2c'} strokeWidth="1.5" strokeLinecap="round" />
        )}
      </g>

      {tokoh === 'bapak' && <path d="M-16.4 0 C-20 -16 -11 -25 1 -24.5 C14 -24 20 -14 16.4 0 C15.5 -5 14 -8 11 -10 C4 -7 -5 -8 -9 -12 C-12 -9 -15 -6 -16.4 0 Z" fill={RAMBUT} />}
      {(tokoh === 'putra' || tokoh === 'ustadz') && (
        <>
          <path d="M-16 -1 C-16.8 -6 -16.5 -10 -15.5 -13 H15.5 C16.5 -10 16.8 -6 16 -1 C14.8 -5 14.5 -7 13.5 -8 H-13.5 C-14.5 -7 -14.8 -5 -16 -1 Z" fill={RAMBUT} />
          <path d="M-16.6 -8 C-17 -15 -16 -21 -14.6 -25.5 C-6 -28.5 6 -28.5 14.6 -25.5 C16 -21 17 -15 16.6 -8 C7 -11.5 -7 -11.5 -16.6 -8 Z" fill={tokoh === 'ustadz' ? '#fff' : PECI} />
          <path d="M8 -27.3 C10.5 -27 12.6 -26.3 14.6 -25.5 C16 -21 17 -15 16.6 -8 C14 -9 11.5 -9.7 9 -10.1 C10.3 -16 10 -22 8 -27.3 Z" fill={TEDUH} opacity={tokoh === 'ustadz' ? .12 : .45} />
          {tokoh === 'ustadz' ? (
            <path d="M-16.7 -12 C-7 -15.3 7 -15.3 16.7 -12" fill="none" stroke="#c9d6cf" strokeWidth="1.4" strokeDasharray="2 1.6" />
          ) : (
            <path d="M-11.5 -23.5 C-12.5 -20 -13 -16 -13 -13" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" opacity=".22" />
          )}
        </>
      )}
    </>
  );
};

/** Lengan berlengan panjang dengan tangan di ujungnya. */
export const Lengan = ({ d, x, y, putar = 0, warna }: { d: string; x: number; y: number; putar?: number; warna: string }) => (
  <>
    <g transform={`translate(${x} ${y}) rotate(${putar})`}><path d="M-2 -1.5 L-4.8 1.8" stroke={KULIT_TUA} strokeWidth="3" strokeLinecap="round" /><ellipse cy="1.4" rx="4" ry="4.8" fill={KULIT} /></g>
    <path d={d} fill="none" stroke={TEDUH} strokeOpacity=".2" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={warna} strokeWidth="9.4" strokeLinecap="round" strokeLinejoin="round" />
  </>
);

/** Baju dari bahu (y -63) sampai pinggang (y -29). */
export const Baju = ({ tokoh = 'putra', warna, hias = '#f2b632', belakang = false }: { tokoh?: Tokoh; warna: string; hias?: string; belakang?: boolean }) => (
  <>
    <path d="M-5 -70 H5 V-60 H-5 Z" fill={KULIT_TUA} />
    <path d="M-10 -63.5 C-17 -61.5 -18.5 -54 -17.5 -30 C-8 -27 8 -27 17.5 -30 C18.5 -54 17 -61.5 10 -63.5 C5 -60 -5 -60 -10 -63.5 Z" fill={warna} />
    {belakang ? null : tokoh === 'bapak' ? (
      <>
        {[[-12, -54], [-6, -46], [-12, -38], [6, -46], [12, -54], [12, -38], [-5, -33], [5, -33]].map(([x, y]) => (
          <path key={`${x}${y}`} d={`M${x} ${y - 3.6} c2.2 1.2 2.2 2.4 0 3.6 c-2.2 -1.2 -2.2 -2.4 0 -3.6 Z M${x} ${y + 3.6} c2.2 -1.2 2.2 -2.4 0 -3.6 c-2.2 1.2 -2.2 2.4 0 3.6 Z M${x - 3.6} ${y} c1.2 -2.2 2.4 -2.2 3.6 0 c-1.2 2.2 -2.4 2.2 -3.6 0 Z M${x + 3.6} ${y} c-1.2 -2.2 -2.4 -2.2 -3.6 0 c1.2 2.2 2.4 2.2 3.6 0 Z`} fill={hias} />
        ))}
        <path d="M-7.5 -64.5 L0 -56 L7.5 -64.5 L10 -61 L3 -52.5 L0 -56 L-3 -52.5 L-10 -61 Z" fill={warna} stroke={TEDUH} strokeOpacity=".3" strokeWidth=".9" strokeLinejoin="round" />
        <path d="M0 -55 V-28" stroke={TEDUH} strokeOpacity=".3" />
      </>
    ) : (
      <>
        <path d="M-7 -65 C-4 -61.5 4 -61.5 7 -65 L7.5 -61 C4 -57 -4 -57 -7.5 -61 Z" fill={warna} stroke={TEDUH} strokeOpacity=".22" strokeWidth=".9" />
        <path d="M-3.5 -57.5 V-41 L0 -38 L3.5 -41 V-57.5" fill="none" stroke={hias} strokeWidth="1.3" strokeLinejoin="round" />
        <circle cy="-54" r=".9" fill={hias} /><circle cy="-49" r=".9" fill={hias} /><circle cy="-44" r=".9" fill={hias} />
      </>
    )}
    <path d="M11 -63.2 C17 -61.5 18.5 -54 17.5 -30 C15.5 -29.3 13 -28.7 10.5 -28.3 C13 -41 13.5 -53 11 -63.2 Z" fill={TEDUH} opacity=".13" />
  </>
);

const Kaki = ({ sepatu }: { sepatu?: boolean }) => (
  <>
    {[-8, 8].map((x) => <g key={x}><ellipse cx={x} cy="-1.4" rx="7" ry="2.6" fill={sepatu ? RAMBUT : '#5b4a35'} />{sepatu ? <path d={`M${x - 6.5} -1.5 C${x - 6} -7 ${x + 6} -7 ${x + 6.5} -1.5 Z`} fill={RAMBUT} /> : <><ellipse cx={x} cy="-3.4" rx="5.4" ry="2.8" fill={KULIT} /><path d={`M${x - 5} -3 C${x - 2} -6.4 ${x + 2} -6.4 ${x + 5} -3`} fill="none" stroke="#5b4a35" strokeWidth="1.5" /></>}</g>)}
  </>
);

/** Bawahan: sarung kotak-kotak, celana, atau gamis. */
export const Bawahan = ({ tokoh = 'putra', warna }: { tokoh?: Tokoh; warna: string }) => {
  if (tokoh === 'bapak') return <><Kaki sepatu /><path d="M-15.5 -34 H15.5 L14.5 -4 H2.5 L0 -22 L-2.5 -4 H-14.5 Z" fill={warna} /><path d="M9 -34 H15.5 L14.5 -4 H10 Z" fill={TEDUH} opacity=".2" /></>;
  if (tokoh === 'putri') return (
    <>
      <Kaki sepatu />
      <path d="M-13 -52 C-15 -30 -18 -16 -20.5 -4.5 C-8 -1.5 8 -1.5 20.5 -4.5 C18 -16 15 -30 13 -52 Z" fill={warna} />
      <path d="M-7 -34 C-8 -22 -9 -12 -10.5 -3 M4 -32 C5 -20 6 -12 7 -2.8" fill="none" stroke={TEDUH} strokeOpacity=".2" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M10 -40 L13 -44 C15 -28 18 -16 20.5 -4.5 L13 -3.2 C12.5 -16 12 -28 10 -40 Z" fill={TEDUH} opacity=".14" />
    </>
  );
  return (
    <>
      <Kaki />
      <path d="M-16 -34 H16 C17.5 -22 18 -13 17.5 -5 C6 -2.5 -6 -2.5 -17.5 -5 C-18 -13 -17.5 -22 -16 -34 Z" fill={warna} />
      <path d="M-17.3 -22 C-6 -19.5 6 -19.5 17.3 -22 M-17.8 -12 C-6 -9.5 6 -9.5 17.8 -12 M-10.5 -30 L-11.5 -3.8 M11 -30 L12 -3.8" fill="none" stroke="#fff" strokeOpacity=".38" strokeWidth="1.5" />
      <path d="M-17.3 -19.5 C-6 -17 6 -17 17.3 -19.5 M-17.8 -9.5 C-6 -7 6 -7 17.8 -9.5" fill="none" stroke={TEDUH} strokeOpacity=".28" strokeWidth="1.1" />
      <path d="M-4.5 -30 H4.5 L6 -3.2 H-5.5 Z" fill={TEDUH} opacity=".17" />
    </>
  );
};

/** Kerudung yang menutup bahu dan dada. */
const Juntai = ({ warna }: { warna: string }) => (
  <>
    <path d="M-15 -70 C-20 -60 -23 -48 -21 -39 C-9 -31 9 -31 21 -39 C23 -48 20 -60 15 -70 Z" fill={warna} />
    <path d="M-10 -58 C-4 -50 6 -46 15 -46 M-13 -50 C-6 -42 2 -39 9 -38" fill="none" stroke={TEDUH} strokeOpacity=".16" strokeWidth="1.3" strokeLinecap="round" />
    <path d="M13 -66 C19 -58 23 -48 21 -39 C18 -37 15 -35.5 12 -34.7 C16 -45 16 -56 13 -66 Z" fill={TEDUH} opacity=".1" />
  </>
);

interface Tangan {
  d: string;
  x: number;
  y: number;
  putar?: number;
  className?: string;
}

export interface OrangProps extends KepalaProps {
  x?: number;
  y?: number;
  s?: number;
  balik?: boolean;
  atasan?: string;
  bawahan?: string;
  hias?: string;
  /** Lengan di sisi kiri dan kanan gambar. `null` berarti digambar sendiri. */
  kiri?: Tangan | null;
  kanan?: Tangan | null;
  miring?: number;
  duduk?: boolean;
  children?: ReactNode;
}

const TURUN: Tangan = { d: 'M14 -57 C19 -50 20 -44 19.5 -38', x: 19.6, y: -32 };

export const Orang = ({ x = 0, y = 0, s = 1, balik = false, tokoh = 'putra', atasan = '#fffdf7', bawahan = '#c4523a', hias, kiri = TURUN, kanan = TURUN, miring = 0, duduk = false, children, ...muka }: OrangProps) => {
  const putri = tokoh === 'putri';
  const lengan = (t: Tangan, cerminkan: boolean) => (
    <g transform={cerminkan ? 'scale(-1 1)' : undefined}><g className={t.className}><Lengan d={t.d} x={t.x} y={t.y} putar={t.putar} warna={putri ? bawahan : atasan} /></g></g>
  );
  const turun = (t: Tangan | null) => t === TURUN;
  return (
    <g transform={`translate(${x} ${y}) scale(${balik ? -s : s} ${s})`}>
      {duduk ? (
        <>
          <path d="M-23 -2 C-30 -14 -18 -24 0 -24 C18 -24 30 -14 23 -2 C12 2 -12 2 -23 -2 Z" fill={bawahan} />
          <path d="M-21 -6 C-10 -14 4 -12 14 -2 M21 -7 C13 -13 6 -13 0 -10" fill="none" stroke={TEDUH} strokeOpacity=".25" strokeWidth="1.6" strokeLinecap="round" />
          {!putri && <path d="M-25 -12 C-18 -19 -10 -20 -4 -20 M25 -12 C18 -19 10 -20 4 -20" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="1.5" />}
        </>
      ) : <Bawahan tokoh={tokoh} warna={bawahan} />}
      <g transform={duduk ? 'translate(0 17)' : undefined}>
        {putri && duduk && <path d="M-14 -56 L-17 -30 H17 L14 -56 Z" fill={bawahan} />}
        {putri && turun(kiri) && lengan(TURUN, true)}{putri && turun(kanan) && lengan(TURUN, false)}
        {putri ? <Juntai warna={atasan} /> : <Baju tokoh={tokoh} warna={atasan} hias={hias} belakang={muka.belakang} />}
        {!putri && turun(kiri) && lengan(TURUN, true)}{!putri && turun(kanan) && lengan(TURUN, false)}
        <g transform={`translate(0 -80) rotate(${miring})`}><Kepala tokoh={tokoh} kerudung={atasan} {...muka} /></g>
        {children}
        {kiri && !turun(kiri) && lengan(kiri, true)}{kanan && !turun(kanan) && lengan(kanan, false)}
      </g>
    </g>
  );
};

/** Al-Qur'an di atas rehal. */
export const Rehal = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-17 0 L13 -17 M17 0 L-13 -17" stroke="#5b4a35" strokeWidth="5.4" strokeLinecap="round" /><path d="M-17 0 L13 -17 M17 0 L-13 -17" stroke="#a5825a" strokeWidth="3" strokeLinecap="round" />
    <path d="M0 -11 L-27 -20 V-31 H27 V-20 Z" fill="#065f46" />
    <path d="M0 -13 C-8 -20 -17 -23 -26 -23 V-34 C-17 -34 -8 -31 0 -25 C8 -31 17 -34 26 -34 V-23 C17 -23 8 -20 0 -13 Z" fill="#fffdf7" stroke="#f2b632" strokeWidth="1.4" strokeLinejoin="round" />
    <path d="M0 -25 V-13" stroke="#c9d6cf" strokeWidth="1.4" />
  </g>
);

interface SantriProps {
  x: number;
  y: number;
  s?: number;
  putri?: boolean;
  sarung?: string;
  atasan?: string;
}

const jeda = (x: number) => -((Math.abs(x) * 7) % 46) / 10;

/** Santri berdiri kecil untuk pemandangan, tingginya sekitar 50. `polos` berarti tidak membawa buku. */
export const Santri = ({ x, y, s = 1, putri = false, sarung, atasan, polos = false, belakang = false }: SantriProps & { polos?: boolean; belakang?: boolean }) => (
  <Orang x={x} y={y} s={+(s * 0.46).toFixed(3)} tokoh={putri ? 'putri' : 'putra'} atasan={atasan} bawahan={sarung} belakang={belakang} jeda={jeda(x)} kanan={polos || belakang ? undefined : { d: putri ? 'M17 -47 C21 -43 21 -39 17 -36' : 'M14 -57 C21 -50 22 -42 17 -37', x: 12, y: -34, putar: 60 }}>
    {!polos && !belakang && <><rect x="2" y="-50" width="15" height="19" rx="1.5" fill="#f2b632" transform="rotate(-8 9 -40)" /><path d="M5 -48 L7.5 -31" stroke="#b9831a" strokeWidth="1.5" /></>}
  </Orang>
);

/** Orang duduk bersila. Ustadz memakai peci putih. */
export const Duduk = ({ x, y, s = 1, putri = false, sarung, atasan, ustadz = false, rehal = false, angguk = false }: SantriProps & { ustadz?: boolean; rehal?: boolean; angguk?: boolean }) => {
  const pangku = { d: putri ? 'M18 -45 C20 -41 19 -38 17 -36' : 'M14 -57 C20 -50 21 -42 17 -37', x: 13, y: -33, putar: 40 };
  return (
    <>
      <g transform={`translate(${x} ${y})`}><g className={angguk ? k.angguk : undefined} style={{ animationDelay: `${jeda(x)}s` }}><Orang s={+(s * 0.47).toFixed(3)} duduk tokoh={putri ? 'putri' : ustadz ? 'ustadz' : 'putra'} atasan={atasan} bawahan={sarung} jeda={jeda(x)} kiri={pangku} kanan={pangku} /></g></g>
      {rehal && <Rehal x={x} y={y + 4 * s} s={+(s * 0.42).toFixed(3)} />}
    </>
  );
};
