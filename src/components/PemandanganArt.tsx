// Pemandangan pondok di bagian atas tiap halaman. Bagian penting ada di x 420 sampai 1020, karena HP hanya menampilkan bagian tengah.
import type { CSSProperties, ReactNode } from 'react';
import { Adegan } from './Adegan';
import k from './Kartun.module.css';
import { Duduk, Orang, Santri } from './KartunArt';
import { C, Kelapa } from './PendaftaranArt';

const BIRU = '#3b6ea5';
const KAYU = '#8a6a44';
const KAYU_TUA = '#5b4a35';
const GENTENG_TUA = '#8f3826';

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

/** Berjalan bolak-balik sejauh `jauh`. */
const Jalan = ({ x, y, jauh, mulai = 0, children }: { x: number; y: number; jauh: number; mulai?: number; children: ReactNode }) => (
  <g transform={`translate(${x} ${y})`}><g className={k.jalan} style={{ '--jauh': `${jauh}px`, ...tunda(mulai) } as CSSProperties}><g className={k.langkah}>{children}</g></g></g>
);

/** Pintu lengkung masjid, y adalah garis lantai. */
const Lengkung = ({ x, y, w = 11, h = 52 }: { x: number; y: number; w?: number; h?: number }) => (
  <path d={`M${x - w} ${y} V${y - h * 0.62} C${x - w} ${y - h * 0.8} ${x - w * 0.36} ${y - h * 0.88} ${x} ${y - h} C${x + w * 0.36} ${y - h * 0.88} ${x + w} ${y - h * 0.8} ${x + w} ${y - h * 0.62} V${y} Z`} fill={C.forest} />
);

/** Tentang: mengaji di bawah pohon besar. */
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

const TOKOH = {
  tahfidz: (
    <Orang bawahan={BIRU} tawa miring={-3} kiri={{ d: 'M15 -57 C24 -50 24 -42 20 -38', x: 15, y: -36, putar: 60 }} kanan={{ d: 'M15 -57 C24 -50 24 -42 20 -38', x: 15, y: -36, putar: 60 }}>
      <rect x="-13" y="-59" width="26" height="31" rx="2" fill="#fff" /><rect x="-13" y="-59" width="24" height="30" rx="2" fill={C.forest} /><rect x="-10.5" y="-56.5" width="19" height="25" rx="1" fill="none" stroke={C.gold} strokeWidth="1.3" />
      <path d="M-1 -52 l2.4 3.6 4.2 1 -2.8 3.4 .3 4.4 -4.1 -1.6 -4.1 1.6 .3 -4.4 -2.8 -3.4 4.2 -1 Z" fill={C.gold} />
    </Orang>
  ),
  entrepreneurship: (
    <Orang atasan={C.gold} hias="#fff" bawahan={C.clay} tawa jeda={-1} kiri={{ d: 'M14 -57 C22 -50 23 -44 21 -40', x: 18, y: -35, putar: 30 }} kanan={{ d: 'M14 -57 C22 -50 23 -44 21 -40', x: 18, y: -35, putar: 30 }}>
      <path d="M-15 -46 C-17 -54 -8 -57 -5 -51 C-4 -58 5 -58 6 -51 C10 -57 17 -53 15 -46 Z" fill={C.leaf} /><circle cx="-9" cy="-47" r="4.6" fill="#dc4a34" /><circle cx="9" cy="-47" r="4.6" fill="#dc4a34" /><circle cx="0" cy="-48" r="4.8" fill="#f08a2c" />
      <path d="M-19 -47 H19 L17 -30 H-17 Z" fill="#a5825a" /><path d="M-18.5 -41.5 H18.5 M-17.8 -36 H17.8" stroke={KAYU_TUA} strokeOpacity=".6" strokeWidth="1.4" />
    </Orang>
  ),
  courtesy: (
    <Orang tokoh="ustadz" atasan="#fff" hias={C.leaf} bawahan={C.forest} jeda={-2.4} kiri={{ d: 'M14 -57 C22 -48 18 -43 8 -45', x: 1, y: -47, putar: 80 }} />
  ),
  international: (
    <Orang atasan={C.mint} hias={C.forest} bawahan={C.leaf} tawa jeda={-3.2} kiri={{ d: 'M14 -57 C21 -50 21 -42 15 -38', x: 9.5, y: -35, putar: 70 }} kanan={{ d: 'M14 -57 C22 -52 22 -47 18 -45', x: 13, y: -43, putar: 50 }}>
      <circle cy="-45" r="13.5" fill="#6fb3d6" /><path d="M-10 -52 C-4 -58 3 -56 2 -51 C1 -46 -5 -48 -6 -43 C-9 -42 -12 -47 -10 -52 Z M4 -44 C9 -48 13 -44 10 -39 C7 -34 3 -38 4 -44 Z M-6 -37 C-3 -39 0 -37 -1 -34 C-3 -32 -6 -34 -6 -37 Z" fill={C.leaf} /><path d="M-8 -52 C-6 -55 -4 -56 -2 -56.5" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" opacity=".7" />
    </Orang>
  ),
  language: (
    <Orang tokoh="putri" atasan="#fff" bawahan="#c9607c" tawa jeda={-0.6} kanan={{ d: 'M17 -48 C24 -46 28 -52 28 -60', x: 28.5, y: -66, putar: 180, className: k.lambai }} />
  ),
};

