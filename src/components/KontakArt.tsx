// Gambar khusus halaman Kontak, satu gaya dengan PendaftaranArt.
import { C, Kelapa, Santri } from './PendaftaranArt';

const KACA = '#cfe6ee';
const ASPAL = '#34514a';

const Roda = ({ x, y, r = 8 }: { x: number; y: number; r?: number }) => (
  <>
    <circle cx={x} cy={y} r={r} fill={C.ink} />
    <circle cx={x} cy={y} r={r * 0.42} fill={C.line} />
  </>
);

const Angkot = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M2 -8 V-40 C2 -47 6 -50 12 -50 H70 C76 -50 80 -47 83 -41 L91 -27 C97 -25 99 -22 99 -17 V-8 Z" fill={C.gold} />
    <path d="M2 -21 H99 V-14 H2 Z" fill={C.leaf} />
    <path d="M9 -43 H26 V-27 H9 Z M52 -43 H66 V-27 H52 Z M71 -43 H75 C77 -43 78 -42 79 -40 L85 -27 H71 Z" fill={KACA} />
    <path d="M30 -44 H48 V-9 H30 Z" fill={C.ink} opacity=".75" />
    <rect x="93" y="-21" width="6" height="6" fill={C.paper} />
    <Roda x={20} y={-7} /><Roda x={78} y={-7} />
  </g>
);

const Ojek = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M10 -9 L18 -24 H38 L46 -14 L52 -32" fill="none" stroke={C.clay} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M52 -32 L58 -9 M48 -35 H56" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
    <path d="M12 -28 H37" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
    <path d="M30 -30 L42 -24 L40 -12" fill="none" stroke={C.ink} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M23 -29 C22 -44 25 -52 32 -52 C38 -52 40 -45 38 -29 Z" fill={C.leaf} />
    <path d="M34 -46 L49 -36" stroke={C.leaf} strokeWidth="5" strokeLinecap="round" />
    <circle cx="33" cy="-59" r="6" fill={C.skin} />
    <path d="M25 -59 C25 -70 41 -70 41 -60 L34 -61 V-55 H27 C25 -56 25 -58 25 -59 Z" fill={C.forest} />
    <Roda x={9} y={-8} /><Roda x={59} y={-8} />
  </g>
);

