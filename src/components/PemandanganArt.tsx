import type { CSSProperties, ReactNode } from 'react';
import { Adegan } from './Adegan';
import k from './Kartun.module.css';
import { Duduk } from './KartunArt';
import { C, Kelapa } from './PendaftaranArt';

const BIRU = '#3b6ea5';
const KAYU_TUA = '#5b4a35';

const tunda = (detik: number): CSSProperties => ({ animationDelay: `${detik}s` });

const Awan = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path className={k.awan} style={tunda(-(x % 26))} d="M0 20 C10 2 40 4 50 16 C64 -2 100 2 108 18 C126 6 152 12 158 26 C182 20 198 32 192 40 H-12 C-22 34 -16 20 0 20 Z" fill="#fff" fillOpacity=".8" /></g>
);

const Pohon = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-5 0 C-3 -20 -4 -34 -6 -48 H6 C4 -34 3 -20 6 0 Z" fill={KAYU_TUA} />
    <g className={k.goyang} style={{ transformOrigin: '0 -48px', ...tunda(-(x % 45) / 10) }}><path d="M-34 -48 C-46 -62 -34 -82 -20 -80 C-18 -98 14 -102 20 -84 C38 -86 46 -62 32 -48 C20 -40 -22 -40 -34 -48 Z" fill="#0b5a43" />
    <path d="M-20 -58 C-24 -68 -12 -76 -4 -72 M8 -60 C12 -72 24 -72 26 -64" fill="none" stroke={C.leaf} strokeWidth="4" strokeLinecap="round" /></g>
  </g>
);

interface LatarProps {
  tinggi?: number;
  matahari: [number, number];
  gunung: number;
  awan: [number, number, number?][];
  children: ReactNode;
}

/** Langit, gunung, dan bukit. Bagian bawahnya melebur ke latar halaman (#e4f3ea). */
const Latar = ({ tinggi = 340, matahari: [mx, my], gunung, awan, children }: LatarProps) => (
  <Adegan viewBox={`0 0 1440 ${tinggi + 52}`} preserveAspectRatio="xMidYMax slice" className="mt-4 -mb-px h-60 w-full md:h-92 lg:h-auto">
    <circle className={k.sinar} cx={mx} cy={my} r="50" fill={C.gold} opacity=".16" /><circle cx={mx} cy={my} r="36" fill={C.gold} />
    <g transform={`translate(${gunung} ${tinggi - 340})`}>
      <path d="M-470 340 C-290 250 -150 120 -40 52 C-18 38 12 38 36 54 C150 132 310 250 510 340 Z" fill="#3a9a7b" />
      <path d="M0 42 C12 42 26 47 36 54 C150 132 310 250 510 340 H140 C80 230 48 130 0 42 Z" fill="#2f8b6e" />
    </g>
    {awan.map(([x, y, s]) => <Awan key={x} x={x} y={y} s={s} />)}
    <g className={k.burung} fill="none" stroke="#06382f" strokeOpacity=".65" strokeWidth="2.4" strokeLinecap="round">
      {[[560, 56], [590, 72], [612, 50]].map(([x, y], i) => <path key={x} className={k.kepak} style={tunda(-i * 0.2)} d={`M${x - 9} ${y} q4.5 -6 9 0 q4.5 -6 9 0`} />)}
    </g>
    <g transform={`translate(0 ${tinggi - 340})`}>
      <path d="M0 232 C180 190 330 222 520 212 C760 200 980 224 1160 202 C1280 188 1380 196 1440 206 V340 H0 Z" fill="#23805f" />
      <path d="M0 268 C260 240 480 262 720 256 C980 250 1200 266 1440 248 V340 H0 Z" fill="#1f9067" />
    </g>
    {children}
    <g transform={`translate(0 ${tinggi - 340})`}>
      <path d="M0 350 C220 336 460 340 700 352 C960 365 1220 362 1440 344 V392 H0 Z" fill="#7cc9a1" />
      <path d="M0 362 C260 352 480 346 740 360 C1000 374 1220 374 1440 358 V392 H0 Z" fill="#b3e0c8" />
      <path d="M0 376 C240 364 500 360 760 372 C1020 384 1240 384 1440 371 V393 H0 Z" fill="#e4f3ea" />
    </g>
  </Adegan>
);

