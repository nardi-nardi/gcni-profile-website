// Pemandangan pondok di bagian atas tiap halaman. Bagian penting ada di x 420 sampai 1020, karena HP hanya menampilkan bagian tengah.
import type { ReactNode } from 'react';
import k from './Kartun.module.css';
import { Duduk, Orang, Santri } from './KartunArt';
import { C, Kelapa } from './PendaftaranArt';

const BIRU = '#3b6ea5';
const KAYU = '#8a6a44';
const KAYU_TUA = '#5b4a35';
const GENTENG_TUA = '#8f3826';

const Awan = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 20 C10 2 40 4 50 16 C64 -2 100 2 108 18 C126 6 152 12 158 26 C182 20 198 32 192 40 H-12 C-22 34 -16 20 0 20 Z" fill="#fff" fillOpacity=".8" />
);

const Pohon = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-5 0 C-3 -20 -4 -34 -6 -48 H6 C4 -34 3 -20 6 0 Z" fill={KAYU_TUA} />
    <path d="M-34 -48 C-46 -62 -34 -82 -20 -80 C-18 -98 14 -102 20 -84 C38 -86 46 -62 32 -48 C20 -40 -22 -40 -34 -48 Z" fill="#0b5a43" />
    <path d="M-20 -58 C-24 -68 -12 -76 -4 -72 M8 -60 C12 -72 24 -72 26 -64" fill="none" stroke={C.leaf} strokeWidth="4" strokeLinecap="round" />
  </g>
);

interface LatarProps {
  tinggi?: number;
  matahari: [number, number];
  gunung: number;
  awan: [number, number, number?][];
  className?: string;
  /** Hijau yang lebih terang, dan bagian bawahnya melebur ke latar halaman (#e4f3ea). */
  lembut?: boolean;
  children: ReactNode;
}

const Latar = ({ tinggi = 340, matahari, gunung, awan, lembut = false, className = lembut ? 'mt-4 -mb-px block h-60 w-full md:h-92 lg:h-auto' : 'mt-4 block h-52 w-full md:h-80 lg:h-auto', children }: LatarProps) => (
  <svg viewBox={`0 0 1440 ${tinggi + (lembut ? 52 : 0)}`} preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
    <circle cx={matahari[0]} cy={matahari[1]} r="36" fill={C.gold} />
    <g transform={`translate(${gunung} ${tinggi - 340})`}>
      <path d="M-470 340 C-290 250 -150 120 -40 52 C-18 38 12 38 36 54 C150 132 310 250 510 340 Z" fill={lembut ? '#3a9a7b' : '#0b5f58'} />
      <path d="M0 42 C12 42 26 47 36 54 C150 132 310 250 510 340 H140 C80 230 48 130 0 42 Z" fill={lembut ? '#2f8b6e' : '#094f4c'} />
    </g>
    {awan.map(([x, y, s]) => <Awan key={x} x={x} y={y} s={s} />)}
    <g transform={`translate(0 ${tinggi - 340})`}>
      <path d="M0 232 C180 190 330 222 520 212 C760 200 980 224 1160 202 C1280 188 1380 196 1440 206 V340 H0 Z" fill={lembut ? '#23805f' : '#0c6b4f'} />
      <path d="M0 268 C260 240 480 262 720 256 C980 250 1200 266 1440 248 V340 H0 Z" fill={lembut ? '#1f9067' : '#178a5e'} />
    </g>
    {children}
    {lembut && (
      <g transform={`translate(0 ${tinggi - 340})`}>
        <path d="M0 350 C220 336 460 340 700 352 C960 365 1220 362 1440 344 V392 H0 Z" fill="#7cc9a1" />
        <path d="M0 362 C260 352 480 346 740 360 C1000 374 1220 374 1440 358 V392 H0 Z" fill="#b3e0c8" />
        <path d="M0 376 C240 364 500 360 760 372 C1020 384 1240 384 1440 371 V393 H0 Z" fill="#e4f3ea" />
      </g>
    )}
  </svg>
);

