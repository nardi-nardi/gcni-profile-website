// Gambar benda sehari-hari di pondok, satu gaya dengan PendaftaranArt.
import { Duduk } from './PemandanganArt';
import { C, Santri } from './PendaftaranArt';

const BIRU = '#3b6ea5';
const LANGIT = '#8fb7d3';
const KAYU = '#8a6a44';
const KAYU_TUA = '#5b4a35';
const BATA = '#8f3826';

const Lantai = ({ fill = C.mint }: { fill?: string }) => <path d="M0 108 H200 V130 H0 Z" fill={fill} />;

const Sandal = ({ x, y, warna }: { x: number; y: number; warna: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 0 C-2 -9 1 -17 6 -17 C11 -17 13 -9 11 0 C10 5 1 5 0 0 Z M15 0 C13 -9 16 -17 21 -17 C26 -17 28 -9 26 0 C25 5 16 5 15 0 Z" fill={warna} />
    <path d="M1 -6 L6 -13 L10 -6 M16 -6 L21 -13 L25 -6" fill="none" stroke={C.paper} strokeWidth="2" />
  </g>
);

const GAMBAR = {
  quran: (
    <g>
      <Lantai />
      <path d="M56 114 L142 66 M144 114 L58 66" stroke={KAYU_TUA} strokeWidth="11" strokeLinecap="round" />
      <path d="M56 114 L142 66 M144 114 L58 66" stroke={KAYU} strokeWidth="6" strokeLinecap="round" />
      <path d="M100 76 L30 52 V34 L100 58 L170 34 V52 Z" fill={C.forest} />
      <path d="M100 70 C82 50 58 40 34 38 V22 C58 22 84 32 100 50 C116 32 142 22 166 22 V38 C142 40 118 50 100 70 Z" fill={C.paper} />
      <path d="M100 50 C84 32 58 22 34 22 V36 C58 38 84 48 100 66 C116 48 142 38 166 36 V22 C142 22 116 32 100 50 Z" fill={C.paper} stroke={C.gold} strokeWidth="2.4" />
      <path d="M44 29 C60 31 76 38 88 48 M156 29 C140 31 124 38 112 48" fill="none" stroke={C.leaf} strokeWidth="2.4" strokeDasharray="7 3" />
      <path d="M100 50 V68" stroke={C.line} strokeWidth="2" />
    </g>
  ),
  kurikulum: (
    <g>
      <path d="M20 106 H180 V114 H20 Z" fill={KAYU} />
      <path d="M44 24 H76 V106 H44 Z" fill={C.clay} /><path d="M44 58 H76 V92 H44 Z" fill={C.paper} />
      <path d="M80 34 H110 V106 H80 Z" fill={BIRU} /><path d="M80 44 H110 V50 H80 Z M80 92 H110 V96 H80 Z" fill={C.gold} />
      <path d="M114 20 H148 V106 H114 Z" fill={C.forest} /><path d="M118 26 H144 V100 H118 Z" fill="none" stroke={C.gold} strokeWidth="2" />
      <path d="M131 48 L139 60 L131 72 L123 60 Z" fill={C.gold} />
      <circle cx="95" cy="70" r="10" fill="none" stroke={C.paper} strokeWidth="2" /><path d="M85 70 H105 M95 60 C89 66 89 74 95 80 C101 74 101 66 95 60" fill="none" stroke={C.paper} strokeWidth="1.6" />
      <path d="M152 40 L170 104 L160 107 L142 43 Z" fill={C.gold} transform="translate(8 -1)" />
    </g>
  ),
  adab: (
    <g>
      <path d="M0 0 H200 V52 H0 Z" fill={C.paper} />
      <path d="M22 52 V26 C22 14 34 12 40 4 C46 12 58 14 58 26 V52 Z M82 52 V26 C82 14 94 12 100 4 C106 12 118 14 118 26 V52 Z M142 52 V26 C142 14 154 12 160 4 C166 12 178 14 178 26 V52 Z" fill={C.forest} />
      <path d="M0 52 H200 V64 H0 Z" fill={C.gold} /><path d="M0 64 H200 V84 H0 Z" fill={C.sand} />
      <path d="M0 84 H200 V130 H0 Z" fill="#cbb98e" />
      <Sandal x={16} y={112} warna={C.clay} /><Sandal x={52} y={112} warna={C.leaf} /><Sandal x={88} y={112} warna={C.ink} /><Sandal x={124} y={112} warna={BIRU} /><Sandal x={160} y={112} warna={KAYU_TUA} />
    </g>
  ),
  usaha: (
    <g>
      <Lantai />
      <path d="M40 40 H160 V112 H40 Z" fill={C.paper} />
      <path d="M48 46 H152 V78 H48 Z" fill={C.forest} />
      <path d="M54 58 H82 M118 58 H146" stroke={KAYU} strokeWidth="4" />
      <path d="M56 46 h7 v10 h-7 Z M66 48 h7 v8 h-7 Z M121 46 h7 v10 h-7 Z M131 48 h10 v8 h-10 Z" fill={C.gold} />
      <Santri x={100} y={102} s={1.16} atasan={C.mint} />
      <path d="M36 78 H164 V112 H36 Z" fill={KAYU} /><path d="M32 74 H168 V82 H32 Z" fill={KAYU_TUA} />
      <path d="M50 64 h20 v10 h-20 Z" fill={C.clay} /><path d="M132 62 C132 57 156 57 156 62 L152 74 H136 Z" fill={C.sand} />
      <path d="M24 42 L40 16 H160 L176 42 Z" fill={C.clay} />
      <path d="M54 42 L63 16 H82 L78 42 Z M122 42 L118 16 H137 L146 42 Z M92 42 V16 H108 V42 Z" fill={C.paper} />
      <rect x="66" y="88" width="68" height="17" rx="2" fill={C.paper} /><text x="100" y="100.5" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.forest}>KANTIN</text>
    </g>
  ),
  salim: (
    <g>
      <Lantai />
      <path d="M122 112 L119 66 H153 L150 112 Z" fill={C.forest} />
      <path d="M118 76 C115 44 120 32 136 32 C152 32 157 44 154 76 Z" fill={C.paper} /><path d="M136 34 V74" stroke={C.line} strokeWidth="2" />
      <circle cx="136" cy="22" r="10" fill={C.skin} /><path d="M126 20 L127 7 H145 L146 20 Z" fill="#fff" stroke={C.line} strokeWidth="1.6" /><path d="M128 26 C129 38 143 38 144 26 C140 30 132 30 128 26 Z" fill={C.ink} />
      <path d="M62 112 L64 78 H88 L86 112 Z" fill={C.clay} /><path d="M63 92 H87 M63 102 H87 M72 78 V112 M79 78 V112" stroke={C.ink} strokeOpacity=".25" strokeWidth="1.6" />
      <path d="M62 82 C58 58 70 46 90 50 L98 66 L88 82 Z" fill={C.mint} />
      <circle cx="98" cy="50" r="9.6" fill={C.skin} /><path d="M87 46 L94 32 L110 41 L107 51 Z" fill={C.ink} />
      <path d="M122 46 L108 62" stroke={C.paper} strokeWidth="10" strokeLinecap="round" /><path d="M84 66 L104 66" stroke={C.mint} strokeWidth="9" strokeLinecap="round" /><circle cx="107" cy="63" r="5" fill={C.skin} />
    </g>
  ),
  inovatif: (
    <g>
      <Lantai />
      <path d="M44 24 H136 V88 H44 Z" fill={C.ink} /><path d="M50 30 H130 V82 H50 Z" fill={C.paper} />
      <path d="M58 72 V60 h10 v12 Z M74 72 V50 h10 v22 Z M90 72 V42 h10 v30 Z" fill={C.leaf} /><path d="M106 72 V36 h10 v36 Z" fill={C.gold} />
      <path d="M34 88 H146 L154 100 H26 Z" fill="#b4c4bd" /><path d="M78 88 H102 V92 H78 Z" fill={C.ink} opacity=".4" />
      <path d="M160 100 L163 78 H179 L182 100 Z" fill={C.clay} /><path d="M171 78 C170 66 160 60 156 52 C168 52 172 60 171 68 C172 56 178 48 188 46 C188 58 180 66 171 78 Z" fill={C.leaf} />
    </g>
  ),
  mitra: (
    <g>
      <Lantai />
      <path d="M52 112 V74 H76 V112 Z M124 112 V74 H148 V112 Z" fill={C.ink} />
      <path d="M46 78 C44 48 50 38 64 38 C78 38 84 48 82 78 Z" fill={C.leaf} /><path d="M118 78 C116 48 122 38 136 38 C150 38 156 48 154 78 Z" fill={C.gold} />
      <circle cx="64" cy="27" r="10" fill={C.skin} /><path d="M54 25 L55 12 H73 L74 25 Z" fill={C.ink} />
      <circle cx="136" cy="27" r="10" fill={C.skin} /><path d="M126 26 C125 12 147 12 146 26 C140 20 132 20 126 26 Z" fill={C.ink} />
      <path d="M76 50 L98 64" stroke={C.leaf} strokeWidth="10" strokeLinecap="round" /><path d="M124 50 L102 64" stroke={C.gold} strokeWidth="10" strokeLinecap="round" />
      <path d="M93 60 L107 68 M107 60 L94 69" stroke={C.skin} strokeWidth="7" strokeLinecap="round" />
      <path d="M150 62 H168 V84 H150 Z" fill={C.paper} stroke={C.line} /><path d="M154 68 h10 M154 73 h10 M154 78 h6" stroke={C.line} strokeWidth="2" />
    </g>
  ),
  nasional: (
    <g>
      <Lantai />
      <path d="M150 18 V108" stroke={KAYU_TUA} strokeWidth="4" /><path d="M152 20 H188 V32 H152 Z" fill={C.clay} /><path d="M152 32 H188 V44 H152 Z" fill={C.paper} />
      <path d="M28 88 H124 V108 H28 Z" fill={C.leaf} /><path d="M34 92 H124 V104 H34 Z" fill={C.paper} />
      <path d="M38 24 H112 V88 H38 Z" fill={C.clay} /><path d="M38 24 H46 V88 H38 Z" fill={BATA} />
      <path d="M56 36 H102 V54 H56 Z" fill={C.paper} /><text x="79" y="48.5" textAnchor="middle" fontSize="10" fontWeight="700" fill={C.ink}>KELAS 7</text>
      <path d="M58 64 h42 M58 72 h30" stroke={C.paper} strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  cambridge: (
    <g>
      <Lantai />
      <circle cx="98" cy="56" r="37" fill={LANGIT} />
      <path d="M72 32 C84 20 100 28 96 40 C92 50 80 46 78 58 C76 70 64 64 62 54 C62 46 66 38 72 32 Z M106 46 C116 38 130 44 133 54 C130 72 120 84 110 82 C102 76 112 66 104 60 C98 56 100 50 106 46 Z" fill={C.leaf} />
      <path d="M124 20 C148 40 146 82 112 98 C92 106 72 100 62 90" fill="none" stroke={C.gold} strokeWidth="5" strokeLinecap="round" />
      <path d="M98 100 V108" stroke={C.gold} strokeWidth="6" /><path d="M70 108 H126 V115 H70 Z" fill={KAYU} />
      <path d="M144 96 H188 V108 H144 Z" fill={BIRU} /><path d="M150 84 H184 V96 H150 Z" fill={C.clay} />
    </g>
  ),
  kitab: (
    <g>
      <Lantai fill={KAYU} />
      <path d="M100 38 C78 22 50 22 24 30 V108 C50 100 78 100 100 114 C122 100 150 100 176 108 V30 C150 22 122 22 100 38 Z" fill={C.forest} />
      <path d="M100 36 C80 21 54 21 31 27 V101 C54 95 80 95 100 109 C120 95 146 95 169 101 V27 C146 21 120 21 100 36 Z" fill="#f6dfa0" />
      <path d="M40 36 C58 32 76 34 91 43 V90 C76 82 58 80 40 84 Z M160 36 C142 32 124 34 109 43 V90 C124 82 142 80 160 84 Z" fill="none" stroke={C.clay} strokeWidth="1.6" />
      <path d="M48 46 C60 44 74 46 84 51 M48 55 C60 53 74 55 84 60 M48 64 C60 62 74 64 84 69 M48 73 C58 71 68 72 76 75 M152 46 C140 44 126 46 116 51 M152 55 C140 53 126 55 116 60 M152 64 C140 62 126 64 116 69 M152 73 C142 71 132 72 124 75" fill="none" stroke={C.ink} strokeWidth="2.4" strokeDasharray="9 3 4 3" />
      <path d="M100 36 V109" stroke="#d9b965" strokeWidth="2" />
    </g>
  ),
  selidik: (
    <g>
      <path d="M30 104 C30 60 60 26 118 24 C122 74 92 108 44 104 Z" fill={C.leaf} /><path d="M26 112 C48 84 74 60 108 34 M58 82 L54 58 M58 82 L84 86 M78 62 L76 42 M78 62 L102 64" fill="none" stroke={C.forest} strokeWidth="3" strokeLinecap="round" />
      <circle cx="122" cy="62" r="30" fill="#cfe6ee" fillOpacity=".55" stroke={C.ink} strokeWidth="6" /><path d="M106 52 C110 44 118 42 124 43" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <path d="M143 84 L170 112" stroke={KAYU_TUA} strokeWidth="11" strokeLinecap="round" />
    </g>
  ),
  proyek: (
    <g>
      <Lantai fill={KAYU} />
      <path d="M22 96 H150 V108 H22 Z" fill={C.leaf} />
      <path d="M50 58 H120 V96 H50 Z" fill={C.paper} /><path d="M40 60 L62 32 H108 L130 60 Z" fill={C.clay} />
      <path d="M78 74 H92 V96 H78 Z" fill={KAYU} /><path d="M58 68 H70 V80 H58 Z M100 68 H112 V80 H100 Z" fill={C.forest} />
      <path d="M136 96 V84" stroke={KAYU_TUA} strokeWidth="3" /><circle cx="136" cy="78" r="9" fill="#0b5a43" />
      <path d="M160 24 L176 28 L164 104 L156 102 Z" fill={C.gold} /><path d="M163 38 l6 1 M161 50 l6 1 M159 62 l6 1 M158 74 l5 1" stroke={C.ink} strokeWidth="1.8" />
      <path d="M168 112 L186 96" stroke={C.clay} strokeWidth="5" strokeLinecap="round" />
    </g>
  ),
  bersama: (
    <g>
      <Lantai fill={C.sand} />
      <Duduk x={52} y={98} s={1.6} sarung={BIRU} atasan={C.mint} /><Duduk x={100} y={94} s={1.6} /><Duduk x={148} y={98} s={1.6} sarung={C.leaf} atasan={C.gold} />
      <path d="M26 92 H174 L186 106 H14 Z" fill={KAYU} /><path d="M30 106 V122 M170 106 V122" stroke={KAYU_TUA} strokeWidth="6" />
      <path d="M58 95 H84 L82 102 H53 Z M116 95 H142 L147 102 H118 Z" fill={C.paper} /><path d="M92 95 H108 L109 102 H91 Z" fill={C.clay} />
    </g>
  ),
  renung: (
    <g>
      <Lantai fill={KAYU} />
      <path d="M36 32 H122 V112 H36 Z" fill={C.forest} transform="rotate(-4 79 72)" /><path d="M46 34 H124 V108 H46 Z" fill={C.paper} transform="rotate(-4 79 72)" />
      <path d="M56 48 h56 M56 59 h48 M56 70 h54 M56 81 h36" stroke={C.line} strokeWidth="3" strokeLinecap="round" transform="rotate(-4 79 72)" />
      <path d="M112 86 L148 36 L156 42 L120 92 L110 96 Z" fill={C.gold} /><path d="M112 86 L120 92 L110 96 Z" fill={C.ink} /><path d="M148 36 L153 29 L161 35 L156 42 Z" fill={C.clay} />
      <path d="M150 84 H178 V102 C178 110 150 110 150 102 Z" fill={C.paper} /><path d="M178 88 C188 86 188 100 178 99" fill="none" stroke={C.paper} strokeWidth="4" /><ellipse cx="164" cy="85" rx="12" ry="3" fill={KAYU_TUA} />
    </g>
  ),
  gedung: (
    <g>
      <Lantai />
      <path d="M46 50 H140 V110 H46 Z" fill="#c9785f" />
      <path d="M46 62 H140 M46 74 H140 M46 86 H140 M46 98 H140 M60 50 V62 M84 50 V62 M108 50 V62 M132 50 V62 M72 62 V74 M96 62 V74 M120 62 V74 M60 74 V86 M132 74 V86 M72 86 V98 M120 86 V98 M60 98 V110 M132 98 V110" stroke={C.sand} strokeWidth="2" />
      <path d="M82 76 H106 V110 H82 Z" fill={C.forest} stroke={KAYU} strokeWidth="4" />
      <path d="M34 52 L62 20 H124 L152 52 M62 20 L93 52 L124 20" fill="none" stroke={KAYU} strokeWidth="6" strokeLinejoin="round" />
      <path d="M34 52 L62 20 H90 L62 52 Z" fill={C.clay} />
      <path d="M154 58 V112 M180 58 V112 M154 72 H180 M154 86 H180 M154 100 H180" stroke={C.gold} strokeWidth="4" strokeLinecap="round" />
      <path d="M12 102 h16 v8 h-16 Z M20 93 h16 v8 h-16 Z" fill={C.clay} />
    </g>
  ),
  kelas: (
    <g>
      <Lantai fill={C.sand} />
      <path d="M34 14 H166 V74 H34 Z" fill={C.forest} stroke={KAYU} strokeWidth="6" />
      <text x="100" y="42" textAnchor="middle" fontSize="19" fontWeight="600" fill={C.paper}>بسم الله</text>
      <path d="M58 56 h56 M58 64 h38" stroke={C.mint} strokeWidth="3" strokeLinecap="round" />
      {[24, 80, 136].map((x) => (
        <g key={x}>
          <path d={`M${x} 90 h40 v7 h-40 Z M${x + 4} 97 v18 M${x + 36} 97 v18`} fill={KAYU} stroke={KAYU} strokeWidth="3" />
          <path d={`M${x + 9} 83 h20 v6 h-20 Z`} fill={C.paper} />
        </g>
      ))}
    </g>
  ),
  ngaji: (
    <g>
      <Lantai fill={C.sand} />
      <path d="M58 100 V48 C58 26 86 24 100 6 C114 24 142 26 142 48 V100 Z" fill={C.paper} /><path d="M66 100 V52 C66 34 88 32 100 18 C112 32 134 34 134 52 V100 Z" fill={C.leaf} />
      <path d="M22 108 H178 V120 H22 Z" fill={C.clay} /><path d="M28 114 H172" stroke={C.gold} strokeWidth="2" strokeDasharray="8 5" />
      <Duduk x={100} y={108} s={1.45} ustadz sarung={C.forest} rehal /><Duduk x={46} y={111} s={1.24} rehal /><Duduk x={154} y={111} s={1.24} putri sarung={BIRU} rehal />
    </g>
  ),
  sosial: (
    <g>
      <Lantai />
      <path d="M44 56 H156 V114 H44 Z" fill="#d9b27c" /><path d="M44 56 L30 40 H86 L100 56 Z M156 56 L170 40 H114 L100 56 Z" fill="#c39a62" />
      <path d="M58 56 V30 C58 24 82 24 82 30 V56 Z" fill={C.paper} /><text x="70" y="46" textAnchor="middle" fontSize="6" fontWeight="700" fill={C.leaf}>BERAS</text>
      <path d="M92 56 V34 L96 28 V20 H104 V28 L108 34 V56 Z" fill={C.gold} /><path d="M118 56 V32 H142 V56 Z" fill={C.clay} /><path d="M118 40 H142 V48 H118 Z" fill={C.paper} />
      <path d="M44 56 H156 V62 H44 Z" fill="#c39a62" />
      <rect x="70" y="74" width="60" height="24" rx="2" fill={C.paper} /><text x="100" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.forest}>SEMBAKO</text>
    </g>
  ),
  bank: (
    <g>
      <path d="M44 34 H160 V104 H44 Z" fill={C.ink} opacity=".14" transform="translate(3 4)" />
      <rect x="56" y="22" width="112" height="70" rx="8" fill={C.gold} transform="rotate(6 112 57)" />
      <rect x="32" y="36" width="116" height="74" rx="8" fill={C.leaf} /><path d="M32 54 H148 V68 H32 Z" fill={C.ink} />
      <rect x="42" y="78" width="18" height="14" rx="2" fill={C.gold} /><path d="M70 82 h20 M96 82 h20 M70 96 h34" stroke={C.paper} strokeWidth="4" strokeLinecap="round" />
    </g>
  ),
  dompet: (
    <g>
      <rect x="64" y="8" width="72" height="116" rx="9" fill={C.ink} /><rect x="69" y="15" width="62" height="102" rx="4" fill={C.paper} />
      <path d="M69 19 a4 4 0 0 1 4 -4 H127 a4 4 0 0 1 4 4 V46 H69 Z" fill={C.leaf} /><text x="100" y="35" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.paper}>Rp</text>
      <path d="M76 56 H98 V74 H76 Z M102 56 H124 V74 H102 Z M76 80 H98 V98 H76 Z" fill={C.mint} /><path d="M102 80 H124 V98 H102 Z" fill={C.gold} />
      <path d="M78 108 h44" stroke={C.line} strokeWidth="4" strokeLinecap="round" />
    </g>
  ),
  qris: (
    <g>
      <Lantai />
      <path d="M58 10 H142 V104 H58 Z" fill={C.paper} /><path d="M58 10 H142 V26 H58 Z" fill={C.clay} /><text x="100" y="22" textAnchor="middle" fontSize="10" fontWeight="700" letterSpacing="2" fill={C.paper}>QRIS</text>
      <path d="M70 34 h18 v18 h-18 Z M112 34 h18 v18 h-18 Z M70 76 h18 v18 h-18 Z" fill="none" stroke={C.ink} strokeWidth="4" /><path d="M76 40 h6 v6 h-6 Z M118 40 h6 v6 h-6 Z M76 82 h6 v6 h-6 Z M94 34 h6 v6 h-6 Z M100 44 h6 v8 h-6 Z M94 58 h8 v6 h-8 Z M70 58 h8 v6 h-8 Z M82 62 h6 v6 h-6 Z M108 60 h6 v6 h-6 Z M120 58 h10 v6 h-10 Z M96 72 h6 v10 h-6 Z M108 74 h8 v6 h-8 Z M122 72 h8 v8 h-8 Z M104 86 h8 v8 h-8 Z M118 86 h12 v8 h-12 Z" fill={C.ink} />
      <path d="M48 104 H152 V114 H48 Z" fill={KAYU} />
    </g>
  ),
  koran: (
    <g>
      <path d="M36 16 H156 V116 H36 Z" fill={C.ink} opacity=".14" transform="translate(4 5)" /><path d="M46 12 H164 V110 H46 Z" fill={C.sand} transform="rotate(3 105 61)" />
      <path d="M36 16 H156 V116 H36 Z" fill={C.paper} />
      <text x="96" y="33" textAnchor="middle" fontSize="14" fontWeight="700" letterSpacing="1.5" fill={C.forest}>KABAR PONDOK</text><path d="M44 39 H148" stroke={C.ink} strokeWidth="2" />
      <path d="M44 46 H94 V80 H44 Z" fill={C.mint} /><path d="M44 80 V72 L58 60 L70 70 L80 62 L94 76 V80 Z" fill={C.leaf} /><circle cx="82" cy="54" r="4.5" fill={C.gold} />
      <path d="M102 49 h46 M102 57 h46 M102 65 h38 M102 73 h44 M44 90 h48 M44 98 h48 M44 106 h34 M102 90 h46 M102 98 h40 M102 106 h46" stroke={C.line} strokeWidth="3.4" />
    </g>
  ),
  syukur: (
    <g>
      <Lantai />
      <Santri x={66} y={112} s={1.5} sarung={BIRU} /><Santri x={108} y={113} s={1.6} atasan={C.mint} /><Santri x={150} y={112} s={1.5} putri sarung={C.forest} atasan={C.gold} />
      <path d="M22 8 H178 V30 H22 Z" fill={C.paper} /><path d="M22 8 H178 V30 H22 Z" fill="none" stroke={C.leaf} strokeWidth="2" /><text x="100" y="23.5" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.forest}>Jazakumullah khairan</text>
    </g>
  ),
};