export type JenisTokoh = keyof typeof TOKOH;

/** Satu tokoh dari hero Program, untuk berdiri di dekat fotonya. */
export const TokohProgram = ({ id, className }: { id: string; className?: string }) => {
  const tokoh = TOKOH[id as JenisTokoh];
  return tokoh ? <Adegan viewBox="-36 -114 72 118" className={className}><ellipse rx="24" ry="3.6" fill={C.ink} opacity=".16" /><g className={k.napas}>{tokoh}</g></Adegan> : null;
};

/** Program: lima orang di halaman pondok, masing-masing membawa ciri satu program. */
export const LimaProgram = () => (
  <Latar matahari={[1130, 88]} gunung={690} awan={[[210, 104, 0.9], [890, 58, 0.6]]}>
    <Tanah />
    <Kelapa x={330} y={294} s={1.1} /><Kelapa x={278} y={300} s={0.85} /><Kelapa x={1190} y={290} />
    <Pohon x={150} y={300} s={1.1} /><Pohon x={1320} y={298} s={1.15} />
    {[482, 602, 722, 842, 958].map((x) => <ellipse key={x} cx={x} cy="332" rx="40" ry="6" fill={C.ink} opacity=".16" />)}

    {([['tahfidz', 482, 1.62], ['entrepreneurship', 602, 1.62], ['courtesy', 722, 1.78], ['international', 842, 1.62], ['language', 958, 1.62]] as const).map(([id, x, s], i) => (
      <g key={id} transform={`translate(${x} 332) scale(${s})`}><g className={k.napas} style={tunda(-i * 0.7)}>{TOKOH[id]}</g></g>
    ))}
    <g className={k.apung}><path d="M884 120 H934 a7 7 0 0 1 7 7 V147 a7 7 0 0 1 -7 7 H926 L922 164 L912 154 H884 a7 7 0 0 1 -7 -7 V127 a7 7 0 0 1 7 -7 Z" fill="#fff" /><text x="909" y="144" textAnchor="middle" fontSize="20" fontWeight="700" fill={C.forest}>أهلا</text></g>
    <g className={k.apung} style={tunda(-1.6)}><path d="M960 96 H1018 a7 7 0 0 1 7 7 V125 a7 7 0 0 1 -7 7 H990 L980 143 L976 132 H960 a7 7 0 0 1 -7 -7 V103 a7 7 0 0 1 7 -7 Z" fill={C.gold} /><text x="989" y="120" textAnchor="middle" fontSize="19" fontWeight="700" fill={C.ink}>Hello</text></g>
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

    {[
      { x: 620, y: 191, isi: <><path d="M592 190 H648 V256 H592 Z" fill={C.paper} /><path d="M598 196 H642 V222 H598 Z" fill={C.mint} /><path d="M599 230 h40 M599 238 h34 M599 246 h38" stroke={C.line} strokeWidth="2.6" /><path d="M598 218 L610 206 L620 214 L630 204 L642 219 V222 H598 Z" fill={C.leaf} /></> },
      { x: 691, y: 189, isi: <><path d="M660 188 H722 V224 H660 Z" fill={C.gold} /><path d="M668 198 h44 M668 206 h36 M668 214 h40" stroke={C.ink} strokeOpacity=".5" strokeWidth="2.6" /></> },
      { x: 691, y: 231, isi: <><path d="M664 230 H718 V260 H664 Z" fill={C.paper} /><path d="M671 239 h38 M671 246 h30 M671 253 h34" stroke={C.line} strokeWidth="2.6" /></> },
      { x: 757, y: 191, isi: <><path d="M734 190 H780 V258 H734 Z" fill={C.leaf} /><path d="M750 220 L746 236 L757 230 L768 236 L764 220 Z" fill={C.clay} /><circle cx="757" cy="212" r="11" fill={C.gold} /><path d="M742 244 h30 M746 251 h22" stroke={C.paper} strokeWidth="2.6" /></> },
      { x: 821, y: 189, isi: <><path d="M794 188 H848 V220 H794 Z" fill={C.paper} /><path d="M801 197 h40 M801 205 h32 M801 213 h36" stroke={C.line} strokeWidth="2.6" /></> },
      { x: 821, y: 229, isi: <><path d="M796 228 H846 V260 H796 Z" fill={C.clay} /><path d="M804 238 h34 M804 246 h26" stroke={C.paper} strokeWidth="2.6" /></> },
    ].map(({ x, y, isi }, i) => (
      <g key={`${x}-${y}`} className={k.kertas} style={{ transformOrigin: `${x}px ${y}px`, ...tunda(-i * 0.9) }}>{isi}<circle cx={x} cy={y} r="2.6" fill={C.ink} /></g>
    ))}

    {[
      { x: 610, atasan: C.paper, sarung: BIRU }, { x: 654, atasan: C.mint, sarung: C.clay },
      { x: 784, atasan: C.paper, sarung: C.forest, putri: true }, { x: 828, atasan: C.gold, sarung: C.clay, putri: true },
    ].map(({ x, ...baju }, i) => <g key={x} transform={`translate(${x} ${i % 3 ? 339 : 335})`}><g className={k.napas} style={tunda(-i * 0.8)}><Santri belakang x={0} y={0} s={1.5} {...baju} /></g></g>)}
    <Jalan x={390} y={326} jauh={130}><Santri x={0} y={0} s={1.5} sarung={C.leaf} /></Jalan>
    <Jalan x={924} y={328} jauh={110} mulai={-9}><Santri x={0} y={0} s={1.5} putri sarung={C.forest} atasan={C.mint} /></Jalan>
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

    {[620, 670, 720, 770, 820].map((x, i) => (
      <g key={x} transform={`translate(${x} 276) scale(1.24)`}><g className={k.dendang} style={tunda(i % 2 ? -0.7 : 0)}>
        <Santri polos x={0} y={0} s={1.22} sarung={i % 2 ? BIRU : C.clay} atasan={i === 2 ? C.gold : C.paper} />
        {i === 2 ? (
          <><path d="M9 -24 L6 -33" stroke={C.ink} strokeWidth="2.6" strokeLinecap="round" /><circle cx="5" cy="-36" r="3.4" fill="#4d5a57" /><circle cx="9.5" cy="-23" r="2.8" fill="#e2a878" /></>
        ) : (
          <><circle cx="1" cy="-22" r="9.5" fill={C.sand} stroke={KAYU_TUA} strokeWidth="2.6" /><g className={k.tabuh}><path d="M11 -27 L4 -22" stroke="#e2a878" strokeWidth="4.2" strokeLinecap="round" /></g></>
        )}
      </g></g>
    ))}
    {[[596, 204], [694, 196], [800, 200]].map(([x, y], i) => <path key={x} className={k.nada} style={tunda(-i * 1.3)} d={`M${x} ${y} v-15 l9 -3 v14 M${x} ${y} a3.4 2.8 0 1 1 -.1 -.1 M${x + 9} ${y - 4} a3.4 2.8 0 1 1 -.1 -.1`} fill={C.gold} stroke={C.gold} strokeWidth="2" />)}

    {/* Kamera dan penonton */}
    <path d="M474 260 L456 334 M474 260 L494 334 M474 260 V330" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
    <rect x="452" y="230" width="42" height="28" rx="4" fill={C.ink} />
    <path d="M494 238 L510 232 V256 L494 250 Z" fill={C.ink} /><circle cx="466" cy="224" r="8" fill={C.ink} /><circle cx="484" cy="224" r="8" fill={C.ink} />
    <circle className={k.kedip} cx="460" cy="238" r="2.6" fill="#ff6a4d" />
    <g transform="translate(436 334)"><g className={k.napas}><Santri belakang x={0} y={0} s={1.5} atasan={C.mint} sarung={C.leaf} /></g></g>
    {[
      { x: 588, atasan: C.paper }, { x: 632, atasan: C.mint }, { x: 676, atasan: C.sand },
      { x: 768, atasan: C.paper, putri: true }, { x: 812, atasan: C.gold, putri: true }, { x: 856, atasan: C.mint, putri: true },
    ].map(({ x, ...baju }, i) => <g key={x} transform={`translate(${x} 354)`}><g className={k.dendang} style={{ animationDuration: '1.4s', ...tunda(i % 2 ? -1.4 : 0) }}><Santri belakang x={0} y={0} s={1.36} sarung={C.forest} {...baju} /></g></g>)}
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

    <Duduk x={612} y={293} s={1.7} angguk sarung={BIRU} atasan={C.mint} />
    <Duduk x={670} y={295} s={1.6} angguk putri sarung={C.forest} atasan={C.paper} />
    <Duduk x={806} y={293} s={1.8} angguk ustadz sarung={C.forest} rehal />

    <g className={k.ucap} style={{ transformOrigin: '82% 100%' }}><path d="M560 60 H660 C668 60 672 64 672 72 V112 C672 120 668 124 660 124 H650 L642 142 L630 124 H560 C552 124 548 120 548 112 V72 C548 64 552 60 560 60 Z" fill={C.paper} />
    <text x="610" y="110" textAnchor="middle" fontSize="50" fontWeight="700" fill={C.clay}>?</text></g>
    <g className={k.ucap} style={{ transformOrigin: '44% 100%', ...tunda(3.2) }}><path d="M756 48 H888 C896 48 900 52 900 60 V108 C900 116 896 120 888 120 H824 L812 140 L800 120 H756 C748 120 744 116 744 108 V60 C744 52 748 48 756 48 Z" fill={C.gold} />
    <path d="M762 68 h118 M762 84 h104 M762 100 h74" stroke={C.ink} strokeOpacity=".6" strokeWidth="6" strokeLinecap="round" /></g>

    <Jalan x={380} y={328} jauh={64}><Santri x={0} y={0} s={1.5} sarung={C.leaf} /></Jalan>
    <Jalan x={1000} y={328} jauh={70} mulai={-8}><Santri x={0} y={0} s={1.5} putri sarung={C.clay} atasan={C.mint} /></Jalan>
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
    <g transform="translate(796 222)"><g className={k.napas}><Santri polos x={0} y={0} s={1.2} atasan={C.mint} sarung={BIRU} /></g></g>
    <path d="M832 210 H850 V222 H832 Z M836 200 H846 V210 H836 Z" fill={C.clay} />

    {/* Estafet bata */}
    {[430, 474, 518, 562].map((x, i) => (
      <g key={x} transform={`translate(${x} 324)`}><g className={k.dendang} style={{ animationDuration: '.95s', ...tunda(-i * 0.24) }}><Santri polos x={0} y={0} s={1.36} atasan={[C.paper, C.gold, C.mint, C.paper][i]} sarung={[C.clay, C.forest, BIRU, C.leaf][i]} /></g></g>
    ))}
    {[0, 1, 2, 3, 4].map((i) => <path key={i} className={k.bata} d={`M${371 + i * 44} 293 h18 v10 h-18 Z`} fill={C.clay} stroke={C.sand} />)}
    <path d="M364 302 h20 v10 h-20 Z M386 302 h20 v10 h-20 Z M375 291 h20 v10 h-20 Z M364 313 h20 v10 h-20 Z M386 313 h20 v10 h-20 Z" fill={C.clay} stroke={C.sand} />
    <path d="M924 320 C936 288 976 282 1006 320 Z" fill="#cbb98e" /><path d="M982 316 L1008 262" stroke={KAYU_TUA} strokeWidth="4" strokeLinecap="round" /><path d="M970 322 L976 304 L990 310 L984 326 Z" fill={C.ink} />
    <Jalan x={1020} y={328} jauh={60}><Santri x={0} y={0} s={1.4} putri sarung={C.forest} atasan={C.mint} /></Jalan>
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
    <g className={k.goyang} style={{ transformOrigin: '769px 175px' }}><path d="M700 160 H792 L808 175 L792 190 H700 Z" fill={C.paper} />
      <text x="746" y="181" textAnchor="middle" fontSize="16" fontWeight="700" fill={C.forest}>Masjid</text></g>
    <g className={k.goyang} style={{ transformOrigin: '769px 215px', ...tunda(-2) }}><path d="M838 200 H746 L730 215 L746 230 H838 Z" fill={C.gold} />
      <text x="790" y="221" textAnchor="middle" fontSize="16" fontWeight="700" fill={C.ink}>Asrama</text></g>
    <g transform="translate(680 328)"><g className={k.napas}><Santri x={0} y={0} s={2} sarung={BIRU} /></g></g>
    <Kelapa x={470} y={290} /><Kelapa x={420} y={296} s={0.8} /><Kelapa x={960} y={286} s={0.95} /><Pohon x={1180} y={296} s={1.1} /><Pohon x={250} y={298} />
  </Latar>
);

