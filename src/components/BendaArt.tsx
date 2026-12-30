// Gambar benda sehari-hari di pondok, satu gaya dengan PendaftaranArt.
import { Duduk, Santri } from './KartunArt';
import { C } from './PendaftaranArt';

const BIRU = '#3b6ea5';
const KAYU = '#8a6a44';

const Lantai = ({ fill = C.mint }: { fill?: string }) => <path d="M0 108 H200 V130 H0 Z" fill={fill} />;

const GAMBAR = {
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