const Tanah = ({ y = 340, warna = '#2ba06c', lembut = false }: { y?: number; warna?: string; lembut?: boolean }) => lembut ? (
  <path d={`M0 ${y - 54} C300 ${y - 68} 520 ${y - 58} 720 ${y - 60} C980 ${y - 62} 1200 ${y - 52} 1440 ${y - 62} V${y + 52} H0 Z`} fill="#35a876" />
) : (
  <>
    <path d={`M0 ${y - 54} C300 ${y - 68} 520 ${y - 58} 720 ${y - 60} C980 ${y - 62} 1200 ${y - 52} 1440 ${y - 62} V${y} H0 Z`} fill={warna} />
    <path d={`M0 ${y - 12} C300 ${y - 24} 700 ${y - 8} 1440 ${y - 18} V${y} H0 Z`} fill={C.forest} />
  </>
);

/** Pintu lengkung masjid, y adalah garis lantai. */
const Lengkung = ({ x, y, w = 11, h = 52 }: { x: number; y: number; w?: number; h?: number }) => (
  <path d={`M${x - w} ${y} V${y - h * 0.62} C${x - w} ${y - h * 0.8} ${x - w * 0.36} ${y - h * 0.88} ${x} ${y - h} C${x + w * 0.36} ${y - h * 0.88} ${x + w} ${y - h * 0.8} ${x + w} ${y - h * 0.62} V${y} Z`} fill={C.forest} />
);

/** Tentang: mengaji di bawah pohon besar. */
export const NgajiDiBawahPohon = () => (
  <Latar lembut matahari={[400, 84]} gunung={930} awan={[[200, 110, 0.9], [1050, 90, 0.8]]}>
    <path d="M878 194 H1010 V274 H878 Z" fill={C.sand} />
    <path d="M864 198 L890 168 H998 L1024 198 Z" fill={C.clay} />
    {[894, 920, 946, 972, 996].map((x) => <rect key={x} x={x - 7} y="214" width="13" height="18" fill={C.forest} />)}
    <path d="M448 204 H532 V274 H448 Z" fill={C.paper} />
    <path d="M440 196 H540 V207 H440 Z" fill={C.gold} />
    <path d="M464 196 C458 172 474 162 490 146 C506 162 522 172 516 196 Z" fill={C.mint} />
    <path d="M490 146 V132" stroke={C.gold} strokeWidth="3" /><circle cx="490" cy="129" r="4" fill={C.gold} />
    <Lengkung x={470} y={274} w={8} h={42} /><Lengkung x={490} y={274} w={9} h={48} /><Lengkung x={510} y={274} w={8} h={42} />
    <Tanah lembut />

    <path d="M690 300 C704 262 700 226 688 190 L714 204 L720 168 L730 204 L756 184 C740 226 738 262 754 300 C734 292 712 292 690 300 Z" fill={KAYU_TUA} />
    <path d="M590 178 C556 158 574 112 614 116 C612 70 668 48 700 70 C728 34 790 46 800 82 C848 72 886 112 864 146 C878 182 834 202 806 190 C780 210 742 206 722 192 C690 210 650 206 638 188 C620 192 602 190 590 178 Z" fill="#0b5a43" />
    <path d="M620 150 C616 128 640 118 658 130 M688 106 C692 84 722 80 734 98 M770 134 C772 112 802 108 814 126 M700 162 C710 146 734 146 742 160" fill="none" stroke={C.leaf} strokeWidth="6" strokeLinecap="round" />

    <ellipse cx="722" cy="314" rx="178" ry="17" fill={C.sand} />
    <ellipse cx="722" cy="314" rx="166" ry="13" fill="none" stroke={C.clay} strokeWidth="2" opacity=".6" />
    <Duduk x={722} y={308} s={1.14} ustadz sarung={C.forest} rehal />
    <Duduk x={598} y={317} sarung={BIRU} atasan={C.mint} rehal />
    <Duduk x={640} y={322} rehal />
    <Duduk x={681} y={325} s={0.96} sarung={C.leaf} rehal />
    <Duduk x={764} y={325} s={0.96} putri sarung={C.clay} rehal />
    <Duduk x={806} y={322} putri sarung={C.forest} atasan="#fff" rehal />
    <Duduk x={848} y={317} putri sarung={BIRU} atasan={C.mint} rehal />
    <Kelapa x={250} y={290} />
    <Kelapa x={1140} y={286} s={0.9} />
    <Pohon x={1290} y={298} s={1.1} />
  </Latar>
);