export const GerbangPesantren = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 1440 340" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
    <circle cx="520" cy="96" r="36" fill={C.gold} />
    <path d="M560 300 C720 220 850 110 930 58 C950 45 978 45 1000 60 C1100 134 1240 226 1420 300 Z" fill="#0b5f58" />
    <path d="M966 48 C978 48 990 53 1000 60 C1100 134 1240 226 1420 300 H1090 C1040 216 1010 130 966 48 Z" fill="#094f4c" />
    <g fill="#fff" fillOpacity=".8">
      <path d="M842 140 C850 122 878 124 888 136 C902 120 934 124 942 140 C960 128 984 134 990 148 C1012 144 1024 156 1018 164 H830 C820 158 826 142 842 140 Z" />
      <path d="M262 132 C268 114 294 112 304 124 C316 108 346 112 350 130 C368 126 378 140 372 148 H254 C244 144 248 132 262 132 Z" />
    </g>
    <path d="M0 226 C200 190 360 220 560 208 C800 196 1000 222 1180 206 C1290 198 1380 204 1440 212 V340 H0 Z" fill="#0c6b4f" />

    {/* Asrama dan masjid di balik pagar */}
    <path d="M800 176 H940 V250 H800 Z" fill={C.sand} />
    <path d="M786 180 L812 150 H928 L954 180 Z" fill={C.clay} />
    {[816, 842, 868, 894, 920].map((x) => <rect key={x} x={x - 6} y="194" width="12" height="17" fill={C.forest} />)}
    <path d="M520 184 H608 V250 H520 Z" fill={C.paper} />
    <path d="M514 178 H614 V188 H514 Z" fill={C.gold} />
    <path d="M536 178 C530 156 546 146 564 130 C582 146 598 156 592 178 Z" fill={C.leaf} />
    <path d="M564 130 V116" stroke={C.gold} strokeWidth="3" />
    <circle cx="564" cy="113" r="4" fill={C.gold} />

    <path d="M0 254 C260 226 480 246 720 242 C980 238 1200 252 1440 236 V340 H0 Z" fill="#178a5e" />

    {/* Pagar dan gapura */}
    <path d="M420 228 H650 V272 H420 Z M790 228 H1020 V272 H790 Z" fill={C.paper} />
    <path d="M414 222 H650 V230 H414 Z M790 222 H1026 V230 H790 Z" fill={C.clay} />
    <path d={[440, 470, 500, 530, 560, 590, 620, 810, 840, 870, 900, 930, 960, 990].map((x) => `M${x} 238 V260`).join(' ')} stroke={C.mint} strokeWidth="10" />
    <path d="M646 150 H672 V272 H646 Z M768 150 H794 V272 H768 Z" fill={C.sand} />
    <path d="M640 128 H800 V160 H640 Z" fill={C.forest} />
    <text x="720" y="151" textAnchor="middle" fontSize="20" fontWeight="700" letterSpacing="4" fill={C.paper}>GCNI</text>
    <path d="M622 130 L654 100 H786 L818 130 Z" fill={C.clay} />
    <path d="M622 130 H818" stroke="#8f3826" strokeWidth="5" />

    <path d="M0 278 C300 262 520 272 720 270 C980 268 1200 276 1440 266 V340 H0 Z" fill="#2ba06c" />
    <path d="M672 270 H768 L800 300 H640 Z" fill="#cbb98e" />
    <path d="M0 292 H1440 V332 H0 Z" fill={ASPAL} />
    <path d="M0 312 H1440" stroke={C.paper} strokeWidth="3" strokeDasharray="34 26" opacity=".7" />
    <path d="M0 332 H1440 V340 H0 Z" fill={C.forest} />

    <Kelapa x={228} y={284} />
    <Kelapa x={282} y={288} s={0.78} />
    <Kelapa x={1090} y={280} s={0.9} />
    <Kelapa x={1300} y={284} s={1.05} />
    <Santri x={722} y={284} s={0.72} sarung={C.leaf} />
    <Santri x={696} y={288} sarung="#3b6ea5" />
    <Santri x={746} y={288} s={0.95} putri sarung={C.clay} />
    <Angkot x={488} y={320} s={1.05} />
    <Ojek x={862} y={322} s={0.95} />
  </svg>
);

const Tanah = ({ fill = C.mint }: { fill?: string }) => <path d="M0 108 H200 V130 H0 Z" fill={fill} />;

