// Gambar khusus halaman Pendaftaran. Semuanya SVG buatan sendiri dengan palet yang sama.
import type { ReactNode } from 'react';
import k from './Kartun.module.css';
import { Kepala, Santri } from './KartunArt';

export const C = {
  ink: '#123b33',
  forest: '#065f46',
  leaf: '#0f8a65',
  mint: '#a7d8c2',
  mist: '#e3f1ea',
  paper: '#fffdf7',
  sand: '#f3e6c8',
  gold: '#f2b632',
  clay: '#c4523a',
  skin: '#d9a07a',
  line: '#c9d6cf',
};

export const Kelapa = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round">
    <path d="M0 0 C3 -30 -2 -55 5 -84" stroke="#5b4a35" strokeWidth="4" />
    <path className={k.goyang} style={{ transformOrigin: '5px -84px', animationDelay: `${-(Math.abs(x) % 45) / 10}s` }} d="M5 -84 C-8 -98 -24 -94 -31 -80 M5 -84 C-4 -90 -20 -80 -22 -66 M5 -84 C6 -100 24 -104 37 -92 M5 -84 C18 -92 33 -82 35 -67 M5 -84 C2 -98 -8 -108 -19 -107 M5 -84 C10 -100 18 -109 28 -110" stroke="#0b5a43" strokeWidth="5" />
  </g>
);

const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

export const KalenderGelombang = () => (
  <svg viewBox="0 0 264 104" className="w-full" role="img" aria-label="Gelombang 1 Januari sampai Maret, gelombang 2 April sampai Juni">
    {BULAN.map((b, i) => {
      const x = 1 + (i % 6) * 44;
      const y = i < 6 ? 1 : 54;
      const g1 = i < 3;
      const g2 = i >= 3 && i < 6;
      return (
        <g key={b}>
          <rect x={x} y={y} width="40" height="48" rx="4" fill={g1 ? C.leaf : g2 ? C.gold : C.mist} />
          <text x={x + 20} y={y + 29} textAnchor="middle" fontSize="13" fontWeight="600" fill={g1 ? '#fff' : g2 ? C.ink : '#5f7a70'}>{b}</text>
        </g>
      );
    })}
  </svg>
);

export const TanggaKelas = () => (
  <svg viewBox="0 0 264 104" className="w-full" role="img" aria-label="SMP kelas 7 sampai 9, SMA kelas 10 sampai 12">
    {[7, 8, 9, 10, 11, 12].map((k, i) => {
      const h = 24 + i * 9;
      return (
        <g key={k}>
          <rect x={1 + i * 44} y={104 - h} width="42" height={h} fill={i < 3 ? C.leaf : C.forest} />
          <text x={22 + i * 44} y={104 - h + 17} textAnchor="middle" fontSize="13" fontWeight="600" fill="#fff">{k}</text>
        </g>
      );
    })}
    <Santri x={22} y={80} s={0.95} atasan={C.mint} />
    <Santri x={242} y={35} s={0.66} putri sarung={C.clay} atasan={C.leaf} />
  </svg>
);

const Kursi = ({ y, fill }: { y: number; fill: string }) => (
  <g fill={fill}>
    {Array.from({ length: 60 }, (_, i) => {
      const x = 44 + (i % 20) * 11;
      const cy = y + Math.floor(i / 20) * 15;
      return <path key={i} d={`M${x} ${cy + 12} V${cy + 9} A4 4 0 0 1 ${x + 8} ${cy + 9} V${cy + 12} Z M${x + 4} ${cy} a2.4 2.4 0 1 0 .01 0 Z`} />;
    })}
  </g>
);

export const KuotaSantri = () => (
  <svg viewBox="0 0 264 104" className="w-full" role="img" aria-label="60 santri SMP dan 60 santri SMA">
    <text x="0" y="28" fontSize="13" fontWeight="600" fill={C.ink}>SMP</text>
    <Kursi y={2} fill={C.leaf} />
    <text x="0" y="84" fontSize="13" fontWeight="600" fill={C.ink}>SMA</text>
    <Kursi y={58} fill={C.gold} />
  </svg>
);

const Baris = ({ x, y, w, n }: { x: number; y: number; w: number; n: number }) => (
  <path d={Array.from({ length: n }, (_, i) => `M${x} ${y + i * 7} h${i === n - 1 ? w * 0.65 : w}`).join(' ')} stroke={C.line} strokeWidth="2.4" strokeLinecap="round" />
);

const Judul = ({ x, y, size = 7, children }: { x: number; y: number; size?: number; children: ReactNode }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight="700" fill={C.ink}>{children}</text>
);