/** Program: lima orang di halaman pondok, masing-masing membawa ciri satu program. */
export const LimaProgram = () => (
  <Latar lembut matahari={[1130, 88]} gunung={690} awan={[[210, 104, 0.9], [890, 58, 0.6]]}>
    <Tanah lembut />
    <Kelapa x={330} y={294} s={1.1} /><Kelapa x={278} y={300} s={0.85} /><Kelapa x={1190} y={290} />
    <Pohon x={150} y={300} s={1.1} /><Pohon x={1320} y={298} s={1.15} />
    {[482, 602, 722, 842, 958].map((x) => <ellipse key={x} cx={x} cy="332" rx="40" ry="6" fill={C.ink} opacity=".16" />)}

    {/* Tahfidz */}
    <Orang x={482} y={332} s={1.62} bawahan={BIRU} tawa miring={-3} kiri={{ d: 'M15 -57 C24 -50 24 -42 20 -38', x: 15, y: -36, putar: 60 }} kanan={{ d: 'M15 -57 C24 -50 24 -42 20 -38', x: 15, y: -36, putar: 60 }}>
      <rect x="-13" y="-59" width="26" height="31" rx="2" fill="#fff" /><rect x="-13" y="-59" width="24" height="30" rx="2" fill={C.forest} /><rect x="-10.5" y="-56.5" width="19" height="25" rx="1" fill="none" stroke={C.gold} strokeWidth="1.3" />
      <path d="M-1 -52 l2.4 3.6 4.2 1 -2.8 3.4 .3 4.4 -4.1 -1.6 -4.1 1.6 .3 -4.4 -2.8 -3.4 4.2 -1 Z" fill={C.gold} />
    </Orang>
    {/* Wirausaha */}
    <Orang x={602} y={332} s={1.62} atasan={C.gold} hias="#fff" bawahan={C.clay} tawa jeda={-1} kiri={{ d: 'M14 -57 C22 -50 23 -44 21 -40', x: 18, y: -35, putar: 30 }} kanan={{ d: 'M14 -57 C22 -50 23 -44 21 -40', x: 18, y: -35, putar: 30 }}>
      <path d="M-15 -46 C-17 -54 -8 -57 -5 -51 C-4 -58 5 -58 6 -51 C10 -57 17 -53 15 -46 Z" fill={C.leaf} /><circle cx="-9" cy="-47" r="4.6" fill="#dc4a34" /><circle cx="9" cy="-47" r="4.6" fill="#dc4a34" /><circle cx="0" cy="-48" r="4.8" fill="#f08a2c" />
      <path d="M-19 -47 H19 L17 -30 H-17 Z" fill="#a5825a" /><path d="M-18.5 -41.5 H18.5 M-17.8 -36 H17.8" stroke={KAYU_TUA} strokeOpacity=".6" strokeWidth="1.4" />
    </Orang>
    {/* Adab */}
    <Orang x={722} y={334} s={1.78} tokoh="ustadz" atasan="#fff" hias={C.leaf} bawahan={C.forest} jeda={-2.4} kiri={{ d: 'M14 -57 C22 -48 18 -43 8 -45', x: 1, y: -47, putar: 80 }} />
    {/* Internasional */}
    <Orang x={842} y={332} s={1.62} atasan={C.mint} hias={C.forest} bawahan={C.leaf} tawa jeda={-3.2} kiri={{ d: 'M14 -57 C21 -50 21 -42 15 -38', x: 9.5, y: -35, putar: 70 }} kanan={{ d: 'M14 -57 C22 -52 22 -47 18 -45', x: 13, y: -43, putar: 50 }}>
      <circle cy="-45" r="13.5" fill="#6fb3d6" /><path d="M-10 -52 C-4 -58 3 -56 2 -51 C1 -46 -5 -48 -6 -43 C-9 -42 -12 -47 -10 -52 Z M4 -44 C9 -48 13 -44 10 -39 C7 -34 3 -38 4 -44 Z M-6 -37 C-3 -39 0 -37 -1 -34 C-3 -32 -6 -34 -6 -37 Z" fill={C.leaf} /><path d="M-8 -52 C-6 -55 -4 -56 -2 -56.5" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" opacity=".7" />
    </Orang>
    {/* Bahasa */}
    <Orang x={958} y={332} s={1.62} tokoh="putri" atasan="#fff" bawahan="#c9607c" tawa jeda={-0.6} kanan={{ d: 'M17 -48 C24 -46 28 -52 28 -60', x: 28.5, y: -66, putar: 180, className: k.lambai }} />
    <path d="M884 120 H934 a7 7 0 0 1 7 7 V147 a7 7 0 0 1 -7 7 H926 L922 164 L912 154 H884 a7 7 0 0 1 -7 -7 V127 a7 7 0 0 1 7 -7 Z" fill="#fff" /><text x="909" y="144" textAnchor="middle" fontSize="20" fontWeight="700" fill={C.forest}>أهلا</text>
    <path d="M960 96 H1018 a7 7 0 0 1 7 7 V125 a7 7 0 0 1 -7 7 H990 L980 143 L976 132 H960 a7 7 0 0 1 -7 -7 V103 a7 7 0 0 1 7 -7 Z" fill={C.gold} /><text x="989" y="120" textAnchor="middle" fontSize="19" fontWeight="700" fill={C.ink}>Hello</text>
  </Latar>
);

