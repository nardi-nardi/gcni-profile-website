// Gambar khusus halaman Kontak, satu gaya dengan PendaftaranArt.
import { Adegan } from './Adegan';
import k from './Kartun.module.css';
import { Santri } from './KartunArt';
import { C, Kelapa } from './PendaftaranArt';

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
    <circle cx="36.8" cy="-58.6" r=".95" fill={C.ink} /><path d="M35.2 -55.6 C36 -55 37 -55 37.6 -55.6" fill="none" stroke="#8f4a35" strokeWidth="1" strokeLinecap="round" />
    <Roda x={9} y={-8} /><Roda x={59} y={-8} />
  </g>
);

export const GerbangPesantren = ({ className = '' }: { className?: string }) => (
  <Adegan viewBox="0 0 1440 392" preserveAspectRatio="xMidYMax slice" className={className}>
    <circle className={k.sinar} cx="520" cy="96" r="50" fill={C.gold} opacity=".16" /><circle cx="520" cy="96" r="36" fill={C.gold} />
    <path d="M560 300 C720 220 850 110 930 58 C950 45 978 45 1000 60 C1100 134 1240 226 1420 300 Z" fill="#3a9a7b" />
    <path d="M966 48 C978 48 990 53 1000 60 C1100 134 1240 226 1420 300 H1090 C1040 216 1010 130 966 48 Z" fill="#2f8b6e" />
    <g className={k.awan} fill="#fff" fillOpacity=".8">
      <path d="M842 140 C850 122 878 124 888 136 C902 120 934 124 942 140 C960 128 984 134 990 148 C1012 144 1024 156 1018 164 H830 C820 158 826 142 842 140 Z" />
      <path d="M262 132 C268 114 294 112 304 124 C316 108 346 112 350 130 C368 126 378 140 372 148 H254 C244 144 248 132 262 132 Z" />
    </g>
    <path d="M0 226 C200 190 360 220 560 208 C800 196 1000 222 1180 206 C1290 198 1380 204 1440 212 V340 H0 Z" fill="#23805f" />

    {/* Asrama dan masjid di balik pagar */}
    <path d="M800 176 H940 V250 H800 Z" fill={C.sand} />
    <path d="M786 180 L812 150 H928 L954 180 Z" fill={C.clay} />
    {[816, 842, 868, 894, 920].map((x) => <rect key={x} x={x - 6} y="194" width="12" height="17" fill={C.forest} />)}
    <path d="M520 184 H608 V250 H520 Z" fill={C.paper} />
    <path d="M514 178 H614 V188 H514 Z" fill={C.gold} />
    <path d="M536 178 C530 156 546 146 564 130 C582 146 598 156 592 178 Z" fill={C.mint} />
    <path d="M564 130 C582 146 598 156 592 178 H572 C582 160 578 146 564 130 Z" fill="#84c4a8" />
    <path d="M564 130 V116" stroke={C.gold} strokeWidth="3" />
    <circle cx="564" cy="113" r="4" fill={C.gold} />

    <path d="M0 254 C260 226 480 246 720 242 C980 238 1200 252 1440 236 V340 H0 Z" fill="#1f9067" />

    {/* Pagar dan gapura */}
    <path d="M420 228 H650 V272 H420 Z M790 228 H1020 V272 H790 Z" fill={C.paper} />
    <path d="M414 222 H650 V230 H414 Z M790 222 H1026 V230 H790 Z" fill={C.clay} />
    <path d={[440, 470, 500, 530, 560, 590, 620, 810, 840, 870, 900, 930, 960, 990].map((x) => `M${x} 238 V260`).join(' ')} stroke={C.mint} strokeWidth="10" />
    <path d="M646 150 H672 V272 H646 Z M768 150 H794 V272 H768 Z" fill={C.sand} />
    <path d="M640 128 H800 V160 H640 Z" fill={C.forest} />
    <text x="720" y="151" textAnchor="middle" fontSize="20" fontWeight="700" letterSpacing="4" fill={C.paper}>GCNI</text>
    <path d="M622 130 L654 100 H786 L818 130 Z" fill={C.clay} />
    <path d="M622 130 H818" stroke="#8f3826" strokeWidth="5" />

    <path d="M0 278 C300 262 520 272 720 270 C980 268 1200 276 1440 266 V392 H0 Z" fill="#35a876" />
    <path d="M672 270 H768 L800 300 H640 Z" fill="#cbb98e" />
    <path d="M0 292 H1440 V332 H0 Z" fill={ASPAL} />
    <path d="M0 312 H1440" stroke={C.paper} strokeWidth="3" strokeDasharray="34 26" opacity=".7" />
    {/* Rumput yang melebur ke latar halaman (#e4f3ea) */}
    <path d="M0 350 C220 336 460 340 700 352 C960 365 1220 362 1440 344 V392 H0 Z" fill="#7cc9a1" />
    <path d="M0 362 C260 352 480 346 740 360 C1000 374 1220 374 1440 358 V392 H0 Z" fill="#b3e0c8" />
    <path d="M0 376 C240 364 500 360 760 372 C1020 384 1240 384 1440 371 V393 H0 Z" fill="#e4f3ea" />

    <Kelapa x={228} y={284} />
    <Kelapa x={282} y={288} s={0.78} />
    <Kelapa x={1090} y={280} s={0.9} />
    <Kelapa x={1300} y={284} s={1.05} />
    <Santri x={722} y={286} s={0.95} sarung={C.leaf} />
    <Santri x={692} y={290} s={1.3} sarung="#3b6ea5" />
    <Santri x={750} y={290} s={1.25} putri sarung={C.clay} />
    <g className={k.lewat} style={{ transform: 'translateX(488px)', animationDelay: '-9s' }}><g className={k.getar}><Angkot x={0} y={320} s={1.05} /></g></g>
    <g className={k.lewat} style={{ transform: 'translateX(862px)', animationDelay: '-15s' }}><g className={k.getar}><Ojek x={0} y={322} s={0.95} /></g></g>
  </Adegan>
);

