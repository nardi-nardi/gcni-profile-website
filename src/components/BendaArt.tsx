// Gambar benda sehari-hari di pondok, satu gaya dengan PendaftaranArt.
import { Santri } from './KartunArt';
import { C } from './PendaftaranArt';

const BIRU = '#3b6ea5';
const KAYU = '#8a6a44';

const Lantai = ({ fill = C.mint }: { fill?: string }) => <path d="M0 108 H200 V130 H0 Z" fill={fill} />;

const GAMBAR = {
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