export type JenisBenda = keyof typeof GAMBAR;

export const GambarBenda = ({ jenis, className = 'w-full' }: { jenis: JenisBenda; className?: string }) => (
  <svg viewBox="0 0 200 130" className={`block bg-[#e3f1ea] ${className}`} aria-hidden="true">{GAMBAR[jenis]}</svg>
);

/** Pohon yang makin besar, untuk lima masa perjalanan pondok. */
export const PohonTumbuh = ({ tahap }: { tahap: number }) => (
  <svg viewBox="0 0 120 120" className="block w-full rounded-lg bg-[#e3f1ea]" aria-hidden="true">
    <path d="M0 98 C30 92 80 92 120 97 V120 H0 Z" fill={C.leaf} /><path d="M34 100 C44 93 76 93 86 100 C78 107 42 107 34 100 Z" fill={KAYU_TUA} />
    {tahap === 1 && <path d="M60 99 V84 C50 84 46 78 46 72 C56 72 60 77 60 84 C60 74 66 68 76 68 C76 78 70 83 60 86" fill={C.leaf} stroke={C.forest} strokeWidth="2.4" strokeLinejoin="round" />}
    {tahap === 2 && (
      <>
        <path d="M60 100 V56" stroke={KAYU} strokeWidth="4" strokeLinecap="round" />
        <path d="M60 86 C46 86 40 78 40 70 C52 70 60 76 60 86 Z M60 76 C60 64 70 58 82 58 C82 70 74 76 60 76 Z M60 62 C46 60 44 48 48 40 C58 44 62 52 60 62 Z M60 58 C60 46 68 40 76 40 C78 50 72 58 60 58 Z" fill={C.leaf} />
      </>
    )}
    {tahap === 3 && (
      <>
        <path d="M56 101 L58 58 H63 L65 101 Z" fill={KAYU} />
        <path d="M36 62 C28 50 38 38 48 40 C50 26 72 26 76 38 C90 38 94 54 84 62 C74 70 46 70 36 62 Z" fill="#0b5a43" /><path d="M46 56 C46 48 54 46 58 50 M68 48 C76 46 80 52 78 58" fill="none" stroke={C.leaf} strokeWidth="3.4" strokeLinecap="round" />
      </>
    )}
    {tahap >= 4 && (
      <>
        <path d="M52 102 L56 58 H66 L70 102 Z" fill={KAYU} />
        <path d="M20 60 C10 44 22 28 36 30 C38 12 60 8 68 20 C84 12 100 24 98 38 C112 46 106 66 92 66 C80 76 34 76 20 60 Z" fill="#0b5a43" />
        <path d="M32 52 C30 42 42 38 50 44 M58 32 C62 24 74 26 76 34 M78 54 C80 46 92 46 94 54" fill="none" stroke={C.leaf} strokeWidth="4" strokeLinecap="round" />
      </>
    )}
    {tahap === 5 && (
      <>
        {[[34, 60], [48, 34], [60, 56], [74, 44], [88, 60], [90, 36]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4.6" fill={C.gold} />)}
        <Santri x={32} y={111} s={0.66} sarung={C.clay} /><Santri x={92} y={111} s={0.66} putri sarung={C.clay} />
      </>
    )}
  </svg>
);
