// Empat gambar bergerak untuk "Nilai yang Kami Pegang" di halaman Tentang.
import { Adegan } from './Adegan';
import { Lengan, Orang, Rehal } from './KartunArt';
import k from './Kartun.module.css';
import { C } from './PendaftaranArt';

const BIRU = '#3b6ea5';
const KAYU = '#8a6a44';

const Tanaman = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -18 C-3 -36 -16 -42 -20 -54 C-6 -52 1 -42 0 -28 C0 -46 8 -58 18 -62 C20 -46 12 -32 0 -18 Z" fill={C.leaf} /><path d="M0 -20 C2 -36 8 -46 15 -56 M-1 -24 C-3 -36 -9 -44 -16 -50" fill="none" stroke={C.forest} strokeWidth="1.4" />
    <path d="M-13 -20 H13 L10 0 H-10 Z" fill={C.clay} /><path d="M-15 -23 H15 V-17 H-15 Z" fill="#d9674d" />
  </g>
);

const GAMBAR = {
  quran: (
    <>
      <path d="M0 0 H320 V200 H0 Z" fill="#dff0e6" />
      <path d="M92 170 V84 C92 44 138 40 160 8 C182 40 228 44 228 84 V170 Z" fill="#fff" /><path d="M102 170 V86 C102 54 142 48 160 24 C178 48 218 54 218 86 V170 Z" fill="#bfe3d0" />
      <path d="M160 24 V170 M102 100 H218" stroke="#fff" strokeWidth="3" />
      <path d="M0 158 H320 V200 H0 Z" fill="#a9d9bf" /><path d="M36 172 H284 L304 194 H16 Z" fill={C.clay} /><path d="M42 177 H278 L290 189 H30 Z" fill="none" stroke={C.gold} strokeWidth="2" strokeDasharray="7 4" />
      <g transform="translate(104 180)"><g className={k.angguk}><Orang s={1.34} duduk atasan={C.paper} bawahan={BIRU} hadap={0.25} miring={5} tawa kiri={{ d: 'M14 -57 C20 -50 21 -42 17 -37', x: 13, y: -33, putar: 40 }} kanan={{ d: 'M14 -57 C20 -50 21 -42 17 -37', x: 13, y: -33, putar: 40 }} /></g></g>
      <g transform="translate(216 180)"><g className={k.angguk} style={{ animationDelay: '-1.7s' }}><Orang s={1.34} tokoh="putri" duduk atasan="#fff" bawahan={C.leaf} hadap={-0.25} miring={-5} tawa jeda={-2} kiri={{ d: 'M18 -45 C20 -41 19 -38 17 -36', x: 13, y: -33, putar: 40 }} kanan={{ d: 'M18 -45 C20 -41 19 -38 17 -36', x: 13, y: -33, putar: 40 }} /></g></g>
      <Rehal x={104} y={190} s={1.1} /><Rehal x={216} y={190} s={1.1} />
    </>
  ),
  salam: (
    <>
      <path d="M0 0 H320 V200 H0 Z" fill="#fbeed2" /><circle cx="160" cy="96" r="86" fill="#fdf7e6" />
      <path d="M0 166 H320 V200 H0 Z" fill="#a9d9bf" /><Tanaman x={32} y={178} /><Tanaman x={290} y={178} />
      <ellipse cx="96" cy="183" rx="31" ry="5" fill={C.ink} opacity=".12" /><ellipse cx="226" cy="183" rx="34" ry="5" fill={C.ink} opacity=".12" />
      <g transform="translate(96 183)"><g className={k.napas}><Orang s={1.22} atasan="#8fcfb2" hias="#fff" bawahan={BIRU} hadap={0.8} tawa kiri={{ d: 'M14 -57 C22 -48 18 -43 8 -45', x: 1, y: -47, putar: 80 }} /></g></g>
      <g transform="translate(226 183)"><g className={k.napas} style={{ animationDelay: '-1.2s' }}><Orang s={1.4} tokoh="ustadz" atasan="#fff" hias={C.leaf} bawahan={C.forest} hadap={-0.8} tawa jeda={-2} kiri={{ d: 'M14 -57 C22 -48 18 -43 8 -45', x: 1, y: -47, putar: 80 }} /></g></g>
      <g className={k.ucap} style={{ transformOrigin: '0% 100%' }}><path d="M128 14 H190 a7 7 0 0 1 7 7 V45 a7 7 0 0 1 -7 7 H138 L126 63 L129 52 H128 a7 7 0 0 1 -7 -7 V21 a7 7 0 0 1 7 -7 Z" fill={C.leaf} /><text x="159" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff"><tspan>Assalamu</tspan><tspan x="159" dy="15">&apos;alaikum</tspan></text></g>
      <g className={k.ucap} style={{ transformOrigin: '100% 100%', animationDelay: '4s' }}><path d="M126 14 H190 a7 7 0 0 1 7 7 V45 a7 7 0 0 1 -7 7 L194 63 L180 52 H126 a7 7 0 0 1 -7 -7 V21 a7 7 0 0 1 7 -7 Z" fill="#fff" /><text x="158" y="30" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.forest}><tspan>Wa&apos;alaikum</tspan><tspan x="158" dy="15">salam</tspan></text></g>
    </>
  ),
  inovatif: (
    <>
      <path d="M0 0 H320 V200 H0 Z" fill="#d8ecf2" /><circle cx="160" cy="92" r="86" fill="#e9f5f8" />
      <g className={k.apung}>
        <rect x="18" y="34" width="82" height="62" rx="8" fill="#fff" /><path d="M28 86 H90" stroke={C.line} strokeWidth="2" strokeLinecap="round" />
        <path className={k.batang} d="M32 84 V70 h10 v14 Z" fill={C.mint} /><path className={k.batang} style={{ animationDelay: '.2s' }} d="M47 84 V60 h10 v24 Z" fill={C.leaf} /><path className={k.batang} style={{ animationDelay: '.4s' }} d="M62 84 V52 h10 v32 Z" fill={C.forest} /><path className={k.batang} style={{ animationDelay: '.6s' }} d="M77 84 V42 h10 v42 Z" fill={C.gold} />
      </g>
      <g className={k.apung} style={{ animationDelay: '-1.4s' }}>
        <circle cx="262" cy="62" r="33" fill="#fff" /><path d="M262 40 a17 17 0 0 1 9 31 V76 H253 V71 a17 17 0 0 1 9 -31 Z" fill={C.gold} /><path d="M255 81 H269 M258 86 H266" stroke={C.ink} strokeWidth="3" strokeLinecap="round" /><path d="M255 54 C256 50 259 48 262 48" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      <Orang x={160} y={195} s={1.4} atasan={C.leaf} bawahan={BIRU} tawa miring={-3} kiri={null} kanan={null} />
      <path d="M0 164 H320 V200 H0 Z" fill={KAYU} /><path d="M0 164 H320 V171 H0 Z" fill="#a5825a" />
      <g transform="translate(160 195) scale(1.4)"><Lengan d="M-14 -57 C-22 -50 -28 -42 -28 -36" x={-27} y={-31} warna={C.leaf} /><Lengan d="M14 -57 C22 -50 28 -42 28 -36" x={27} y={-31} warna={C.leaf} /></g>
      <path d="M118 124 a5 5 0 0 1 5 -5 H197 a5 5 0 0 1 5 5 V165 H118 Z" fill="#dfe7e9" /><path d="M118 124 a5 5 0 0 1 5 -5 H197 a5 5 0 0 1 5 5 V129 H118 Z" fill="#fff" /><path d="M108 163 H212 L208 169 H112 Z" fill="#b3c1c5" /><circle cx="160" cy="143" r="6" fill={C.leaf} />
      <Tanaman x={274} y={167} s={0.8} /><path d="M40 146 H66 V160 C66 166 40 166 40 160 Z" fill={C.clay} /><path d="M66 149 C75 148 75 160 65 159" fill="none" stroke={C.clay} strokeWidth="3" />
    </>
  ),
  mitra: (
    <>
      <path d="M0 0 H320 V200 H0 Z" fill="#dff0e6" /><circle cx="160" cy="92" r="84" fill="#f1f9f4" />
      <path d="M0 166 H320 V200 H0 Z" fill="#a9d9bf" /><Tanaman x={36} y={178} /><Tanaman x={286} y={178} />
      <ellipse cx="108" cy="183" rx="34" ry="5" fill={C.ink} opacity=".12" /><ellipse cx="212" cy="183" rx="34" ry="5" fill={C.ink} opacity=".12" />
      <Orang x={108} y={183} s={1.42} atasan={C.paper} bawahan={C.forest} hias={C.leaf} hadap={0.7} miring={3} tawa kanan={null} />
      <Orang x={212} y={183} s={1.42} balik tokoh="bapak" atasan="#8a3f2b" hias={C.gold} bawahan="#33474a" hadap={0.7} miring={3} tawa jeda={-2} kanan={null} />
      <g className={k.salam}>
        <g transform="translate(212 183) scale(-1.42 1.42)"><Lengan d="M14 -57 C17 -48 23 -44 30 -43" x={35.5} y={-43} putar={-84} warna="#8a3f2b" /></g>
        <g transform="translate(108 183) scale(1.42)"><Lengan d="M14 -57 C17 -48 23 -44 30 -43" x={35.5} y={-43} putar={-84} warna={C.paper} /></g>
      </g>
    </>
  ),
};

export type JenisNilai = keyof typeof GAMBAR;

export const GambarNilai = ({ jenis }: { jenis: JenisNilai }) => <Adegan>{GAMBAR[jenis]}</Adegan>;
