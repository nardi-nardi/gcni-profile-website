'use client';

import { useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { Santri } from './KartunArt';
import { C, Kelapa } from './PendaftaranArt';

const KAYU = '#8a6a44';
const KAYU_TUA = '#5b4a35';
const TUA = '#0b5a43';
const AIR = '#9fd3e0';
const GENTENG_TUA = '#a23f2b';

/* ---------- Bangunan di tiap titik, berdiri di y = 140 ---------- */

const Bendera = ({ x, y, t }: { x: number; y: number; t: number }) => (
  <>
    <path d={`M${x} ${y} V${y - t}`} stroke={KAYU_TUA} strokeWidth="2.5" />
    <path d={`M${x + 1} ${y - t} h20 v7 h-20 Z`} fill="#d64533" />
    <path d={`M${x + 1} ${y - t + 7} h20 v7 h-20 Z`} fill="#fff" />
  </>
);

const Pohon = ({ x, y, s = 1, warna = TUA }: { x: number; y: number; s?: number; warna?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-3 0 L-2 -18 H2 L3 0 Z" fill={KAYU_TUA} />
    <path d="M-17 -18 C-24 -28 -17 -39 -9 -38 C-8 -50 9 -51 12 -40 C22 -40 25 -27 17 -18 C10 -13 -10 -13 -17 -18 Z" fill={warna} />
    <path d="M-10 -25 C-12 -31 -5 -35 -1 -32" fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="2.6" strokeLinecap="round" />
  </g>
);

const Pintu = ({ x, y, w, h, warna = C.forest }: { x: number; y: number; w: number; h: number; warna?: string }) => (
  <path d={`M${x - w} ${y} V${y - h * 0.6} C${x - w} ${y - h * 0.8} ${x - w * 0.4} ${y - h * 0.86} ${x} ${y - h} C${x + w * 0.4} ${y - h * 0.86} ${x + w} ${y - h * 0.8} ${x + w} ${y - h * 0.6} V${y} Z`} fill={warna} />
);

const BANGUNAN: ReactNode[] = [
  // Saung bambu
  <>
    <path d="M58 104 V138 M88 104 V138 M118 104 V138 M146 104 V138" stroke={KAYU_TUA} strokeWidth="5" />
    <path d="M52 62 H152 V104 H52 Z" fill="#d9b979" />
    <path d="M62 62 V104 M72 62 V104 M82 62 V104 M126 62 V104 M136 62 V104 M146 62 V104" stroke="#b99655" strokeWidth="1.6" />
    <path d="M94 70 H116 V104 H94 Z" fill={KAYU_TUA} />
    <path d="M46 102 H158 V109 H46 Z" fill={KAYU} />
    <path d="M94 109 L88 138 M116 109 L122 138 M92.5 118 H117.5 M90.5 127 H119.5" stroke={KAYU} strokeWidth="3.5" />
    <path d="M36 66 L66 26 H138 L168 66 Z" fill="#7a5c3a" />
    <path d="M44 56 H160 M52 46 H152 M59 36 H145" stroke="#5f4529" strokeWidth="2" strokeDasharray="7 4" />
    <path d="M64 26 H140" stroke="#5f4529" strokeWidth="5" strokeLinecap="round" />
    <Bendera x={180} y={140} t={84} />
    <path d="M24 140 V122 M24 130 C16 130 12 125 12 119 C20 119 24 124 24 130 C24 122 29 117 37 117 C37 125 32 129 24 130" fill={C.leaf} stroke={C.leaf} strokeWidth="2.5" strokeLinejoin="round" />
  </>,
  // Musala dan menara
  <>
    <path d="M154 140 V44 H172 V140 Z" fill={C.paper} /><path d="M166 44 H172 V140 H166 Z" fill="#e9e0c8" />
    <path d="M149 40 H177 V48 H149 Z M152 82 H174 V87 H152 Z" fill={C.gold} />
    <path d="M154 40 C151 28 158 23 163 13 C168 23 175 28 172 40 Z" fill={C.leaf} /><path d="M163 13 V5" stroke={C.gold} strokeWidth="2.5" />
    <Pintu x={163} y={72} w={4} h={16} />
    <path d="M34 82 H142 V140 H34 Z" fill={C.paper} /><path d="M28 75 H148 V84 H28 Z" fill={C.gold} />
    <path d="M54 75 C44 48 68 38 88 18 C108 38 132 48 122 75 Z" fill={C.leaf} /><path d="M88 18 C108 38 132 48 122 75 H100 C112 52 104 34 88 18 Z" fill="#0b7556" />
    <path d="M88 18 V6" stroke={C.gold} strokeWidth="3" /><circle cx="88" cy="5" r="3.5" fill={C.gold} />
    <Pintu x={56} y={140} w={9} h={38} /><Pintu x={88} y={140} w={12} h={48} /><Pintu x={120} y={140} w={9} h={38} />
    <path d="M28 134 H148 V140 H28 Z" fill="#e0d6bc" />
  </>,
  // Gedung sekolah dua lantai
  <>
    <path d="M26 56 H166 V140 H26 Z" fill="#f6eed9" /><path d="M26 94 H166 V101 H26 Z" fill={C.leaf} />
    <path d="M16 58 L38 28 H154 L176 58 Z" fill={C.clay} /><path d="M24 49 H168 M31 39 H161" stroke={GENTENG_TUA} strokeWidth="1.6" /><path d="M36 28 H156 M15 58 H177" stroke={GENTENG_TUA} strokeWidth="4" strokeLinecap="round" />
    {[36, 58, 118, 140].map((x) => (
      <g key={x}>
        <path d={`M${x} 68 h16 v18 h-16 Z M${x} 109 h16 v18 h-16 Z`} fill="#8fc3cf" stroke={C.forest} strokeWidth="2" />
        <path d={`M${x + 8} 68 v18 M${x + 8} 109 v18`} stroke={C.forest} strokeWidth="1.4" />
      </g>
    ))}
    <path d="M82 58 L96 42 L110 58 Z" fill={C.paper} /><path d="M82 58 H110 V140 H82 Z" fill={C.paper} />
    <circle cx="96" cy="75" r="7.5" fill="#fff" stroke={C.forest} strokeWidth="2" /><path d="M96 71 V75 L99 77" fill="none" stroke={C.ink} strokeWidth="1.5" strokeLinecap="round" />
    <path d="M86 108 H106 V140 H86 Z" fill={C.forest} /><path d="M96 108 V140" stroke={C.mint} strokeWidth="1.5" />
    <Bendera x={184} y={140} t={104} />
  </>,
  // Warung santri
  <>
    <path d="M40 60 H160 V140 H40 Z" fill="#e8d2a3" /><path d="M46 66 H154 V108 H46 Z" fill="#6b5236" />
    <path d="M46 86 H154" stroke={KAYU} strokeWidth="3" />
    <path d="M54 74 h8 v11 h-8 Z M94 73 h9 v12 h-9 Z M130 75 h12 v10 h-12 Z" fill={C.clay} /><path d="M66 72 h8 v13 h-8 Z M108 75 h8 v10 h-8 Z M54 95 h13 v12 h-13 Z" fill={C.gold} /><path d="M78 75 h11 v10 h-11 Z M119 72 h7 v13 h-7 Z M136 94 h12 v13 h-12 Z" fill={C.leaf} />
    <g transform="translate(100 131) scale(1.050)"><Santri x={0} y={0} atasan={C.mint} /></g>
    <path d="M36 106 H164 V114 H36 Z" fill={KAYU} /><path d="M40 114 H160 V140 H40 Z" fill={C.leaf} /><path d="M66 114 V140 M92 114 V140 M118 114 V140 M144 114 V140" stroke={C.forest} strokeWidth="1.5" />
    <path d="M50 96 h15 v10 h-15 Z" fill={C.paper} /><circle cx="134" cy="101" r="5" fill="#e08a2e" /><circle cx="144" cy="101" r="5" fill="#e08a2e" /><circle cx="139" cy="93" r="5" fill="#ee9d45" />
    <path d="M44 32 H156 L172 62 H28 Z" fill={C.paper} />
    <path d="M44 32 H60 L52 62 H28 Z M76 32 H92 L88.5 62 H64.5 Z M108 32 H124 L135.5 62 H111.5 Z M140 32 H156 L172 62 H148 Z" fill={C.clay} />
    <path d="M28 62 a12 9 0 0 0 24 0 Z M64.5 62 a12 9 0 0 0 24 0 Z M111.5 62 a12 9 0 0 0 24 0 Z M148 62 a12 9 0 0 0 24 0 Z" fill={C.clay} /><path d="M52 62 a6.25 7 0 0 0 12.5 0 Z M88.5 62 a11.5 9 0 0 0 23 0 Z M135.5 62 a6.25 7 0 0 0 12.5 0 Z" fill={C.paper} />
  </>,
  // Pondok lengkap
  <>
    <path d="M118 66 H186 V140 H118 Z" fill="#f6eed9" /><path d="M110 68 L126 46 H178 L194 68 Z" fill={C.clay} /><path d="M109 68 H195" stroke={GENTENG_TUA} strokeWidth="3.5" strokeLinecap="round" />
    {[128, 146, 164].map((x) => <path key={x} d={`M${x} 77 h11 v14 h-11 Z M${x} 101 h11 v14 h-11 Z`} fill="#8fc3cf" stroke={C.forest} strokeWidth="1.6" />)}
    <path d="M10 82 H78 V140 H10 Z" fill={C.paper} /><path d="M6 76 H82 V84 H6 Z" fill={C.gold} /><path d="M22 76 C14 54 32 46 44 30 C56 46 74 54 66 76 Z" fill={C.leaf} /><path d="M44 30 V20" stroke={C.gold} strokeWidth="2.5" /><circle cx="44" cy="19" r="3" fill={C.gold} />
    <Pintu x={24} y={122} w={6} h={26} /><Pintu x={64} y={122} w={6} h={26} />
    <path d="M4 120 H196 V140 H4 Z" fill="#fff" /><path d="M2 116 H198 V122 H2 Z" fill={C.clay} />
    <path d="M14 126 V136 M26 126 V136 M38 126 V136 M50 126 V136 M150 126 V136 M162 126 V136 M174 126 V136 M186 126 V136" stroke={C.mint} strokeWidth="5" />
    <path d="M62 86 H74 V140 H62 Z M126 86 H138 V140 H126 Z" fill="#ead9b0" /><path d="M74 98 H126 V140 H74 Z" fill="#d6ecdf" /><path d="M86 140 L94 116 H106 L114 140 Z" fill="#e6dcc4" />
    <path d="M58 78 H142 V98 H58 Z" fill={C.forest} /><path d="M80 88 H120" stroke={C.gold} strokeWidth="3" strokeLinecap="round" />
    <path d="M48 80 L66 60 H134 L152 80 Z" fill={C.clay} /><path d="M47 80 H153" stroke={GENTENG_TUA} strokeWidth="3.5" strokeLinecap="round" />
    <Santri x={92} y={141} s={0.62} sarung="#3b6ea5" /><Santri x={109} y={141} s={0.62} putri />
  </>
];

const Bangunan = ({ ke }: { ke: number }) => (
  <svg viewBox="0 0 200 160" className="block w-full" aria-hidden="true">
    <ellipse cx="100" cy="140" rx="100" ry="17" fill="#8fcfa9" /><ellipse cx="100" cy="138" rx="90" ry="12" fill="#a9dcbd" />
    {BANGUNAN[ke]}
  </svg>
);

/* ---------- Isi peta ---------- */

const Sawah = ({ x, y, s = 1, balik = false }: { x: number; y: number; s?: number; balik?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${balik ? -s : s} ${s})`}>
    <path d="M-120 20 C-110 -40 -30 -66 40 -56 C108 -48 132 -10 112 28 C88 66 -20 70 -74 58 C-104 52 -124 40 -120 20 Z" fill="#7cc594" />
    <path d="M-96 16 C-86 -26 -22 -46 36 -38 C88 -32 106 -6 90 22 C70 48 -14 52 -58 44 C-82 38 -98 30 -96 16 Z" fill="#a8d86f" />
    <path d="M-66 10 C-58 -14 -14 -26 28 -22 C62 -18 74 -2 62 14 C46 30 -8 32 -38 28 C-56 24 -68 20 -66 10 Z" fill="#c9e58a" />
    <path d="M-84 22 C-40 34 40 34 82 16 M-78 2 C-30 -16 40 -22 88 -4 M-20 -40 C-10 -12 -12 20 -24 44 M34 -38 C44 -12 42 16 28 42" fill="none" stroke="#6fb886" strokeWidth="2.5" opacity=".75" />
  </g>
);

const Rumah = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-20 -22 H20 V0 H-20 Z" fill={C.paper} /><path d="M-27 -20 L-15 -38 H15 L27 -20 Z" fill={C.clay} /><path d="M-5 -15 H5 V0 H-5 Z" fill={KAYU} /><path d="M9 -15 h7 v7 h-7 Z M-16 -15 h7 v7 h-7 Z" fill="#8fc3cf" />
  </g>
);

const Kompas = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r="38" fill={C.paper} /><circle r="38" fill="none" stroke={C.forest} strokeWidth="3" /><circle r="31" fill="none" stroke={C.mint} strokeWidth="1.5" strokeDasharray="2 5" />
    <path d="M0 -29 L7 0 H-7 Z" fill={C.clay} /><path d="M0 29 L7 0 H-7 Z" fill={C.forest} /><path d="M-24 0 L0 -5 V5 Z M24 0 L0 -5 V5 Z" fill={C.gold} /><circle r="3.5" fill={C.paper} />
  </g>
);

const HiasanLebar = () => (
  <>
    <g fill="none" stroke="#bfe0cb" strokeWidth="2.5">
      <path d="M-700 260 C-420 180 -260 330 -40 240 M-700 300 C-420 220 -250 372 -30 284 M1010 560 C1180 480 1400 620 1700 520 M1020 604 C1190 524 1400 664 1700 564" />
      <path d="M-700 1420 C-420 1340 -240 1480 -20 1400 M-700 1462 C-420 1382 -240 1522 -20 1442 M1010 1880 C1200 1800 1400 1940 1700 1840" />
    </g>
    <path d="M-700 760 C-420 700 -160 790 40 780 C240 772 360 800 500 840 C660 886 820 900 1000 880 C1200 858 1400 930 1700 880" fill="none" stroke="#c5e6ec" strokeWidth="64" />
    <path d="M-700 760 C-420 700 -160 790 40 780 C240 772 360 800 500 840 C660 886 820 900 1000 880 C1200 858 1400 930 1700 880" fill="none" stroke={AIR} strokeWidth="46" />
    <path d="M60 776 h34 M120 790 h22 M800 892 h36 M860 880 h24 M-120 768 h30 M1120 868 h34" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".7" />
    <Sawah x={110} y={432} /><Sawah x={900} y={1250} balik /><Sawah x={890} y={1656} s={0.9} /><Sawah x={-190} y={1010} s={1.2} balik /><Sawah x={1230} y={300} s={1.2} /><Sawah x={1240} y={1500} />
    <Pohon x={830} y={438} s={1.3} /><Pohon x={882} y={456} s={1.7} warna="#0f7a59" /><Pohon x={940} y={434} s={1.4} /><Pohon x={984} y={462} s={1.1} warna="#0f7a59" />
    <Pohon x={50} y={1236} s={1.5} /><Pohon x={104} y={1262} s={1.8} warna="#0f7a59" /><Pohon x={166} y={1240} s={1.3} /><Pohon x={208} y={1266} s={1} warna="#0f7a59" />
    <Rumah x={60} y={1660} s={1.3} /><Rumah x={140} y={1684} s={1.5} /><Kelapa x={206} y={1690} s={0.8} /><Pohon x={14} y={1692} s={1.2} />
    <Kelapa x={30} y={724} s={0.8} /><Kelapa x={946} y={812} s={0.85} /><Kelapa x={982} y={824} s={0.65} />
    <Pohon x={-90} y={560} s={1.7} /><Pohon x={-170} y={590} s={2} warna="#0f7a59" /><Rumah x={1130} y={1060} s={1.5} /><Rumah x={1220} y={1090} s={1.3} /><Pohon x={1080} y={1100} s={1.3} /><Rumah x={-120} y={1800} s={1.4} /><Pohon x={-200} y={1816} s={1.8} />
    <Kompas x={906} y={62} />
  </>
);

const HiasanTinggi = () => (
  <>
    <path d="M-300 670 C-200 654 -100 664 0 660 C60 658 120 670 200 660 C300 648 420 674 660 660" fill="none" stroke="#c5e6ec" strokeWidth="40" />
    <path d="M-300 670 C-200 654 -100 664 0 660 C60 658 120 670 200 660 C300 648 420 674 660 660" fill="none" stroke={AIR} strokeWidth="28" />
    <path d="M66 660 h12 M-12 662 h14" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".7" />
    <Pohon x={-70} y={330} s={1.2} /><Pohon x={440} y={480} s={1.5} /><Sawah x={470} y={1120} s={0.8} /><Sawah x={-110} y={1300} s={0.8} />
  </>
);

/* ---------- Jalan dan santri yang berjalan ---------- */

const JALAN_LEBAR = `M500 0 C500 90 300 60 300 200 V280 ${[700, 300, 700, 300].map((x, i, a) => {
  const dari = i ? a[i - 1] : 300;
  const y = 280 + i * 400;
  return `C${dari} ${y + 180} ${x} ${y + 140} ${x} ${y + 320} V${y + 400}`;
}).join(' ')} C300 1990 500 1950 500 2100`;

const JALAN_TINGGI = `M180 0 C180 46 34 20 34 90 ${[48, 30, 48, 34].map((x, i, a) => {
  const dari = i ? a[i - 1] : 34;
  const y = 90 + i * 380;
  return `C${dari - 16} ${y + 130} ${x + 18} ${y + 250} ${x} ${y + 380}`;
}).join(' ')} C20 1740 180 1800 180 1900`;

interface JalanProps {
  bagian: RefObject<HTMLDivElement | null>;
  d: string;
  lebar: number;
  tinggi: number;
  tebal: number;
  jembatan: ReactNode;
  className: string;
  children: ReactNode;
}

const Jalan = ({ bagian, d, lebar, tinggi, tebal, jembatan, className, children }: JalanProps) => {
  const jejak = useRef<SVGPathElement>(null);
  const santri = useRef<SVGGElement>(null);
  const tabel = useRef<number[]>([]);
  const diam = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: bagian, offset: ['start 0.6', 'end 0.6'] });
  const halus = useSpring(scrollYProgress, { stiffness: 140, damping: 32, restDelta: 0.0005 });

  // Jarak di sepanjang jalan dicari dari ketinggiannya, supaya santri selalu sejajar dengan posisi layar
  const gambar = (p: number) => {
    const garis = jejak.current;
    if (!garis || !tabel.current.length) return;
    const y = (diam ? 1 : Math.min(Math.max(p, 0), 0.965)) * tinggi; // berhenti sebelum ujung jalan memudar
    const n = tabel.current.length - 1;
    const total = garis.getTotalLength();
    let i = tabel.current.findIndex((v) => v >= y);
    if (i < 0) i = n;
    const jarak = (i / n) * total;
    const titik = garis.getPointAtLength(jarak);
    garis.style.strokeDasharray = `${jarak} ${total + 10}`;
    santri.current?.setAttribute('transform', `translate(${titik.x} ${titik.y})`);
    if (diam) santri.current?.setAttribute('display', 'none');
  };

  useEffect(() => {
    const garis = jejak.current;
    if (!garis) return;
    const total = garis.getTotalLength();
    tabel.current = Array.from({ length: 601 }, (_, i) => garis.getPointAtLength((i / 600) * total).y);
    gambar(halus.get());
  }, [diam]);

  useMotionValueEvent(halus, 'change', gambar);

  return (
    <svg viewBox={`0 0 ${lebar} ${tinggi}`} className={`absolute inset-0 size-full overflow-visible ${className}`} aria-hidden="true">
      {children}
      <path d={d} fill="none" stroke="#b5d9c1" strokeWidth={tebal + 10} strokeLinecap="round" />
      <path d={d} fill="none" stroke={C.paper} strokeWidth={tebal} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#cdbf9b" strokeWidth={tebal * 0.12} strokeDasharray={`${tebal * 0.45} ${tebal * 0.45}`} />
      {jembatan}
      <path ref={jejak} d={d} fill="none" stroke={C.gold} strokeWidth={tebal * 0.32} strokeLinecap="round" style={{ strokeDasharray: '0 99999' }} />
      <g ref={santri} transform={`translate(${lebar / 2} 0)`}>
        <ellipse rx={tebal * 0.42} ry={tebal * 0.15} fill={C.ink} opacity=".25" />
        <Santri x={0} y={1} s={tebal / 27} sarung="#3b6ea5" />
      </g>
    </svg>
  );
};

/* ---------- Peta ---------- */

export interface Titik {
  nama: string;
  isi: string;
}

/** Perjalanan pondok sebagai peta. Letak titik mengikuti jalan: berselang-seling di layar lebar, satu kolom di HP. */
export const PetaPerjalanan = ({ titik }: { titik: Titik[] }) => {
  const bagian = useRef<HTMLDivElement>(null);

  return (
    <div ref={bagian} className="relative mx-auto mt-16 aspect-[360/1900] max-w-md md:mt-28 md:aspect-[1000/2100] md:max-w-6xl">
      <Jalan
        bagian={bagian} d={JALAN_LEBAR} lebar={1000} tinggi={2100} tebal={34} className="hidden md:block"
        jembatan={<g transform="translate(500 840) rotate(-19)"><path d="M-54 -22 H54 V22 H-54 Z" fill="#b98f5e" /><path d="M-42 -22 V22 M-28 -22 V22 M-14 -22 V22 M0 -22 V22 M14 -22 V22 M28 -22 V22 M42 -22 V22" stroke={KAYU} strokeWidth="2" /><path d="M-58 -23 H58 M-58 23 H58" stroke={KAYU_TUA} strokeWidth="6" strokeLinecap="round" /></g>}
      >
        <HiasanLebar />
      </Jalan>
      <Jalan
        bagian={bagian} d={JALAN_TINGGI} lebar={360} tinggi={1900} tebal={20} className="md:hidden"
        jembatan={<g transform="translate(40 660)"><path d="M-14 -24 H14 V24 H-14 Z" fill="#b98f5e" /><path d="M-14 -16 H14 M-14 -8 H14 M-14 0 H14 M-14 8 H14 M-14 16 H14" stroke={KAYU} strokeWidth="1.5" /><path d="M-14 -26 V26 M14 -26 V26" stroke={KAYU_TUA} strokeWidth="4" strokeLinecap="round" /></g>}
      >
        <HiasanTinggi />
      </Jalan>

      <div className="absolute inset-x-0 bottom-0 h-[3%] bg-linear-to-b from-[#d5ecdc]/0 to-[#d5ecdc]" />

      <ol>
        {titik.map((item, i) => {
          const kiri = i % 2 === 0;
          const letak = { '--lebar': `${((200 + i * 400) / 2100) * 100}%`, '--tinggi': `${((90 + i * 380) / 1900) * 100}%`, '--jalan': `${([34, 48, 30, 48, 34][i] / 360) * 100}%` } as CSSProperties;
          return (
            <li key={item.nama} style={letak}>
              <div className={`absolute top-(--tinggi) left-[26%] w-[46%] -translate-y-1/2 md:top-(--lebar) md:w-[25%] md:-translate-x-1/2 ${kiri ? 'md:left-[30%]' : 'md:left-[70%]'}`}>
                <Bangunan ke={i} />
              </div>
              <span aria-hidden="true" className={`absolute top-(--tinggi) left-(--jalan) flex size-9 -translate-1/2 items-center justify-center rounded-full border-3 border-white bg-[#065f46] text-sm font-bold text-white shadow-md md:top-[calc(var(--lebar)+3.9%)] md:size-12 md:text-lg ${kiri ? 'md:left-[30%]' : 'md:left-[70%]'}`}>
                {i + 1}
              </span>
              <div className={`absolute top-[calc(var(--tinggi)+3.9%)] left-[24%] w-[76%] rounded-2xl bg-white p-4 shadow-lg max-[359px]:p-3 shadow-emerald-900/10 md:top-(--lebar) md:w-[42%] md:-translate-y-1/2 md:p-6 ${kiri ? 'md:left-[47%]' : 'md:left-[11%]'}`}>
                <h3 className="font-bold text-gray-900 md:text-xl">{item.nama}</h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-600 max-[359px]:text-xs max-[359px]:leading-snug md:mt-2 md:text-base">{item.isi}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
};