const GAMBAR = {
  alamat: (
    <g>
      <Tanah />
      <path d="M96 22 V112" stroke="#5b4a35" strokeWidth="6" />
      <path d="M44 28 H140 L154 42 L140 56 H44 Z" fill={C.forest} />
      <text x="94" y="46.5" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.paper}>Neglasari</text>
      <path d="M150 64 H62 L50 76 L62 88 H150 Z" fill={C.gold} />
      <text x="104" y="80.5" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.ink}>Darangdan</text>
      <path d="M30 112 l-4 -12 M30 112 v-15 M30 112 l5 -11 M168 114 l-4 -12 M168 114 v-15 M168 114 l5 -11" stroke={C.leaf} strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  telepon: (
    <g>
      <Tanah />
      <path d="M58 108 C58 78 68 62 82 58 H118 C132 62 142 78 142 108 Z" fill={C.clay} />
      <path d="M52 52 C52 30 148 30 148 52 V60 C148 66 126 66 124 60 V54 C116 48 84 48 76 54 V60 C74 66 52 66 52 60 Z" fill={C.ink} />
      <circle cx="100" cy="84" r="19" fill={C.paper} />
      {[[92, 95], [87.8, 89], [87.1, 81.8], [90.3, 75.3], [96.4, 71.5], [103.6, 71.5], [109.7, 75.3], [112.9, 81.8], [112.2, 89]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.5" fill={C.ink} />)}
      <circle cx="100" cy="84" r="5" fill={C.gold} />
      <path d="M142 100 C158 100 150 118 166 116 C176 114 174 104 184 106" fill="none" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  whatsapp: (
    <g>
      <rect x="65" y="10" width="74" height="118" rx="9" fill={C.ink} opacity=".14" />
      <rect x="62" y="7" width="74" height="118" rx="9" fill={C.ink} />
      <rect x="66" y="13" width="66" height="106" rx="4" fill={C.paper} />
      <path d="M66 17 a4 4 0 0 1 4 -4 H128 a4 4 0 0 1 4 4 V29 H66 Z" fill={C.leaf} />
      <circle cx="75" cy="21" r="4.5" fill={C.sand} />
      <text x="83" y="24" fontSize="8" fontWeight="600" fill="#fff">GCNI</text>
      <path d="M92 36 H128 V52 H92 Z M100 82 H128 V94 H100 Z" fill={C.mint} />
      <path d="M70 58 H112 V76 H70 Z" fill={C.mist} />
      <path d="M96 41 h28 M96 47 h20 M74 64 h33 M74 70 h24 M104 88 h20" stroke={C.ink} strokeOpacity=".4" strokeWidth="2" strokeLinecap="round" />
      <rect x="70" y="104" width="58" height="10" rx="5" fill={C.mist} />
    </g>
  ),
  email: (
    <g>
      <path d="M44 54 L100 16 L156 54 V112 H44 Z" fill={C.ink} opacity=".14" transform="translate(3 4)" />
      <path d="M44 54 L100 16 L156 54 V112 H44 Z" fill="#d99a22" />
      <path d="M58 26 H142 V90 H58 Z" fill={C.paper} />
      <path d="M68 38 h42 M68 47 h62 M68 56 h54 M68 65 h60" stroke={C.line} strokeWidth="2.6" strokeLinecap="round" />
      <rect x="124" y="32" width="11" height="13" fill={C.clay} />
      <path d="M44 54 L100 90 L156 54 V112 H44 Z" fill={C.gold} />
      <path d="M44 112 L90 83.5 L100 90 L110 83.5 L156 112 Z" fill="#e5a727" />
    </g>
  ),
  toll: (
    <g>
      <path d="M0 74 H200 V130 H0 Z" fill={ASPAL} />
      <path d="M52 74 L30 130 M148 74 L170 130" stroke={C.paper} strokeWidth="3" strokeDasharray="10 8" opacity=".8" />
      <path d="M26 34 H38 V92 H26 Z M94 34 H106 V92 H94 Z M162 34 H174 V92 H162 Z" fill={C.sand} />
      <path d="M14 16 H186 V38 H14 Z" fill={C.leaf} />
      <text x="100" y="31.5" textAnchor="middle" fontSize="12" fontWeight="700" letterSpacing="1" fill={C.paper}>GERBANG TOL</text>
      <path d="M86 62 H114 V98 H86 Z" fill={C.gold} /><path d="M91 67 H109 V80 H91 Z" fill={KACA} />
      <path d="M114 88 H160" stroke={C.clay} strokeWidth="5" /><path d="M122 88 H130 M140 88 H148" stroke={C.paper} strokeWidth="5" />
      <path d="M46 112 V100 L51 88 H75 L80 100 V112 Z" fill={C.clay} /><path d="M54 91 H72 L75 100 H51 Z" fill={KACA} />
      <path d="M49 105 h7 M70 105 h7" stroke={C.gold} strokeWidth="4" /><path d="M48 112 h8 v5 h-8 Z M70 112 h8 v5 h-8 Z" fill={C.ink} />
    </g>
  ),
  train: (
    <g>
      <Tanah fill="#b9a988" />
      <path d="M0 22 H200" stroke={C.ink} strokeWidth="2" /><path d="M60 22 L74 37 M88 22 L74 37" fill="none" stroke={C.ink} strokeWidth="2" />
      <path d="M0 38 H132 C156 38 176 60 182 84 C184 94 178 100 168 100 H0 Z" fill={C.paper} />
      <path d="M0 74 H179 C183 90 182 100 168 100 H0 Z" fill="#3b6ea5" /><path d="M0 72 H178 L180 78 H0 Z" fill={C.clay} />
      <path d="M134 46 C150 48 162 58 168 70 H134 Z" fill={C.ink} />
      <path d="M8 48 H34 V66 H8 Z M42 48 H68 V66 H42 Z M104 48 H126 V66 H104 Z" fill={KACA} />
      <path d="M76 46 H96 V98 H76 Z" fill={C.mist} stroke={C.line} strokeWidth="2" />
      <circle cx="170" cy="88" r="4" fill={C.gold} />
      <Roda x={22} y={101} r={7} /><Roda x={44} y={101} r={7} /><Roda x={128} y={101} r={7} /><Roda x={150} y={101} r={7} />
      <path d="M6 116 H194" stroke="#5b4a35" strokeWidth="7" strokeDasharray="12 12" /><path d="M0 110 H200" stroke={C.ink} strokeWidth="4" />
    </g>
  ),
  bus: (
    <g>
      <Tanah fill={ASPAL} />
      <path d="M14 100 V34 C14 27 18 24 25 24 H172 C181 24 185 29 186 38 L189 76 V100 Z" fill={C.leaf} />
      <path d="M14 78 C60 66 100 92 189 74 V100 H14 Z" fill={C.gold} />
      <path d="M22 33 H50 V58 H22 Z M54 33 H82 V58 H54 Z M86 33 H114 V58 H86 Z M118 33 H146 V58 H118 Z" fill={KACA} />
      <path d="M152 33 H176 C179 33 180 36 180 38 L183 66 V98 H152 Z" fill={KACA} stroke={C.forest} strokeWidth="2" />
      <path d="M22 58 L36 33 M86 58 L100 33" stroke="#fff" strokeWidth="4" opacity=".6" />
      <Roda x={46} y={101} r={12} /><Roda x={134} y={101} r={12} />
      <path d="M0 122 H200" stroke={C.paper} strokeWidth="2.5" strokeDasharray="18 14" opacity=".7" />
    </g>
  ),
  car: (
    <g>
      <Tanah fill={ASPAL} />
      <path d="M12 130 L22 108 M188 130 L178 108" stroke={C.paper} strokeWidth="3" />
      <path d="M168 30 V108" stroke={C.ink} strokeWidth="4" /><rect x="152" y="14" width="32" height="32" rx="4" fill="#3b6ea5" />
      <text x="168" y="38" textAnchor="middle" fontSize="23" fontWeight="700" fill="#fff">P</text>
      <path d="M20 106 V84 C20 77 24 74 32 72 L48 50 C50 47 54 45 58 45 H100 C105 45 108 47 111 50 L128 71 L142 76 C148 78 150 82 150 88 V106 Z" fill={C.clay} />
      <path d="M44 71 L56 54 C57 52 59 51 61 51 H78 V71 Z M84 51 H99 C101 51 103 52 104 54 L117 71 H84 Z" fill={KACA} />
      <path d="M81 72 V104 M88 79 h9 M50 79 h9" stroke="#8f3826" strokeWidth="2.5" strokeLinecap="round" /><rect x="143" y="82" width="7" height="7" fill={C.gold} />
      <Roda x={48} y={106} r={11} /><Roda x={122} y={106} r={11} />
    </g>
  ),
  ojek: (
    <g>
      <Tanah fill={ASPAL} />
      <path d="M16 108 V70 H44 V108 Z M160 108 V58 H188 V108 Z" fill={C.mint} /><path d="M10 72 L30 56 L50 72 Z M154 60 L174 44 L194 60 Z" fill={C.clay} />
      <Ojek x={48} y={116} s={1.5} />
    </g>
  ),
  gps: (
    <g>
      <path d="M26 30 L74 16 L126 30 L174 16 V100 L126 114 L74 100 L26 114 Z" fill={C.ink} opacity=".14" transform="translate(3 4)" />
      <path d="M26 30 L74 16 V100 L26 114 Z M126 30 L174 16 V100 L126 114 Z" fill={C.paper} /><path d="M74 16 L126 30 V114 L74 100 Z" fill="#efe8d4" />
      <path d="M26 88 L50 74 L74 82 V100 L26 114 Z" fill={C.mint} /><path d="M126 30 L174 16 V44 L150 54 L126 46 Z" fill={C.mint} />
      <path d="M26 56 C50 40 62 64 90 56 C120 48 130 76 174 62" fill="none" stroke="#8fb7d3" strokeWidth="6" />
      <path d="M44 96 L62 72 L92 82 L112 68" fill="none" stroke={C.clay} strokeWidth="3" strokeDasharray="6 5" />
      <path d="M112 68 C98 52 94 44 94 37 A18 18 0 0 1 130 37 C130 44 126 52 112 68 Z" fill={C.clay} /><circle cx="112" cy="37" r="7" fill={C.paper} />
      <circle cx="44" cy="96" r="4.5" fill={C.ink} />
    </g>
  ),
};

export type JenisGambarKontak = keyof typeof GAMBAR;

export const GambarKontak = ({ jenis }: { jenis: JenisGambarKontak }) => (
  <svg viewBox="0 0 200 130" className="w-full bg-[#e3f1ea]" aria-hidden="true">{GAMBAR[jenis]}</svg>
);

// "08:00 - 16:00 WIB" menjadi [8, 16], "24/7" menjadi [0, 24], "Tutup" menjadi null
const bacaJam = (teks: string): [number, number] | null => {
  if (teks === '24/7') return [0, 24];
  const m = teks.match(/(\d+):(\d+)\s*-\s*(\d+):(\d+)/);
  return m ? [Number(m[1]) + Number(m[2]) / 60, Number(m[3]) + Number(m[4]) / 60] : null;
};

const persen = (jam: number) => `${(jam / 24) * 100}%`;

export const JadwalJam = ({ baris }: { baris: { label: string; jam: string; warna?: string }[] }) => (
  <div>
    <dl className="space-y-5">
      {baris.map(({ label, jam, warna = 'bg-[#0f8a65]' }) => {
        const rentang = bacaJam(jam);
        return (
          <div key={label} className="grid grid-cols-2 items-center gap-x-4 gap-y-2 md:grid-cols-[9rem_1fr_10rem]">
            <dt className="font-semibold text-gray-900">{label}</dt>
            <dd className="text-right text-gray-600 md:order-3">{jam}</dd>
            <dd aria-hidden="true" className="relative col-span-2 h-5 overflow-hidden rounded-sm bg-[#e3f1ea] md:order-2 md:col-span-1">
              {rentang && <span className={`absolute inset-y-0 ${warna}`} style={{ left: persen(rentang[0]), width: persen(rentang[1] - rentang[0]) }} />}
            </dd>
          </div>
        );
      })}
    </dl>
    <div aria-hidden="true" className="mt-2 grid gap-x-4 md:grid-cols-[9rem_1fr_10rem]">
      <div className="relative h-5 text-xs text-gray-500 md:col-start-2">
        {[0, 6, 12, 18, 24].map((j) => (
          <span key={j} className={`absolute ${j === 0 ? '' : j === 24 ? '-translate-x-full' : '-translate-x-1/2'}`} style={{ left: persen(j) }}>
            {String(j).padStart(2, '0')}:00
          </span>
        ))}
      </div>
    </div>
  </div>
);