const Velg = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 10})`}>
    <circle r="10" fill="#26312f" />
    <circle r="6.4" fill="#dfe6e4" />
    <path d="M0 0 V-5.6 M0 0 L5.3 -1.7 M0 0 L3.3 4.5 M0 0 L-3.3 4.5 M0 0 L-5.3 -1.7" stroke="#7d8c89" strokeWidth="1.7" />
    <circle r="1.7" fill="#4d5a57" />
  </g>
);

// Lengkungan dan garis lantainya sama dengan KeunggulanArt di Beranda.
const GAMBAR = {
  alamat: (
    <>
      <ellipse cx="120" cy="136" rx="22" ry="5" fill={C.mint} />
      <path d="M120 135 C104 112 90 98 90 80 a30 30 0 0 1 60 0 C150 98 136 112 120 135 Z" fill="#ea4335" />
      <circle cx="120" cy="80" r="11.5" fill="#fff" />
    </>
  ),
  telepon: (
    <path transform="translate(76 50) scale(3.67)" fill={C.leaf} d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
  ),
  whatsapp: (
    <path transform="translate(78 52) scale(3.5)" fill="#25d366" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  ),
  email: (
    <g transform="translate(24 19)">
      <path d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6" fill="#4285f4" />
      <path d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15" fill="#34a853" />
      <path d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2" fill="#fbbc04" />
      <path d="M72 74V48l24 18 24-18v26L96 92" fill="#ea4335" />
      <path d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2" fill="#c5221f" />
    </g>
  ),
  toll: (
    <>
      <path d="M20 146 H220 V154 H20 Z" fill="#56645f" /><path d="M66 150 H74 M82 150 H90 M98 150 H104 M138 150 H146 M154 150 H162 M170 150 H176" stroke={C.paper} strokeWidth="1.5" />
      <path d="M42 58 H48 V104 H42 Z" fill="#9fb0ab" /><path d="M117 58 H123 V104 H117 Z" fill="#9fb0ab" /><path d="M192 58 H198 V104 H192 Z" fill="#9fb0ab" />
      <path d="M12 42 C70 30 170 30 228 42 V54 H12 Z" fill="#e9f0ed" /><path d="M12 42 C70 30 170 30 228 42 V46 C170 34 70 34 12 46 Z" fill={C.leaf} /><path d="M12 54 H228 V60 H12 Z" fill="#b8c7c2" />
      <rect x="70" y="58" width="22" height="13" rx="2" fill="#26312f" /><path d="M81 61 V68 M77.5 65 L81 68.5 L84.5 65" fill="none" stroke="#4fe08a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="145" y="58" width="22" height="13" rx="2" fill="#26312f" /><path d="M156 61 V68 M152.5 65 L156 68.5 L159.5 65" fill="none" stroke="#4fe08a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M29 142 H61 L63 154 H27 Z" fill="#d5ddda" /><path d="M29 142 H61 L61.6 146 H28.4 Z" fill={C.gold} /><path d="M35 142 h5 l-2 4 h-5 Z M45 142 h5 l-2 4 h-5 Z M55 142 h5 l-2 4 h-5 Z" fill="#26312f" />
      <rect x="34" y="100" width="22" height="42" fill={C.paper} /><path d="M34 126 H56 V142 H34 Z" fill={C.leaf} /><rect x="36.5" y="106" width="17" height="17" rx="1" fill="#a9d3de" /><path d="M39 119 L47 107 H51 L43 119 Z" fill="#d6edf2" /><rect x="31.5" y="97" width="27" height="5" rx="1.5" fill={C.forest} />
      <path d="M104 142 H136 L138 154 H102 Z" fill="#d5ddda" /><path d="M104 142 H136 L136.6 146 H103.4 Z" fill={C.gold} /><path d="M110 142 h5 l-2 4 h-5 Z M120 142 h5 l-2 4 h-5 Z M130 142 h5 l-2 4 h-5 Z" fill="#26312f" />
      <rect x="109" y="100" width="22" height="42" fill={C.paper} /><path d="M109 126 H131 V142 H109 Z" fill={C.leaf} /><rect x="111.5" y="106" width="17" height="17" rx="1" fill="#a9d3de" /><path d="M114 119 L122 107 H126 L118 119 Z" fill="#d6edf2" /><rect x="106.5" y="97" width="27" height="5" rx="1.5" fill={C.forest} />
      <path d="M179 142 H211 L213 154 H177 Z" fill="#d5ddda" /><path d="M179 142 H211 L211.6 146 H178.4 Z" fill={C.gold} /><path d="M185 142 h5 l-2 4 h-5 Z M195 142 h5 l-2 4 h-5 Z M205 142 h5 l-2 4 h-5 Z" fill="#26312f" />
      <rect x="184" y="100" width="22" height="42" fill={C.paper} /><path d="M184 126 H206 V142 H184 Z" fill={C.leaf} /><rect x="186.5" y="106" width="17" height="17" rx="1" fill="#a9d3de" /><path d="M189 119 L197 107 H201 L193 119 Z" fill="#d6edf2" /><rect x="181.5" y="97" width="27" height="5" rx="1.5" fill={C.forest} />
      <path d="M66 128 C66 124 68 122 70 121 L73.5 110.5 C74.5 107.5 76 106.5 79 106.5 H88 C91 106.5 92.5 107.5 93.5 110.5 L97 121 C99 122 101 124 101 128 V143 H66 Z" fill={C.clay} /><path d="M73 120.5 L76 111.5 C76.5 110 77.5 109.5 79 109.5 H88 C89.5 109.5 90.5 110 91 111.5 L94 120.5 Z" fill="#33474a" /><path d="M77.5 119 L81 110.5 H85 L81.5 119 Z" fill="#6f8b8f" />
      <path d="M69 126.5 H76 L74.5 131 H69 Z M98 126.5 H91 L92.5 131 H98 Z" fill="#fff6d6" /><path d="M78 127.5 H89 L88 132 H79 Z" fill="#26312f" /><rect x="77" y="135" width="13" height="4.2" rx=".8" fill={C.paper} /><path d="M66 141 H101 V145 H66 Z" fill="#7d3021" /><path d="M67.5 145 H74 V151 H67.5 Z M93 145 H99.5 V151 H93 Z" fill="#26312f" /><path d="M69.5 119.5 H65 V116.5 H69 Z M97.5 119.5 H102 V116.5 H98 Z" fill="#a23f2b" />
      <rect x="135" y="121" width="6" height="26" rx="1.5" fill={C.gold} /><path d="M137 123 H181 V128 H137 Z" fill={C.paper} /><path d="M143 123 h7 v5 h-7 Z M157 123 h7 v5 h-7 Z M171 123 h7 v5 h-7 Z" fill={C.clay} /><circle cx="138" cy="125.5" r="3.5" fill="#26312f" />
    </>
  ),
  train: (
    <>
      <g transform="translate(12 15) scale(.9)"><path d="M12 149 H228" stroke="#6b5a48" strokeWidth="5" strokeDasharray="7 6" /><path d="M10 146.5 H230" stroke="#7d8c89" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M64 80 H82 V75 H64 Z M96 80 H132 V74 H96 Z M146 80 H172 V76 H146 Z" fill="#7d8c89" /><path d="M100 74 V80 M106 74 V80 M112 74 V80 M118 74 V80 M124 74 V80" stroke="#56645f" strokeWidth="1.2" />
      <path d="M20 131 L16 112 L27 86 C29 81 32 79 37 79 H203 C208 79 211 81 213 86 L224 112 L220 131 Z" fill="#e3ebe8" />
      <path d="M17 116 H223 L220 131 H20 Z" fill="#27549b" /><path d="M16 112 H224 L223 117 H17 Z" fill="#ee7d24" />
      <path d="M20 110 L28.5 89.5 C29.5 87 31 86 33 86 H37 V110 Z M220 110 L211.5 89.5 C210.5 87 209 86 207 86 H203 V110 Z" fill="#27393c" /><path d="M25 106 L32 89 H34 V106 Z" fill="#5d7b80" />
      <path d="M42 87 H54 V102 H42 Z M186 87 H198 V102 H186 Z" fill="#33474a" /><path d="M44 100 L50 88 H53 L47 100 Z M188 100 L194 88 H197 L191 100 Z" fill="#6f8b8f" />
      <path d="M58 85 H69 V129 H58 Z M171 85 H182 V129 H171 Z" fill="#eef4f2" stroke="#a9b8b3" strokeWidth="1.2" /><path d="M60.5 88 H66.5 V99 H60.5 Z M173.5 88 H179.5 V99 H173.5 Z" fill="#33474a" /><path d="M56 104 V128 M71 104 V128 M169 104 V128 M184 104 V128" stroke="#b9c8c3" strokeWidth="1.3" />
      <path d="M78 87 H104 V107 H78 Z M136 87 H162 V107 H136 Z" fill="#c6d1ce" /><path d="M80 90 H102 M80 93.5 H102 M80 97 H102 M80 100.5 H102 M80 104 H102 M138 90 H160 M138 93.5 H160 M138 97 H160 M138 100.5 H160 M138 104 H160" stroke="#84938f" strokeWidth="1.5" />
      <path d="M112 84 V130 M128 84 V130" stroke="#bccac5" strokeWidth="1.2" /><circle cx="21" cy="122" r="2.5" fill="#fff6d6" /><circle cx="219" cy="122" r="2.5" fill="#fff6d6" />
      <path d="M22 131 H218 V135 H22 Z" fill="#33403d" /><path d="M12 131 H22 V136 H12 Z M218 131 H228 V136 H218 Z" fill="#26312f" />
      <path d="M98 135 H142 L139 144 H101 Z" fill="#4a5956" />
      <circle cx="40" cy="139.5" r="6.5" fill="#8b9a96" /><circle cx="40" cy="139.5" r="3" fill="#56645f" /><circle cx="63" cy="139.5" r="6.5" fill="#8b9a96" /><circle cx="63" cy="139.5" r="3" fill="#56645f" /><circle cx="86" cy="139.5" r="6.5" fill="#8b9a96" /><circle cx="86" cy="139.5" r="3" fill="#56645f" /><path d="M31 134 H95 V139 H88 L84 136.5 H65 L63 139.5 L61 136.5 H42 L38 139 H31 Z" fill="#26312f" /><circle cx="154" cy="139.5" r="6.5" fill="#8b9a96" /><circle cx="154" cy="139.5" r="3" fill="#56645f" /><circle cx="177" cy="139.5" r="6.5" fill="#8b9a96" /><circle cx="177" cy="139.5" r="3" fill="#56645f" /><circle cx="200" cy="139.5" r="6.5" fill="#8b9a96" /><circle cx="200" cy="139.5" r="3" fill="#56645f" /><path d="M145 134 H209 V139 H202 L198 136.5 H179 L177 139.5 L175 136.5 H156 L152 139 H145 Z" fill="#26312f" /></g>
    </>
  ),
  bus: (
    <>
      <g transform="translate(8.5 10.8) scale(.93)"><path d="M112 84 L115 77 H163 L166 84 Z" fill="#c6d1ce" /><path d="M120 80.5 H158" stroke="#93a19d" strokeWidth="1.5" />
      <path d="M15 147 C13 147 12 146 12 144 L13 122 C14 106 19 93 25 87 C28 84 31 83 36 83 H219 C224 83 227 86 227 91 L228 143 C228 146 227 147 225 147 Z" fill="#dfe9e5" /><path d="M27 86 C30 83.5 32 83 36 83 H219 C222 83 224.5 84 226 86.5 H31 Z" fill="#c3d1cc" />
      <path d="M13 122 C14 106 19 93 25 87 C26.5 85.5 28 84.5 30 84 L36 88.5 H223 V110 H44 V113 H14.5 Z" fill="#26393b" />
      <path d="M17 111 C18.5 103 22 95 27 89.5 L31 91 C28 96 25 103 24 111 Z" fill="#5d7b80" />
      <path d="M75 88 V110 M104 88 V110 M133 88 V110 M162 88 V110 M191 88 V110" stroke="#4d6467" strokeWidth="1.2" /><path d="M84 109 L95 89 H100 L89 109 Z M171 109 L182 89 H187 L176 109 Z" fill="#48615f" />
      <path d="M228 118 C190 114 160 124 130 147 H228 Z" fill={C.leaf} /><path d="M228 126 C200 122 176 130 158 147 H228 Z" fill={C.forest} /><path d="M228 115.5 C188 111 156 121 124 147 H129 C160 123 190 114 228 118.5 Z" fill={C.gold} />
      <path d="M27 92 C28 91 29 90.5 30.5 90.5 H41 V145 H26 Z" fill="#2f4649" /><path d="M29 95 H38.5 V141 H28.5 Z" fill="#587478" /><path d="M33.7 92 V144" stroke="#26393b" strokeWidth="1.2" /><path d="M36.5 112 V124" stroke={C.gold} strokeWidth="1.3" strokeLinecap="round" />
      <path d="M72 119 H96 V139 H72 Z M100 119 H124 V139 H100 Z" fill="none" stroke="#b0c0ba" strokeWidth="1.2" /><path d="M81 136 H87 M109 136 H115" stroke="#93a19d" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M13 128 L20 126 V133 L13 134 Z" fill="#fff1b8" stroke="#cbd4d1" strokeWidth=".8" /><path d="M225 120 H228 L228 134 H225 Z" fill={C.clay} /><path d="M12.5 139 H24 V147 H15 C13 147 12 146 12.5 139 Z" fill="#33474a" />
      <path d="M27 87 C16 83 9 87 8 95" fill="none" stroke="#26312f" strokeWidth="2.2" strokeLinecap="round" /><rect x="5" y="94" width="6" height="13" rx="2" fill="#26312f" />
      <path d="M43 147 a13 13 0 0 1 26 0 Z M161 147 a13 13 0 0 1 26 0 Z" fill="#1b2523" /><Velg x={56} y={143.5} r={10.5} /><Velg x={174} y={143.5} r={10.5} /></g>
    </>
  ),
  car: (
    <>
      <path d="M34 142 C31 142 30 140 30 137 V122 C30 116 32 112 35 108 L45 90 C47 86 51 84 56 84 H122 C130 84 135 86 140 90 L161 108 L191 113 C202 115 208 120 209 129 V137 C209 140 207 142 204 142 Z" fill="#c2cfcc" />
      <path d="M30 128 H209 V137 C209 140 207 142 204 142 H34 C31 142 30 140 30 137 Z" fill="#a3b3af" />
      <path d="M58 82 H124" stroke="#56645f" strokeWidth="2" strokeLinecap="round" />
      <path d="M39 108 L48 92 C49 90 51 89 54 89 H122 C128 89 132 90 136 93 L153 109 Z" fill="#26393b" />
      <path d="M64 89 L61 109 M100 89 V109 M131 90.5 L139 109" stroke="#c2cfcc" strokeWidth="2.6" /><path d="M71 108 L80 90 H87 L78 108 Z M108 108 L116 90 H122 L114 108 Z" fill="#5d7b80" />
      <path d="M61 109 C60 118 66 122 76 126 L82 137 H100 V109 M100 137 H141 L143 124 C143 118 141 113 139 109" fill="none" stroke="#7f918d" strokeWidth="1.2" /><path d="M88 114.5 H96 M125 114.5 H134" stroke="#5f726d" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M140 110 C139 105 143 102 148 103 L151 109 C149 111 143 111.5 140 110 Z" fill="#c9d3d1" stroke="#93a3a0" strokeWidth=".8" />
      <path d="M187 114 C197 115 203 118 206 123 L194 122 C190 120 188 117 187 114 Z" fill="#fff6d6" stroke="#93a3a0" strokeWidth=".8" /><path d="M200 128 H209 V134 H203 Z" fill="#33474a" /><path d="M34 108 L40 110 L38 123 H30 C30 116 32 112 34 108 Z" fill={C.clay} />
      <path d="M88 141 H154 V145 H88 Z" fill="#4a5956" />
      <path d="M47 142 a18 18 0 0 1 36 0 Z M157 142 a18 18 0 0 1 36 0 Z" fill="#1b2523" /><Velg x={65} y={140} r={14} /><Velg x={175} y={140} r={14} />
    </>
  ),
  ojek: (
    <>
      <Velg x={76} y={140} r={14} /><Velg x={164} y={140} r={14} />
      <path d="M76 140 L104 132" stroke="#4d5a57" strokeWidth="8" strokeLinecap="round" /><path d="M62 146 L92 141" stroke="#8b9a96" strokeWidth="5" strokeLinecap="round" />
      <path d="M164 140 L152 106" stroke="#7d8c89" strokeWidth="4" strokeLinecap="round" />
      <path d="M149 128 C154 120 170 119 179 130 L175 132 C168 126 158 126 153 132 Z" fill="#26312f" />
      <path d="M56 108 C62 104 70 103 78 104 L116 107 C118 114 118 120 121 127 H146 C146 118 143 108 143 98 C143 92 146 88 150 87 L158 92 C160 100 161 110 157 120 C155 128 151 135 145 136 H112 C104 136 101 130 96 126 C86 118 68 120 56 108 Z" fill={C.clay} />
      <path d="M143 98 C143 92 146 88 150 87 L152 88 C147 94 149 108 150 118 C150 126 148 132 145 136 H138 C144 132 146 128 146 124 C146 116 143 108 143 98 Z" fill="#26312f" /><path d="M121 127 H146 L144 131 H122 Z" fill="#26312f" /><path d="M62 111 C74 114 88 114 100 122" fill="none" stroke="#e58a70" strokeWidth="2" strokeLinecap="round" />
      <path d="M53 106 L62 105 L60 111 Z" fill="#ffd9b0" /><path d="M52 104 C56 99 64 98 72 99" fill="none" stroke="#4d5a57" strokeWidth="3" strokeLinecap="round" />
      <path d="M66 101 C78 97 90 102 100 101 C108 100 114 101 119 104 C119 107 117 109 114 109 L72 106 C68 106 65 104 66 101 Z" fill="#26312f" />
      <path d="M148 88 C152 82 158 83 162 88 L166 97 C164 101 160 102 156 100 Z" fill="#a23f2b" /><path d="M160 90 L166 97 C165 99 163 100.5 161 100.5 C159 97 159 93 160 90 Z" fill="#fff6d6" />
      <path d="M152 86 L143 79" stroke="#26312f" strokeWidth="3.5" strokeLinecap="round" /><path d="M149 83 L150 70" stroke="#26312f" strokeWidth="1.5" /><ellipse cx="150.5" cy="67" rx="5" ry="3.5" fill="#33474a" />
      <path d="M100 99 C112 96 126 98 134 103 L130 116" fill="none" stroke="#2e4a5e" strokeWidth="12" strokeLinejoin="round" strokeLinecap="round" /><path d="M124 118 H135 C137 121 143 122 143.5 128 H124 Z" fill="#1b2523" /><path d="M124 126 H143.3 V128.3 H124 Z" fill="#dfe6e4" />
      <path d="M88 102 C85 84 88 66 98 58 C106 54 115 57 117 65 C118 78 114 90 112 104 C104 107 94 106 88 102 Z" fill={C.leaf} /><path d="M88 87 C96 90 106 90 114.5 88 L113.5 93 C105 95 96 95 87.5 92 Z" fill="#dff2e6" /><path d="M99 57 C104 54 112 55 116 60 L113 64 C108 60 103 60 99 62 Z" fill={C.forest} />
      <path d="M105 68 L119 85 L141 80" fill="none" stroke="#0b7556" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round" /><circle cx="143" cy="79.5" r="4.5" fill="#26312f" />
      <path d="M107 50 H119 V57 C116 61 110 61 107 58 Z" fill={C.skin} />
      <path d="M95 44 C95 31 104 25 113 26 C122 27 128 33 128 42 L126 52 C125 56 121 57 117 57 H104 C98 56 95 51 95 44 Z" fill={C.leaf} /><path d="M113 38 H127 C127.5 42 129.5 44.5 129 46 C128.6 47 127.5 47 127 47.5 C127 51 125 53 121 53 H116 C112 50 111 43 113 38 Z" fill={C.skin} /><path d="M121.5 41 H125" stroke="#26312f" strokeWidth="1.3" strokeLinecap="round" /><circle cx="123.3" cy="43.3" r="1.2" fill="#26312f" /><path d="M121.5 49.5 C123 50.3 124.5 50 125.5 49" fill="none" stroke="#8f4a35" strokeWidth="1.2" strokeLinecap="round" /><path d="M112 53 C115 56 119 56.5 122 55" fill="none" stroke={C.forest} strokeWidth="2.2" strokeLinecap="round" /><path d="M109 38 C115 34 124 33 131 36.5 L129.5 39.5 C123 37.5 116 38 110.5 41 Z" fill="#26393b" /><circle cx="110" cy="39.5" r="2.2" fill="#dff2e6" /><path d="M97 37 C100 31 106 29 112 29.5" fill="none" stroke="#dff2e6" strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  gps: (
    <>
      <path d="M94 154 C94 147 102 144 120 144 C138 144 146 147 146 154 Z" fill="#26312f" /><path d="M120 146 V122" stroke="#4d5a57" strokeWidth="8" /><circle cx="120" cy="136" r="6" fill="#33403d" /><path d="M116 136 H124" stroke="#7d8c89" strokeWidth="1.5" />
      <rect x="82" y="16" width="76" height="116" rx="11" fill="#26312f" /><rect x="83.5" y="17.5" width="73" height="113" rx="9.5" fill="none" stroke="#5d6b68" />
      <clipPath id="k-peta"><rect x="86" y="20" width="68" height="108" rx="7.5" /></clipPath><g clipPath="url(#k-peta)"><path d="M86 20 H154 V128 H86 Z" fill="#eef0e6" /><path d="M86 20 H108 L104 50 L86 54 Z M130 74 L154 68 V104 L134 100 Z" fill="#bfe3c4" /><path d="M154 24 C140 34 144 46 154 50 Z" fill="#b5dcea" />
      <path d="M80 62 L160 44 M80 92 L160 112 M116 14 L104 130 M140 14 L128 130" stroke="#d6d9cc" strokeWidth="6.5" /><path d="M80 62 L160 44 M80 92 L160 112 M116 14 L104 130 M140 14 L128 130" stroke="#fff" strokeWidth="4.8" />
      <path d="M107 98 L111.5 55 L135.5 49.5 L136.5 40" fill="none" stroke="#2473d6" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M86 108 H154 V128 H86 Z" fill="#fff" /></g><path d="M93 114.5 H113" stroke={C.leaf} strokeWidth="3" strokeLinecap="round" /><path d="M93 121 H122" stroke="#b9c4c0" strokeWidth="2" strokeLinecap="round" /><rect x="132" y="112.5" width="16" height="10" rx="5" fill={C.leaf} /><path d="M138 115 L143 117.5 L138 120 Z" fill="#fff" />
      <path d="M89 24 H124 a3 3 0 0 1 3 3 V34 a3 3 0 0 1 -3 3 H92 a3 3 0 0 1 -3 -3 Z" fill={C.forest} /><path d="M95 34 V30 a2 2 0 0 1 2 -2 H101 M99 25.8 L101.5 28 L99 30.2" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /><path d="M107 30.5 H121" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="107" cy="98" r="7" fill="#fff" /><path d="M107.7 92.5 L111 101.5 L106.8 99.6 L102.4 100.7 Z" fill="#2473d6" />
      <path d="M136.5 47 C130 39 128 36 128 32 a8.5 8.5 0 0 1 17 0 C145 36 143 39 136.5 47 Z" fill={C.clay} /><circle cx="136.5" cy="32" r="3.3" fill="#fff" />
      <path d="M76 66 H84 V94 H76 a3 3 0 0 1 -3 -3 V69 a3 3 0 0 1 3 -3 Z M164 66 H156 V94 H164 a3 3 0 0 0 3 -3 V69 a3 3 0 0 0 -3 -3 Z" fill="#4d5a57" /><path d="M106 129 H134 V136 H106 Z" fill="#4d5a57" />
    </>
  )
};

export type JenisGambarKontak = keyof typeof GAMBAR;

// Empat kartu ini berupa ikon, jadi tidak berdiri di atas garis lantai.
const IKON: JenisGambarKontak[] = ['alamat', 'telepon', 'whatsapp', 'email'];

export const GambarKontak = ({ jenis }: { jenis: JenisGambarKontak }) => (
  <svg viewBox="0 0 240 164" className="mx-auto block w-full max-w-72" aria-hidden="true">
    <path d="M40 154 V86 C40 54 86 46 120 8 C154 46 200 54 200 86 V154 Z" fill="#dcefe5" />
    {GAMBAR[jenis]}
    {!IKON.includes(jenis) && <path d="M24 154 H216" stroke={C.mint} strokeWidth="4" strokeLinecap="round" />}
  </svg>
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

const SOSIAL = {
  Instagram: (
    <g fill="none" stroke="#e4405f" strokeWidth="2.2">
      <rect x="2.1" y="2.1" width="19.8" height="19.8" rx="5.8" />
      <circle cx="12" cy="12" r="4.7" />
      <circle cx="17.9" cy="6.1" r="1.4" fill="#e4405f" stroke="none" />
    </g>
  ),
  YouTube: (
    <>
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8Z" fill="#f00" />
      <path d="M9.6 15.6V8.4l6.2 3.6Z" fill="#fff" />
    </>
  ),
  TikTok: (
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" fill="#111" />
  )
};

export const IkonSosial = ({ nama }: { nama: keyof typeof SOSIAL }) => (
  <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">{SOSIAL[nama]}</svg>
);