/** Berita: papan mading di halaman pondok. */
export const PapanMading = () => (
  <Latar matahari={[960, 82]} gunung={430} awan={[[560, 60, 0.7], [1060, 130, 0.9]]}>
    <Tanah />
    <path d="M556 150 H568 V306 H556 Z M872 150 H884 V306 H872 Z" fill={KAYU_TUA} />
    <path d="M524 146 L564 106 H876 L916 146 Z" fill={C.clay} />
    <path d="M540 134 H900 M552 122 H888" stroke={GENTENG_TUA} strokeWidth="2" opacity=".6" />
    <path d="M574 156 H866 V272 H574 Z" fill={KAYU} />
    <path d="M581 163 H859 V265 H581 Z" fill={C.sand} />

    <g>
      <path d="M592 190 H648 V256 H592 Z" fill={C.paper} transform="rotate(-2 620 223)" />
      <path d="M598 196 H642 V222 H598 Z" fill={C.mint} transform="rotate(-2 620 223)" />
      <path d="M599 230 h40 M599 238 h34 M599 246 h38" stroke={C.line} strokeWidth="2.6" transform="rotate(-2 620 223)" />
      <path d="M598 218 L610 206 L620 214 L630 204 L642 219 V222 H598 Z" fill={C.leaf} transform="rotate(-2 620 223)" />
      <path d="M660 188 H722 V224 H660 Z" fill={C.gold} />
      <path d="M668 198 h44 M668 206 h36 M668 214 h40" stroke={C.ink} strokeOpacity=".5" strokeWidth="2.6" />
      <path d="M664 230 H718 V260 H664 Z" fill={C.paper} />
      <path d="M671 239 h38 M671 246 h30 M671 253 h34" stroke={C.line} strokeWidth="2.6" />
      <path d="M734 190 H780 V258 H734 Z" fill={C.leaf} transform="rotate(2 757 224)" />
      <path d="M750 220 L746 236 L757 230 L768 236 L764 220 Z" fill={C.clay} />
      <circle cx="757" cy="212" r="11" fill={C.gold} />
      <path d="M742 244 h30 M746 251 h22" stroke={C.paper} strokeWidth="2.6" />
      <path d="M794 188 H848 V220 H794 Z" fill={C.paper} />
      <path d="M801 197 h40 M801 205 h32 M801 213 h36" stroke={C.line} strokeWidth="2.6" />
      <path d="M796 228 H846 V260 H796 Z" fill={C.clay} transform="rotate(-3 821 244)" />
      <path d="M804 238 h34 M804 246 h26" stroke={C.paper} strokeWidth="2.6" />
    </g>
    {[[620, 191], [691, 189], [691, 231], [757, 191], [821, 189], [821, 230]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.6" fill={C.ink} />)}

    <Santri belakang x={612} y={318} s={1.12} sarung={BIRU} />
    <Santri belakang x={646} y={322} s={1.08} atasan={C.mint} />
    <Santri belakang x={782} y={322} s={1.08} putri sarung={C.forest} atasan={C.paper} />
    <Santri belakang x={818} y={319} s={1.12} putri sarung={C.clay} atasan={C.gold} />
    <Santri x={468} y={312} s={0.98} sarung={C.leaf} />
    <Santri x={972} y={312} s={0.98} putri sarung={C.forest} atasan={C.mint} />
    <Pohon x={1080} y={296} s={1.15} />
    <Kelapa x={330} y={290} />
    <Kelapa x={278} y={294} s={0.8} />
    <Kelapa x={1240} y={284} />
  </Latar>
);

/** Galeri: santri tampil hadrah dan direkam kamera. */
export const PanggungSantri = () => (
  <Latar matahari={[440, 84]} gunung={1040} awan={[[220, 120, 0.9], [980, 74, 0.7]]}>
    <Tanah />
    <path d="M530 100 H542 V284 H530 Z M898 100 H910 V284 H898 Z" fill={KAYU_TUA} />
    <path d="M542 112 H898 V276 H542 Z" fill={C.forest} />
    <path d="M520 84 H920 V114 H520 Z" fill={C.paper} />
    <path d={Array.from({ length: 12 }, (_, i) => `M${542 + i * 29.7} 114 h29.7 l-14.8 18 Z`).join(' ')} fill={C.gold} />
    <path d="M542 114 H592 C594 180 580 236 556 276 H542 Z M898 114 H848 C846 180 860 236 884 276 H898 Z" fill={C.clay} />
    <path d="M558 114 C558 180 552 240 548 276 M574 114 C576 180 566 236 556 268 M882 114 C882 180 888 240 892 276 M866 114 C864 180 874 236 884 268" fill="none" stroke={GENTENG_TUA} strokeWidth="2" />
    <path d="M512 274 H928 V300 H512 Z" fill={KAYU} />
    <path d="M512 274 H928 V281 H512 Z" fill={C.sand} />

    {[624, 672, 720, 768, 816].map((x, i) => (
      <g key={x}>
        <Santri polos x={x} y={274} s={1.22} sarung={i % 2 ? BIRU : C.clay} atasan={i === 2 ? C.gold : C.paper} />
        {i === 2 ? (
          <path transform="translate(4 9)" d={`M${x + 4} 238 V230 M${x + 1} 229 a3.4 3.4 0 1 1 6.8 0 a3.4 3.4 0 1 1 -6.8 0`} fill={C.ink} stroke={C.ink} strokeWidth="2.4" />
        ) : (
          <>
            <circle cx={x + 2} cy="246" r="10" fill={C.sand} stroke={KAYU_TUA} strokeWidth="3" />
            <path d={`M${x + 11} 243 L${x + 5} 246`} stroke={C.skin} strokeWidth="4" strokeLinecap="round" />
          </>
        )}
      </g>
    ))}

    {/* Kamera dan penonton */}
    <path d="M474 260 L456 328 M474 260 L494 328 M474 260 V324" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
    <rect x="452" y="230" width="42" height="28" rx="4" fill={C.ink} />
    <path d="M494 238 L510 232 V256 L494 250 Z" fill={C.ink} /><circle cx="466" cy="224" r="8" fill={C.ink} /><circle cx="484" cy="224" r="8" fill={C.ink} />
    <circle cx="460" cy="238" r="2.6" fill={C.clay} />
    <Santri belakang x={432} y={328} s={1.14} atasan={C.mint} sarung={C.leaf} />
    {[588, 628, 668].map((x, i) => <Santri belakang key={x} x={x} y={352} s={0.98} sarung={C.forest} atasan={[C.paper, C.mint, C.sand][i]} />)}
    {[774, 814, 854].map((x, i) => <Santri belakang key={x} x={x} y={350} s={0.94} putri sarung={C.forest} atasan={[C.paper, C.gold, C.mint][i]} />)}
    <Kelapa x={300} y={290} />
    <Pohon x={1010} y={298} s={0.95} />
    <Kelapa x={1190} y={288} />
    <Pohon x={150} y={298} s={1.1} />
  </Latar>
);

/** Tanya jawab: santri bertanya kepada ustadz di serambi. */
export const SerambiTanya = () => (
  <Latar matahari={[1040, 92]} gunung={400} awan={[[180, 90, 0.8], [1120, 118, 0.8]]}>
    <Tanah />
    <path d="M500 176 H940 V288 H500 Z" fill={C.sand} />
    <path d="M470 180 L516 134 H924 L970 180 Z" fill={C.clay} />
    <path d="M490 166 H950 M504 152 H936" stroke={GENTENG_TUA} strokeWidth="2" opacity=".6" />
    <path d="M522 196 H566 V240 H522 Z M874 196 H918 V240 H874 Z" fill={C.forest} />
    <path d="M544 196 V240 M522 218 H566 M896 196 V240 M874 218 H918" stroke={C.paper} strokeWidth="3" />
    <path d="M690 196 H750 V288 H690 Z" fill={KAYU} /><path d="M720 196 V288" stroke={KAYU_TUA} strokeWidth="2" />
    <path d="M488 180 H498 V296 H488 Z M942 180 H952 V296 H942 Z" fill={C.paper} />
    <path d="M462 288 H978 V304 H462 Z" fill="#cbb98e" />

    <Duduk x={620} y={292} s={1.32} sarung={BIRU} atasan={C.mint} />
    <Duduk x={668} y={294} s={1.24} putri sarung={C.forest} atasan={C.paper} />
    <Duduk x={802} y={292} s={1.4} ustadz sarung={C.forest} rehal />

    <path d="M560 60 H660 C668 60 672 64 672 72 V112 C672 120 668 124 660 124 H650 L642 142 L630 124 H560 C552 124 548 120 548 112 V72 C548 64 552 60 560 60 Z" fill={C.paper} />
    <text x="610" y="110" textAnchor="middle" fontSize="50" fontWeight="700" fill={C.clay}>?</text>
    <path d="M756 48 H888 C896 48 900 52 900 60 V108 C900 116 896 120 888 120 H824 L812 140 L800 120 H756 C748 120 744 116 744 108 V60 C744 52 748 48 756 48 Z" fill={C.gold} />
    <path d="M762 68 h118 M762 84 h104 M762 100 h74" stroke={C.ink} strokeOpacity=".6" strokeWidth="6" strokeLinecap="round" />

    <Santri x={428} y={314} sarung={C.leaf} />
    <Santri x={1012} y={312} putri sarung={C.clay} atasan={C.mint} />
    <Kelapa x={318} y={290} />
    <Kelapa x={1130} y={288} s={0.95} />
    <Pohon x={200} y={298} />
    <Pohon x={1290} y={296} s={1.1} />
  </Latar>
);

/** Donasi: gotong royong membangun kelas. */
export const GotongRoyong = () => (
  <Latar matahari={[500, 82]} gunung={900} awan={[[230, 120, 0.9], [1090, 80, 0.8]]}>
    <Tanah />
    <path d="M600 252 H880 V300 H600 Z M600 196 H740 V252 H600 Z" fill="#c9785f" />
    <path d={[208, 220, 232, 244].map((y) => `M600 ${y} H740`).join(' ') + [256, 268, 280, 292].map((y) => ` M600 ${y} H880`).join('')} stroke={C.sand} strokeWidth="2" />
    <path d={Array.from({ length: 13 }, (_, i) => `M${612 + i * 20} ${i < 7 ? 196 : 252} v12 m-8 0 v12 m8 0 v12 m-8 0 v12`).join(' ')} stroke={C.sand} strokeWidth="2" />
    <path d="M634 218 H672 V258 H634 Z M690 218 H728 V258 H690 Z" fill="#0c6b4f" stroke={KAYU} strokeWidth="5" />
    <path d="M786 246 H826 V300 H786 Z" fill="#0c6b4f" /><path d="M786 300 V240 H826 V300" fill="none" stroke={KAYU} strokeWidth="6" />
    <path d="M592 180 H608 V300 H592 Z M734 180 H748 V300 H734 Z M872 180 H888 V300 H872 Z" fill="#b4c4bd" />
    <path d="M592 184 H888" stroke={KAYU} strokeWidth="7" />
    <path d="M600 182 L670 124 H812 L880 182 M670 124 L740 182 L812 124" fill="none" stroke={KAYU} strokeWidth="6" strokeLinejoin="round" />
    <path d="M586 186 L668 118 H716 L646 186 Z" fill={C.clay} />
    <path d="M604 172 H660 M620 158 H674 M638 144 H690 M654 131 H702" stroke={GENTENG_TUA} strokeWidth="2" />
    {/* Perancah bambu */}
    <path d="M758 152 V304 M856 152 V304 M906 176 V304 M744 226 H920 M758 226 L856 300 M856 226 L758 300" stroke={C.gold} strokeWidth="4" strokeLinecap="round" />
    <path d="M746 222 H918 V229 H746 Z" fill={KAYU} />
    <Santri x={796} y={222} s={0.96} atasan={C.mint} sarung={BIRU} />
    <path d="M832 210 H850 V222 H832 Z M836 200 H846 V210 H836 Z" fill={C.clay} />

    {/* Estafet bata */}
    {[430, 474, 518, 562].map((x, i) => (
      <g key={x}>
        <Santri polos x={x} y={318} s={1.12} atasan={[C.paper, C.gold, C.mint, C.paper][i]} sarung={[C.clay, C.forest, BIRU, C.leaf][i]} />
        {i < 3 && <path d={`M${x + 8} 292 H${x + 36}`} stroke={C.skin} strokeWidth="4" strokeLinecap="round" />}
        {i < 3 && <path d={`M${x + 14} 281 h17 v9 h-17 Z`} fill={C.clay} stroke={C.sand} />}
      </g>
    ))}
    <path d="M364 302 h20 v10 h-20 Z M386 302 h20 v10 h-20 Z M375 291 h20 v10 h-20 Z M364 313 h20 v10 h-20 Z M386 313 h20 v10 h-20 Z" fill={C.clay} stroke={C.sand} />
    <path d="M924 320 C936 288 976 282 1006 320 Z" fill="#cbb98e" /><path d="M982 316 L1008 262" stroke={KAYU_TUA} strokeWidth="4" strokeLinecap="round" /><path d="M970 322 L976 304 L990 310 L984 326 Z" fill={C.ink} />
    <Santri x={1034} y={318} s={1.08} putri sarung={C.forest} atasan={C.mint} />
    <Kelapa x={270} y={290} />
    <Kelapa x={1160} y={286} s={0.95} />
    <Pohon x={1300} y={296} s={1.1} />
    <Pohon x={150} y={298} />
  </Latar>
);

/** Halaman tidak ditemukan: santri di persimpangan sawah. */
export const PersimpanganSawah = () => (
  <Latar matahari={[890, 84]} gunung={620} awan={[[330, 120, 0.9], [980, 130, 0.8]]}>
    <Tanah />
    <path d="M700 284 H744 C740 300 760 324 800 340 H640 C684 324 704 300 700 284 Z" fill="#cbb98e" />
    <path d="M764 150 H774 V306 H764 Z" fill={KAYU_TUA} />
    <path d="M700 160 H792 L808 175 L792 190 H700 Z" fill={C.paper} /><path d="M838 200 H746 L730 215 L746 230 H838 Z" fill={C.gold} />
    <text x="746" y="181" textAnchor="middle" fontSize="16" fontWeight="700" fill={C.forest}>Masjid</text>
    <text x="790" y="221" textAnchor="middle" fontSize="16" fontWeight="700" fill={C.ink}>Asrama</text>
    <Santri x={690} y={316} s={1.3} sarung={BIRU} />
    <Kelapa x={470} y={290} /><Kelapa x={420} y={296} s={0.8} /><Kelapa x={960} y={286} s={0.95} /><Pohon x={1180} y={296} s={1.1} /><Pohon x={250} y={298} />
  </Latar>
);