const Tanah = ({ y = 340 }: { y?: number }) => (
  <path d={`M0 ${y - 54} C300 ${y - 68} 520 ${y - 58} 720 ${y - 60} C980 ${y - 62} 1200 ${y - 52} 1440 ${y - 62} V${y + 52} H0 Z`} fill="#35a876" />
);

const Lengkung = ({ x, y, w = 11, h = 52 }: { x: number; y: number; w?: number; h?: number }) => (
  <path d={`M${x - w} ${y} V${y - h * 0.62} C${x - w} ${y - h * 0.8} ${x - w * 0.36} ${y - h * 0.88} ${x} ${y - h} C${x + w * 0.36} ${y - h * 0.88} ${x + w} ${y - h * 0.8} ${x + w} ${y - h * 0.62} V${y} Z`} fill={C.forest} />
);

export const NgajiDiBawahPohon = () => (
  <Latar matahari={[400, 84]} gunung={930} awan={[[200, 110, 0.9], [1050, 90, 0.8]]}>
    <path d="M878 194 H1010 V274 H878 Z" fill={C.sand} />
    <path d="M864 198 L890 168 H998 L1024 198 Z" fill={C.clay} />
    {[894, 920, 946, 972, 996].map((x) => <rect key={x} x={x - 7} y="214" width="13" height="18" fill={C.forest} />)}
    <path d="M448 204 H532 V274 H448 Z" fill={C.paper} />
    <path d="M440 196 H540 V207 H440 Z" fill={C.gold} />
    <path d="M464 196 C458 172 474 162 490 146 C506 162 522 172 516 196 Z" fill={C.mint} />
    <path d="M490 146 V132" stroke={C.gold} strokeWidth="3" /><circle cx="490" cy="129" r="4" fill={C.gold} />
    <Lengkung x={470} y={274} w={8} h={42} /><Lengkung x={490} y={274} w={9} h={48} /><Lengkung x={510} y={274} w={8} h={42} />
    <Tanah />

    <path d="M690 300 C704 262 700 226 688 190 L714 204 L720 168 L730 204 L756 184 C740 226 738 262 754 300 C734 292 712 292 690 300 Z" fill={KAYU_TUA} />
    <path d="M590 178 C556 158 574 112 614 116 C612 70 668 48 700 70 C728 34 790 46 800 82 C848 72 886 112 864 146 C878 182 834 202 806 190 C780 210 742 206 722 192 C690 210 650 206 638 188 C620 192 602 190 590 178 Z" fill="#0b5a43" />
    <path d="M620 150 C616 128 640 118 658 130 M688 106 C692 84 722 80 734 98 M770 134 C772 112 802 108 814 126 M700 162 C710 146 734 146 742 160" fill="none" stroke={C.leaf} strokeWidth="6" strokeLinecap="round" />

    {[640, 700, 760, 820].map((x, i) => <path key={x} className={k.daun} style={{ transformBox: 'fill-box', transformOrigin: '50% 50%', ...tunda(-i * 2.3) }} d={`M${x} 140 c5 -5 11 -3 12 2 c-4 5 -10 4 -12 -2 Z`} fill={i % 2 ? '#7cc9a1' : C.gold} />)}
    <ellipse cx="722" cy="314" rx="178" ry="17" fill={C.sand} />
    <ellipse cx="722" cy="314" rx="166" ry="13" fill="none" stroke={C.clay} strokeWidth="2" opacity=".6" />
    <Duduk x={722} y={306} s={1.42} angguk ustadz sarung={C.forest} rehal />
    <Duduk x={590} y={316} s={1.24} angguk sarung={BIRU} atasan={C.mint} rehal />
    <Duduk x={634} y={323} s={1.24} angguk rehal />
    <Duduk x={678} y={327} s={1.2} angguk sarung={C.leaf} rehal />
    <Duduk x={766} y={327} s={1.2} angguk putri sarung={C.clay} rehal />
    <Duduk x={810} y={323} s={1.24} angguk putri sarung={C.forest} atasan="#fff" rehal />
    <Duduk x={854} y={316} s={1.24} angguk putri sarung={BIRU} atasan={C.mint} rehal />
    <Kelapa x={250} y={290} />
    <Kelapa x={1140} y={286} s={0.9} />
    <Pohon x={1290} y={298} s={1.1} />
  </Latar>
);
