// Gambar bergerak untuk kurikulum dan cara belajar di halaman Tentang. Gerakannya ada di GambarGerak.module.css.
import type { CSSProperties } from 'react';
import { Adegan } from './Adegan';
import g from './GambarGerak.module.css';
import { Duduk } from './PemandanganArt';
import { C, Santri } from './PendaftaranArt';

const KAYU = '#8a6a44';
const KAYU_TUA = '#5b4a35';
const LANGIT = '#d3ebf0';
const DINDING = '#e3f1ea';

const tunda = (detik: number): CSSProperties => ({ animationDelay: `${detik}s` });

const Hormat = ({ x, y, putri = false, sarung }: { x: number; y: number; putri?: boolean; sarung: string }) => (
  <g transform={`translate(${x} ${y}) scale(1.45)`}>
    <Santri x={0} y={0} putri={putri} sarung={sarung} />
    <path d="M-7 -29 L-14 -34 L-6 -43" fill="none" stroke="#e9e0c8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="-5.6" cy="-43.4" r="2.2" fill={C.skin} />
  </g>
);

const Benua = () => (
  <path d="M10 60 C20 44 44 48 46 62 C46 76 32 76 30 92 C26 104 14 92 12 80 Z M36 104 C46 96 58 104 54 116 C50 132 42 136 38 124 Z M84 54 C98 42 126 46 132 58 C134 70 118 70 114 80 C108 88 94 80 90 70 Z M96 88 C108 84 118 92 112 106 C108 120 100 122 98 110 Z M150 50 C168 40 192 50 190 64 C186 78 170 72 164 80 C156 82 148 66 150 50 Z M166 108 C178 102 190 110 184 120 C176 126 164 120 166 108 Z" fill={C.leaf} />
);

const Halaman = () => (
  <>
    <path d="M160 118 C178 104 206 100 236 104 V148 C206 144 178 148 160 162 Z" fill={C.paper} stroke="#e6d9b4" />
    <path d="M172 121 C188 114 206 112 226 114 M172 131 C188 124 206 122 226 124 M172 141 C188 134 206 132 214 133" fill="none" stroke={C.leaf} strokeWidth="2.6" strokeLinecap="round" strokeDasharray="12 4 5 4" />
  </>
);

const Daun = () => (
  <>
    <path d="M44 170 C46 92 112 38 246 32 C252 116 184 184 72 176 Z" fill={C.leaf} />
    <path d="M44 170 C46 92 112 38 246 32 C190 60 110 110 60 175 Z" fill="#22a077" />
    <path d="M28 188 C84 138 150 88 236 40 M84 144 L78 104 M84 144 L128 158 M122 113 L118 72 M122 113 L172 128 M162 85 L164 52 M162 85 L212 92" fill="none" stroke={C.forest} strokeWidth="3" strokeLinecap="round" />
    <path d="M98 118 l4 -3 M146 122 l4 2 M140 78 l3 -4 M188 74 l5 1 M106 148 l5 1 M182 108 l4 -2" stroke={C.mint} strokeWidth="2.4" strokeLinecap="round" />
    <g className={g.kepik}>
      <g transform="translate(200 68) rotate(-32)">
        <path d="M-5 -6 l-3 -4 M1 -7 v-4 M-5 6 l-3 4 M1 7 v4" stroke={C.ink} strokeWidth="1.3" />
        <circle cx="7" cy="0" r="4" fill={C.ink} /><ellipse rx="8" ry="7" fill="#dc4a34" />
        <path d="M-8 0 H8" stroke={C.ink} strokeWidth="1.2" /><circle cx="-2" cy="-3.6" r="1.5" fill={C.ink} /><circle cx="-2" cy="3.6" r="1.5" fill={C.ink} /><circle cx="3" cy="-3" r="1.2" fill={C.ink} /><circle cx="3" cy="3" r="1.2" fill={C.ink} />
      </g>
    </g>
  </>
);