const Wajah = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect width="30" height="40" fill={C.clay} />
    <path d="M3 40 C3 29 9 27 15 27 C21 27 27 29 27 40 Z" fill={C.paper} />
    <path d="M12.5 25 H17.5 V29 L15 31 L12.5 29 Z" fill="#c98556" />
    <g transform="translate(15 18.5) scale(.56)"><Kepala /></g>
  </g>
);

const Tanda = ({ x, y, color = '#3b6ea5' }: { x: number; y: number; color?: string }) => (
  <g transform={`translate(${x} ${y}) rotate(-12)`} fill="none" stroke={color} opacity=".8">
    <circle r="10" strokeWidth="1.6" />
    <circle r="6.5" />
    <path d="M-15 5 C-8 -8 -5 9 0 -2 C4 -9 6 7 17 -4" stroke={C.ink} strokeWidth="1.5" />
  </g>
);

const Kertas = ({ x, y, w, h, rot, fill = C.paper, children }: { x: number; y: number; w: number; h: number; rot: number; fill?: string; children?: ReactNode }) => (
  <g transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`}>
    <rect x={x + 2} y={y + 3} width={w} height={h} fill={C.ink} opacity=".14" />
    <rect x={x} y={y} width={w} height={h} fill={fill} />
    {children}
  </g>
);

const BERKAS = {
  ijazah: (
    <Kertas x={36} y={20} w={128} h={90} rot={-3}>
      <rect x="41" y="25" width="118" height="80" fill="none" stroke={C.gold} strokeWidth="3" />
      <rect x="45" y="29" width="110" height="72" fill="none" stroke={C.leaf} />
      <Judul x={100} y={45} size={11}>IJAZAH</Judul>
      <Baris x={66} y={55} w={68} n={3} />
      <Wajah x={56} y={76} s={0.52} />
      <Tanda x={130} y={86} />
    </Kertas>
  ),
  akta: (
    <Kertas x={60} y={9} w={80} h={112} rot={3}>
      <path d="M60 9 H140 V21 C126 27 114 15 100 21 C86 27 74 15 60 21 Z" fill="#8fb7d3" />
      <Judul x={100} y={38}>AKTA KELAHIRAN</Judul>
      <Baris x={70} y={49} w={60} n={6} />
      <Tanda x={120} y={104} color={C.leaf} />
    </Kertas>
  ),
  kk: (
    <Kertas x={30} y={22} w={140} h={88} rot={-2}>
      <Judul x={100} y={37} size={9}>KARTU KELUARGA</Judul>
      <rect x="38" y="45" width="124" height="10" fill={C.mint} />
      <path d="M38 45 H162 V95 H38 Z M38 55 H162 M38 65 H162 M38 75 H162 M38 85 H162 M50 45 V95 M92 45 V95 M116 45 V95 M140 45 V95" fill="none" stroke="#7fa796" />
      <path d="M55 60 h28 M55 70 h32 M55 80 h22 M97 60 h13 M97 70 h13 M97 80 h13 M121 60 h13 M121 70 h9 M121 80 h13" stroke={C.ink} strokeOpacity=".45" strokeWidth="2" />
    </Kertas>
  ),
  ktp: (
    <>
      <Kertas x={62} y={16} w={104} h={64} rot={7} fill="#7fabc9" />
      <Kertas x={34} y={42} w={108} h={68} rot={-4} fill="#a9cbe0">
        <path d="M34 92 C60 76 84 104 142 82 V110 H34 Z" fill="#8fb7d3" />
        <Judul x={88} y={55}>KARTU IDENTITAS</Judul>
        <path d="M42 65 h48 M42 73 h40 M42 81 h46 M42 89 h34 M42 97 h42" stroke={C.ink} strokeOpacity=".55" strokeWidth="2.2" />
        <Wajah x={108} y={62} s={0.86} />
      </Kertas>
    </>
  ),
  rapor: (
    <g>
      <path d="M100 32 C78 18 50 20 28 27 V107 C50 100 78 98 100 112 C122 98 150 100 172 107 V27 C150 20 122 18 100 32 Z" fill={C.forest} />
      <path d="M100 30 C80 17 54 18 34 24 V100 C54 95 80 94 100 107 Z" fill={C.paper} />
      <path d="M100 30 C120 17 146 18 166 24 V100 C146 95 120 94 100 107 Z" fill="#f6f1e2" />
      <path d="M44 38 h30 M44 50 h36 M44 62 h28 M44 74 h34" stroke={C.line} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M110 44 C122 37 142 36 156 39 M110 58 C122 51 142 50 156 53 M110 72 C122 65 142 64 156 67 M110 86 C122 79 142 78 156 81" fill="none" stroke={C.line} />
      <g fontSize="10" fontWeight="700" fill={C.leaf}><text x="136" y="36">90</text><text x="136" y="49">85</text><text x="136" y="63">92</text><text x="136" y="77">88</text></g>
    </g>
  ),
  sehat: (
    <>
      <Kertas x={52} y={9} w={82} h={112} rot={-2}>
        <path d="M61 20 h5 v-5 h6 v5 h5 v6 h-5 v5 h-6 v-5 h-5 Z" fill={C.leaf} />
        <path d="M84 20 h40 M84 27 h28" stroke={C.line} strokeWidth="2.6" strokeLinecap="round" />
        <Judul x={93} y={48} size={8}>SURAT SEHAT</Judul>
        <Baris x={62} y={58} w={62} n={4} />
        <Tanda x={112} y={104} />
      </Kertas>
      <g fill="none" stroke={C.ink} strokeWidth="3.4" strokeLinecap="round">
        <path d="M130 42 C124 66 134 76 144 76 C154 76 164 66 158 42" />
        <path d="M144 76 C144 104 172 108 170 88" />
      </g>
      <circle cx="170" cy="82" r="7" fill={C.gold} stroke={C.ink} strokeWidth="2.4" />
    </>
  ),
  foto: (
    <>
      <Kertas x={42} y={18} w={66} h={86} rot={-5}><Wajah x={47} y={23} s={1.86} /></Kertas>
      <Kertas x={108} y={34} w={48} h={62} rot={6}><Wajah x={112} y={38} s={1.34} /></Kertas>
    </>
  ),
  bukti: (
    <g transform="rotate(3 100 65)">
      <path d="M66 10 H134 V116 l-8.5 -6 -8.5 6 -8.5 -6 -8.5 6 -8.5 -6 -8.5 6 -8.5 -6 -8.5 6 Z" fill={C.ink} opacity=".14" transform="translate(2 3)" />
      <path d="M66 10 H134 V116 l-8.5 -6 -8.5 6 -8.5 -6 -8.5 6 -8.5 -6 -8.5 6 -8.5 -6 -8.5 6 Z" fill={C.paper} />
      <Judul x={100} y={27}>BUKTI TRANSFER</Judul>
      <path d="M74 35 H126 M74 68 H126" stroke={C.line} strokeDasharray="3 3" />
      <Baris x={76} y={45} w={48} n={3} />
      <Judul x={100} y={82} size={10}>Rp 100.000</Judul>
      <rect x="78" y="89" width="44" height="13" fill={C.leaf} />
      <text x="100" y="98" textAnchor="middle" fontSize="7" fontWeight="700" fill="#fff">BERHASIL</text>
    </g>
  ),
};

export type JenisBerkas = keyof typeof BERKAS;

export const GambarBerkas = ({ jenis }: { jenis: JenisBerkas }) => (
  <svg viewBox="0 0 200 130" className="w-full bg-[#e3f1ea]" aria-hidden="true">{BERKAS[jenis]}</svg>
);

const FASILITAS = {
  asrama: (
    <g>
      <path d="M0 112 H200 V130 H0 Z" fill={C.mint} />
      <rect x="136" y="34" width="42" height="78" fill={C.gold} />
      <path d="M157 34 V112 M136 34 H178 V112 H136 Z" fill="none" stroke="#b9831a" strokeWidth="2" />
      <path d="M153 70 v8 M161 70 v8" stroke={C.ink} strokeWidth="2.4" />
      <rect x="27" y="41" width="92" height="11" fill={C.paper} /><rect x="27" y="85" width="92" height="11" fill={C.paper} />
      <path d="M54 39 H119 V52 H54 Z" fill={C.leaf} /><path d="M54 83 H119 V96 H54 Z" fill={C.clay} />
      <rect x="29" y="35" width="21" height="9" rx="4" fill={C.sand} /><rect x="29" y="79" width="21" height="9" rx="4" fill={C.sand} />
      <path d="M24 18 V114 M122 18 V114 M24 54 H122 M24 98 H122" stroke={C.ink} strokeWidth="5" />
      <path d="M103 54 V98 M116 54 V98 M103 66 H116 M103 77 H116" stroke={C.ink} strokeWidth="2.4" />
    </g>
  ),
  makan: (
    <g>
      <rect x="26" y="24" width="152" height="92" rx="10" fill={C.ink} opacity=".14" />
      <rect x="24" y="20" width="152" height="92" rx="10" fill="#b4c4bd" />
      <g fill="#dfe8e4"><rect x="32" y="60" width="78" height="44" rx="6" /><rect x="118" y="60" width="50" height="44" rx="6" /><rect x="32" y="28" width="40" height="26" rx="5" /><rect x="79" y="28" width="42" height="26" rx="5" /><rect x="128" y="28" width="40" height="26" rx="5" /></g>
      <path d="M42 94 C42 72 56 66 71 66 C86 66 100 72 100 94 C86 100 56 100 42 94 Z" fill="#fff" />
      <path d="M58 80 l4 -3 M70 75 l5 1 M82 83 l4 -3 M66 89 l5 -1" stroke={C.line} strokeWidth="2" strokeLinecap="round" />
      <path d="M150 92 l11 8" stroke={C.sand} strokeWidth="5" strokeLinecap="round" />
      <path d="M126 88 C122 74 136 66 148 70 C160 74 160 90 148 94 C140 98 130 96 126 88 Z" fill="#b5692f" />
      <path d="M38 46 C40 34 50 36 52 42 C56 32 66 36 66 46 C58 52 44 52 38 46 Z" fill={C.leaf} />
      <rect x="86" y="34" width="13" height="13" fill={C.gold} /><rect x="101" y="36" width="13" height="13" fill="#d99a22" />
      <path d="M135 35 C140 49 156 49 162 35 C160 53 138 56 135 35 Z" fill={C.gold} stroke="#b9831a" />
    </g>
  ),
  seragam: (
    <g>
      <path d="M100 26 V21 C107 20 107 11 100 11 C96 11 94 14 95 17" fill="none" stroke={C.ink} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M82 34 L100 26 L118 34" fill="none" stroke={C.ink} strokeWidth="2.6" />
      <path d="M82 34 L60 42 L38 74 L54 84 L66 70 V116 H134 V70 L146 84 L162 74 L140 42 L118 34 L100 48 Z" fill={C.paper} />
      <path d="M82 34 L100 48 L118 34 L122 42 L104 58 L100 50 L96 58 L78 42 Z" fill={C.leaf} />
      <path d="M100 56 V116" stroke={C.line} strokeWidth="2" />
      <g fill={C.leaf}><circle cx="104" cy="68" r="1.8" /><circle cx="104" cy="82" r="1.8" /><circle cx="104" cy="96" r="1.8" /></g>
      <path d="M112 70 H127 V82 L119.5 87 L112 82 Z" fill="none" stroke={C.line} strokeWidth="2" /><circle cx="119.5" cy="76" r="4" fill={C.gold} />
      <path d="M38 74 L54 84 L57 80 L41 69 Z M162 74 L146 84 L143 80 L159 69 Z" fill={C.leaf} />
    </g>
  ),
  buku: (
    <g>
      <path d="M0 108 H200 V130 H0 Z" fill={C.mint} />
      <rect x="38" y="88" width="112" height="20" fill={C.forest} /><rect x="44" y="92" width="106" height="12" fill={C.paper} />
      <rect x="50" y="68" width="106" height="20" fill={C.clay} /><rect x="50" y="72" width="100" height="12" fill={C.paper} />
      <rect x="44" y="50" width="98" height="18" fill={C.gold} /><rect x="50" y="54" width="92" height="10" fill={C.paper} />
      <path d="M44 98 H150 M50 78 H150 M50 59 H142" stroke={C.line} />
      <path d="M93 48 C80 38 64 38 52 42 V18 C64 14 80 14 93 24 C106 14 122 14 134 18 V42 C122 38 106 38 93 48 Z" fill={C.paper} stroke={C.leaf} strokeWidth="3" strokeLinejoin="round" />
      <path d="M93 24 V46 M61 24 C70 22 78 24 85 29 M61 32 C70 30 78 32 85 37 M125 24 C116 22 108 24 101 29 M125 32 C116 30 108 32 101 37" fill="none" stroke={C.leaf} strokeWidth="1.6" />
      <path d="M164 108 L170 58 L176 60 L170 108 Z" fill={C.gold} /><path d="M170 58 L175 49 L176 60 Z" fill={C.ink} />
    </g>
  ),
};

export type JenisFasilitas = keyof typeof FASILITAS;

export const GambarFasilitas = ({ jenis }: { jenis: JenisFasilitas }) => (
  <svg viewBox="0 0 200 130" className="w-full rounded-lg bg-[#e3f1ea]" aria-hidden="true">{FASILITAS[jenis]}</svg>
);