/** Pendaftaran: calon santri berjalan menuju pondok. */
export const MenujuPondok = () => (
  <Latar matahari={[985, 84]} gunung={600} awan={[[300, 112, 0.9], [1080, 96, 0.8]]}>
    <path d="M864 204 H1010 V274 H864 Z" fill={C.sand} />
    <path d="M850 206 L878 176 H996 L1024 206 Z" fill={C.clay} />
    <path d="M850 206 H1024" stroke={GENTENG_TUA} strokeWidth="4" />
    {[880, 908, 936, 964, 990].map((x) => <rect key={x} x={x - 6} y="222" width="13" height="18" fill={C.forest} />)}
    <path d="M738 198 H852 V274 H738 Z" fill={C.paper} />
    <path d="M730 190 H860 V202 H730 Z" fill={C.gold} />
    <path d="M758 190 C750 162 772 150 795 130 C818 150 840 162 832 190 Z" fill={C.mint} />
    <path d="M795 130 V112" stroke={C.gold} strokeWidth="3" /><path d="M799 102 A7 7 0 1 0 801 113 A6 6 0 0 1 799 102 Z" fill={C.gold} />
    {[762, 795, 828].map((x) => <Lengkung key={x} x={x} y={276} w={11} h={54} />)}
    <path d="M700 276 V138 H720 V276 Z" fill={C.paper} /><path d="M694 138 H726 V146 H694 Z M697 180 H723 V186 H697 Z" fill={C.gold} />
    <path d="M699 138 C697 124 704 118 710 108 C716 118 723 124 721 138 Z" fill={C.mint} /><path d="M707 166 V156 C707 152 713 152 713 156 V166 Z" fill={C.forest} />
    <Tanah />
    <path d="M772 281 H818 C790 304 660 316 470 392 H350 C520 318 740 306 772 281 Z" fill="#cbb98e" />
    <Jalan x={452} y={334} jauh={96}><Santri x={0} y={0} s={1.7} sarung={C.clay} /></Jalan>
    <Jalan x={508} y={338} jauh={96} mulai={-0.4}><Santri x={0} y={0} s={1.56} sarung={BIRU} atasan={C.mint} /></Jalan>
    <g transform="translate(700 334)"><g className={k.napas}><Santri x={0} y={0} s={1.66} putri sarung={C.forest} /></g></g>
    <g transform="translate(748 338)"><g className={k.napas} style={tunda(-1.2)}><Santri x={0} y={0} s={1.56} putri sarung={C.clay} atasan={C.gold} /></g></g>
    <g transform="translate(900 334) scale(.8)"><g className={k.napas} style={tunda(-0.6)}><Orang tokoh="ustadz" atasan="#fff" bawahan={C.forest} hias={C.leaf} tawa jeda={-2} kiri={{ d: 'M17 -55 C25 -52 28 -58 28 -64', x: 28.5, y: -70, putar: 180, className: k.lambai }} /></g></g>
    <Kelapa x={250} y={290} /><Kelapa x={200} y={296} s={0.78} /><Kelapa x={1100} y={286} s={0.95} /><Pohon x={1270} y={296} s={1.1} />
  </Latar>
);