const GAMBAR = {
  // Upacara: bendera naik di depan sekolah
  nasional: (
    <>
      <path d="M0 0 H320 V200 H0 Z" fill={LANGIT} />
      <circle cx="36" cy="36" r="16" fill={C.gold} />
      <path className={g.awan} d="M200 38 C204 26 220 28 224 36 C232 26 248 30 250 40 C260 38 264 48 258 52 H200 C192 50 192 40 200 38 Z" fill="#fff" />
      <path d="M0 150 C80 138 220 140 320 150 V200 H0 Z" fill="#7cc594" /><path d="M0 170 C100 160 220 162 320 172 V200 H0 Z" fill="#5db582" />
      <path d="M176 94 H306 V154 H176 Z" fill="#f6eed9" /><path d="M166 96 L188 68 H294 L316 96 Z" fill={C.clay} /><path d="M174 87 H308 M181 78 H301" stroke="#a23f2b" strokeWidth="1.5" />
      {[188, 212, 256, 280].map((x) => <path key={x} d={`M${x} 108 h15 v18 h-15 Z`} fill="#8fc3cf" stroke={C.forest} strokeWidth="2" />)}
      <path d="M232 110 H250 V154 H232 Z" fill={C.forest} />
      <path d="M96 164 H132 V172 H96 Z" fill="#d5ddda" /><path d="M102 157 H126 V164 H102 Z" fill="#eef3f1" />
      <path d="M114 158 V18" stroke="#93a3a0" strokeWidth="3.5" strokeLinecap="round" /><circle cx="114" cy="16" r="3.5" fill={C.gold} />
      <g className={g.naik}>
        {Array.from({ length: 13 }, (_, i) => (
          <g key={i} className={g.kibar} style={{ ...tunda(-1.3 + i * 0.085), '--a': i * 0.24 } as CSSProperties}>
            <path d={`M${116 + i * 4} 24 h4.6 v15 h-4.6 Z`} fill="#d64533" /><path d={`M${116 + i * 4} 39 h4.6 v15 h-4.6 Z`} fill="#fff" />
          </g>
        ))}
      </g>
      <Hormat x={36} y={190} sarung="#3b6ea5" /><Hormat x={72} y={194} putri sarung={C.forest} /><Hormat x={158} y={194} sarung={C.clay} />
    </>
  ),
  // Bola dunia berputar, dikelilingi pesawat
  cambridge: (
    <>
      <path d="M0 0 H320 V200 H0 Z" fill={LANGIT} />
      <path className={g.awan} d="M28 58 C32 46 48 48 52 56 C60 46 76 50 78 60 C88 58 92 68 86 72 H28 C20 70 20 60 28 58 Z" fill="#fff" />
      <path className={g.awan} style={tunda(-4)} d="M242 40 C246 28 262 30 266 38 C274 28 290 32 292 42 C302 40 306 50 300 54 H242 C234 52 234 42 242 40 Z" fill="#fff" />
      <path d="M0 168 H320 V200 H0 Z" fill={KAYU} /><path d="M0 168 H320 V174 H0 Z" fill="#a5825a" />
      <circle cx="160" cy="88" r="72" fill="none" stroke="#fff" strokeWidth="2.5" strokeDasharray="3 9" strokeLinecap="round" />
      <path d="M160 142 V160" stroke="#d99a1c" strokeWidth="8" /><path d="M126 168 C126 158 142 156 160 156 C178 156 194 158 194 168 Z" fill={KAYU_TUA} />
      <path d="M192 40 A58 58 0 0 1 122 132" fill="none" stroke={C.gold} strokeWidth="6" strokeLinecap="round" />
      <clipPath id="t-bola"><circle cx="160" cy="88" r="50" /></clipPath>
      <circle cx="160" cy="88" r="50" fill="#6fb3d6" />
      <g clipPath="url(#t-bola)">
        <g className={g.putar}><g transform="translate(108 0)"><Benua /></g><g transform="translate(316 0)"><Benua /></g></g>
        <path d="M176 34 C204 62 204 116 170 142 H220 V34 Z" fill={C.ink} opacity=".13" />
      </g>
      <path d="M126 66 C132 54 142 48 152 46" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".6" />
      <g className={g.orbit}>
        <g transform="translate(160 16)">
          <path d="M-20 -8 L-15 -8 L-9 -2 H12 C18 -2 21 0 21 2 C21 4 18 6 12 6 H-12 C-16 6 -18 3 -20 -8 Z" fill="#fff" stroke="#b8c7c2" strokeWidth=".8" />
          <path d="M4 2 L-7 15 H-2 L11 3 Z M3 -2 L-4 -10 H0 L9 -2 Z" fill={C.clay} /><path d="M12 -.5 H17 L18 1.5 H12 Z" fill="#33474a" /><path d="M-6 1 h2 M-1 1 h2 M4 1 h2" stroke="#33474a" strokeWidth="2" />
        </g>
      </g>
      <path d="M236 156 H296 V168 H236 Z" fill="#3b6ea5" /><path d="M240 159 H296 V165 H240 Z" fill={C.paper} /><path d="M244 144 H290 V156 H244 Z" fill={C.clay} /><path d="M244 147 H286 V153 H244 Z" fill={C.paper} />
      <path d="M36 138 H64 L61 168 H39 Z" fill={C.leaf} /><path d="M43 138 L38 112 M50 138 V106 M57 138 L63 114" stroke={C.gold} strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  // Kitab di atas rehal pada malam hari
  kitab: (
    <>
      <path d="M0 0 H320 V200 H0 Z" fill="#0f6a53" />
      <path d="M96 118 V62 C96 36 136 32 160 6 C184 32 224 36 224 62 V118 Z" fill={C.gold} /><path d="M103 118 V64 C103 42 140 37 160 16 C180 37 217 42 217 64 V118 Z" fill="#123b5a" />
      <path d="M184 46 A15 15 0 1 0 193 70 A12.5 12.5 0 0 1 184 46 Z" fill="#ffe9a8" />
      {[[126, 62, 0], [146, 44, -0.8], [142, 82, -1.4], [208, 84, -2], [118, 92, -0.5], [164, 66, -1.8]].map(([x, y, t]) => <circle key={x} className={g.kerlip} style={tunda(t)} cx={x} cy={y} r="2" fill="#fff" />)}
      {[62, 258].map((x, i) => (
        <g key={x} transform={i ? 'translate(196 0)' : undefined}>
          <g className={g.ayun} style={tunda(i * -1.8)}>
            <path d="M62 0 V34" stroke={C.gold} strokeWidth="2.5" /><circle cx="62" cy="58" r="24" fill="#ffe08a" opacity=".22" />
            <path d="M52 42 L62 32 L72 42 Z" fill={C.gold} /><path d="M50 42 H74 L71 70 H53 Z" fill="#ffe9a8" /><path d="M50 42 H74 L71 70 H53 Z M62 42 V70" fill="none" stroke={C.gold} strokeWidth="2.5" strokeLinejoin="round" /><path d="M56 70 H68 L62 78 Z" fill={C.gold} />
          </g>
        </g>
      ))}
      <path d="M0 182 H320 V200 H0 Z" fill={C.clay} /><path d="M0 189 H320" stroke={C.gold} strokeWidth="2.5" strokeDasharray="10 7" />
      <radialGradient id="t-cahaya" cx=".5" cy=".5" r=".5"><stop stopColor="#ffe08a" stopOpacity=".75" /><stop offset="1" stopColor="#ffe08a" stopOpacity="0" /></radialGradient>
      <ellipse className={g.cahaya} cx="160" cy="116" rx="112" ry="54" fill="url(#t-cahaya)" />
      <path d="M112 186 L200 142 M208 186 L120 142" stroke={KAYU_TUA} strokeWidth="11" strokeLinecap="round" /><path d="M112 186 L200 142 M208 186 L120 142" stroke="#a5825a" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M160 124 C180 108 210 104 242 108 V155 C210 151 180 154 160 169 C140 154 110 151 78 155 V108 C110 104 140 108 160 124 Z" fill={C.clay} />
      <Halaman /><g transform="translate(320 0) scale(-1 1)"><Halaman /></g>
      <g className={g.balik}><Halaman /></g>
      <path d="M160 118 V162" stroke="#d9c48c" strokeWidth="2" />
    </>
  ),
  // Kaca pembesar menyusuri daun
  selidik: (
    <>
      <path d="M0 0 H320 V200 H0 Z" fill="#dcefe0" /><circle cx="276" cy="164" r="58" fill="#cbe7d2" /><circle cx="24" cy="30" r="42" fill="#cbe7d2" />
      <Daun />
      <clipPath id="t-lensa"><circle r="36" /></clipPath>
      <g className={g.lensa}>
        <path d="M27 27 L62 62" stroke={KAYU_TUA} strokeWidth="13" strokeLinecap="round" /><path d="M31 31 L38 38" stroke={C.gold} strokeWidth="13" />
        <circle r="36" fill="#eaf6ee" />
        <g clipPath="url(#t-lensa)"><g className={g.isi}><g transform="scale(2)"><Daun /></g></g></g>
        <circle r="38" fill="none" stroke={C.ink} strokeWidth="7" /><path d="M-24 -12 C-20 -21 -12 -26 -3 -27" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".8" />
      </g>
    </>
  ),
  // Maket rumah dirakit sampai selesai
  proyek: (
    <>
      <path d="M0 0 H320 V200 H0 Z" fill={DINDING} />
      <path d="M96 18 H296 V150 H96 Z" fill="#d3e8dc" /><path d="M96 51 H296 M96 84 H296 M96 117 H296 M136 18 V150 M176 18 V150 M216 18 V150 M256 18 V150" stroke="#c2dfcf" strokeWidth="1.5" />
      <path d="M0 168 H320 V200 H0 Z" fill={KAYU} /><path d="M0 168 H320 V174 H0 Z" fill="#a5825a" />
      <path d="M108 158 H284 V168 H108 Z" fill={C.leaf} />
      <g className={g.rakit1}><path d="M132 98 H214 V158 H132 Z" fill={C.paper} /><path d="M200 98 H214 V158 H200 Z" fill="#ece3cb" /></g>
      <g className={g.rakit3}><path d="M164 122 H182 V158 H164 Z" fill={KAYU} /><circle cx="178" cy="141" r="1.6" fill={C.gold} /><path d="M140 112 h16 v16 h-16 Z M190 112 h16 v16 h-16 Z" fill="#8fc3cf" stroke={C.forest} strokeWidth="2.5" /></g>
      <g className={g.rakit2}><path d="M118 100 L146 62 H200 L228 100 Z" fill={C.clay} /><path d="M127 88 H219 M136 76 H210" stroke="#a23f2b" strokeWidth="2" /></g>
      <g className={g.rakit4}><path d="M233 158 V134 H239 V158 Z" fill={KAYU_TUA} /><path d="M218 136 C210 122 220 110 230 112 C232 100 248 100 250 112 C262 112 264 128 254 136 C246 142 226 142 218 136 Z" fill="#0b5a43" /><path d="M226 126 C225 119 232 116 237 119" fill="none" stroke={C.leaf} strokeWidth="3.5" strokeLinecap="round" /></g>
      <path className={g.kilau} d="M112 52 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z M242 44 l3.5 9 9 3.5 -9 3.5 -3.5 9 -3.5 -9 -9 -3.5 9 -3.5 Z M268 92 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5 Z" fill={C.gold} />
      <Santri x={48} y={186} s={1.9} atasan={C.mint} sarung="#3b6ea5" />
      <g className={g.palu}><path d="M62 130 L82 112" stroke={C.mint} strokeWidth="9" strokeLinecap="round" /><circle cx="84" cy="110" r="5" fill={C.skin} /><path d="M84 114 V84" stroke={KAYU} strokeWidth="4" strokeLinecap="round" /><path d="M75 78 H95 V88 H75 Z" fill="#4d5a57" /></g>
    </>
  ),
  // Tiga santri bergantian menyampaikan ide
  bersama: (
    <>
      <path d="M0 0 H320 V200 H0 Z" fill={DINDING} /><path d="M0 172 H320 V200 H0 Z" fill={C.sand} />
      {([[70, C.mint, '#3b6ea5'], [160, C.paper, C.clay], [250, C.gold, C.leaf]] as const).map(([x, atasan, sarung], i) => (
        <g key={x} className={g.bicara} style={tunda(i * 2.2 - 7.5)}><Duduk x={x} y={164} s={2.2} atasan={atasan} sarung={sarung} /></g>
      ))}
      <path d="M38 152 H282 L300 172 H20 Z" fill="#a5825a" /><path d="M20 172 H300 V178 H20 Z" fill={KAYU} /><path d="M40 178 V198 M280 178 V198" stroke={KAYU_TUA} strokeWidth="8" />
      <path d="M58 156 H92 L89 167 H50 Z M228 156 H262 L270 167 H231 Z" fill="#fff" /><path d="M62 160 h22 M60 163.5 h16 M236 160 h20 M238 163.5 h22" stroke={C.line} strokeWidth="1.6" />
      <path d="M140 155 H180 L184 168 H136 Z" fill={C.forest} /><path d="M144 157 H159 V166 H141 Z M161 157 H176 L179 166 H161 Z" fill={C.paper} />
      <g className={g.ide} style={tunda(-7.5)}><path d="M46 8 H94 a8 8 0 0 1 8 8 V40 a8 8 0 0 1 -8 8 H78 L70 60 L64 48 H46 a8 8 0 0 1 -8 -8 V16 a8 8 0 0 1 8 -8 Z" fill="#fff" /><path d="M63 22 C64 14 78 14 78 23 C78 29 70 28 70 34" fill="none" stroke={C.clay} strokeWidth="4.5" strokeLinecap="round" /><circle cx="70" cy="41" r="2.7" fill={C.clay} /></g>
      <g className={g.ide} style={tunda(-5.3)}><path d="M136 4 H184 a8 8 0 0 1 8 8 V38 a8 8 0 0 1 -8 8 H168 L160 58 L154 46 H136 a8 8 0 0 1 -8 -8 V12 a8 8 0 0 1 8 -8 Z" fill="#fff" /><path d="M160 11 a11 11 0 0 1 6 20 V34 H154 V31 a11 11 0 0 1 6 -20 Z" fill={C.gold} /><path d="M155 37.5 H165 M157 41 H163" stroke={C.ink} strokeWidth="2.2" strokeLinecap="round" /><path d="M141 21 h4 M175 21 h4" stroke={C.gold} strokeWidth="2.5" strokeLinecap="round" /></g>
      <g className={g.ide} style={tunda(-3.1)}><path d="M226 8 H274 a8 8 0 0 1 8 8 V40 a8 8 0 0 1 -8 8 H256 L250 60 L242 48 H226 a8 8 0 0 1 -8 -8 V16 a8 8 0 0 1 8 -8 Z" fill="#fff" /><path d="M238 28 L247 37 L263 19" fill="none" stroke={C.leaf} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" /></g>
    </>
  ),
  // Menulis catatan sambil merenung
  renung: (
    <>
      <path d="M0 0 H320 V200 H0 Z" fill={DINDING} /><path d="M0 160 H320 V200 H0 Z" fill={KAYU} /><path d="M0 160 H320 V166 H0 Z" fill="#a5825a" />
      <path d="M52 30 H200 a5 5 0 0 1 5 5 V171 a5 5 0 0 1 -5 5 H52 Z" fill={C.forest} /><path d="M56 26 H196 a4 4 0 0 1 4 4 V166 a4 4 0 0 1 -4 4 H56 Z" fill="#fff" /><path d="M56 26 H68 V170 H56 Z" fill="#edf5f0" />
      <path d="M50 44 h12 M50 68 h12 M50 92 h12 M50 116 h12 M50 140 h12" stroke="#93a3a0" strokeWidth="4" strokeLinecap="round" />
      <path d="M82 46 H132" stroke={C.gold} strokeWidth="6" strokeLinecap="round" /><path d="M82 74 H186 M82 94 H186 M82 114 H186 M82 134 H186 M82 154 H186" stroke="#e4ece8" strokeWidth="1.5" />
      <g fill="none" stroke="#3a6b5e" strokeWidth="3.5" strokeLinecap="round">
        <path className={g.tulis1} pathLength="1" d="M82 68 q5 -7 10 0 t10 0 t10 0 h14 q5 -7 10 0 t10 0 h26" />
        <path className={g.tulis2} pathLength="1" d="M82 88 h16 q5 -7 10 0 t10 0 t10 0 h12 q5 -7 10 0 t10 0 h12" />
        <path className={g.tulis3} pathLength="1" d="M82 108 q5 -7 10 0 t10 0 h18 q5 -7 10 0 t10 0 t10 0 h22" />
        <path className={g.tulis4} pathLength="1" d="M82 128 h14 q5 -7 10 0 t10 0 h22" />
      </g>
      <path d="M228 128 H272 V152 C272 166 262 172 250 172 C238 172 228 166 228 152 Z" fill="#fff" /><path d="M272 136 C288 134 288 158 270 156" fill="none" stroke="#fff" strokeWidth="6" /><ellipse cx="250" cy="128" rx="22" ry="5" fill={KAYU_TUA} />
      <g fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round"><path className={g.uap} d="M242 116 c-5 -7 5 -10 0 -17" /><path className={g.uap} style={tunda(-1.6)} d="M257 114 c-5 -7 5 -10 0 -17" /></g>
      <g className={g.renung}>
        <circle cx="236" cy="82" r="3.5" fill="#fff" /><circle cx="243" cy="72" r="5" fill="#fff" />
        <path d="M232 58 C218 56 218 38 232 36 C234 22 254 18 262 28 C276 22 292 32 288 44 C298 52 288 64 276 60 C266 68 242 68 232 58 Z" fill="#fff" />
        <path d="M259 56 C246 47 249 35 259 38.5 C269 35 272 47 259 56 Z" fill={C.clay} />
      </g>
      <g className={g.pensil}><path d="M0 0 L5 -14 L13 -8 Z" fill="#f3d9ae" /><path d="M0 0 L2 -5.5 L5 -3.3 Z" fill={C.ink} /><path d="M5 -14 L43 -64 L51 -58 L13 -8 Z" fill={C.gold} /><path d="M9 -11 L47 -61 L51 -58 L13 -8 Z" fill="#d99a1c" /><path d="M43 -64 L47 -69 L55 -63 L51 -58 Z" fill="#c6d1ce" /><path d="M47 -69 L51 -74 C54 -77 61 -72 59 -68 L55 -63 Z" fill={C.clay} /></g>
    </>
  )
};

export type JenisBelajar = keyof typeof GAMBAR;

export const GambarBelajar = ({ jenis }: { jenis: JenisBelajar }) => <Adegan>{GAMBAR[jenis]}</Adegan>;
