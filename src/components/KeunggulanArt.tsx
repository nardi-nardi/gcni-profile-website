// Empat gambar "Mengapa Memilih GCNI". Semuanya memakai lengkungan masjid dan garis lantai yang sama supaya terlihat satu set.
import { C } from './PendaftaranArt';

const GAMBAR = {
  quran: (
    <>
      <path d="M148 148 L92 110 M92 148 L148 110" stroke="#8a6a44" strokeWidth="9" strokeLinecap="round" />
      <path d="M58 72 C82 66 106 74 120 90 C134 74 158 66 182 72 V110 C158 104 134 110 120 124 C106 110 82 104 58 110 Z" fill={C.forest} />
      <path d="M64 64 C86 58 108 68 120 84 V117 C108 103 86 96 64 101 Z" fill={C.paper} />
      <path d="M176 64 C154 58 132 68 120 84 V117 C132 103 154 96 176 101 Z" fill="#f3ecda" />
      <path d="M74 74 C88 72 101 78 110 87 M74 84 C88 82 101 88 110 97 M166 74 C152 72 139 78 130 87 M166 84 C152 82 139 88 130 97" fill="none" stroke={C.mint} strokeWidth="3" strokeLinecap="round" />
      <path d="M148 95 V124 L153 119 L158 123 V94 C155 94 151 94 148 95 Z" fill={C.gold} />
    </>
  ),
  kurikulum: (
    <>
      <rect x="70" y="134" width="100" height="20" rx="5" fill={C.forest} /><path d="M84 138 H170 V150 H84 Z" fill={C.paper} />
      <rect x="80" y="114" width="92" height="20" rx="5" fill={C.gold} /><path d="M80 118 H158 V130 H80 Z" fill={C.paper} />
      <rect x="74" y="94" width="88" height="20" rx="5" fill={C.leaf} /><path d="M88 98 H162 V110 H88 Z" fill={C.paper} />
      <path d="M104 94 H136 L130 87 H110 Z" fill="#8a6a44" />
      <path d="M134 28 A30 30 0 0 1 104 81" fill="none" stroke={C.gold} strokeWidth="5" strokeLinecap="round" />
      <circle cx="118" cy="55" r="25" fill={C.paper} />
      <path d="M99 45 C104 34 116 32 121 38 C126 45 117 48 115 54 C112 61 102 58 99 45 Z M124 56 C131 50 141 53 141 60 C139 70 131 76 126 73 C121 70 119 61 124 56 Z" fill={C.leaf} />
    </>
  ),
  adab: (
    <>
      <path d="M70 154 C70 122 88 110 120 110 C152 110 170 122 170 154 Z" fill={C.paper} />
      <path d="M111 94 H129 V108 C129 118 111 118 111 108 Z" fill="#c98f69" />
      <path d="M106 110 L120 124 L134 110" fill="none" stroke="#d9d3c0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="99" cy="80" r="5" fill={C.skin} /><circle cx="141" cy="80" r="5" fill={C.skin} />
      <path d="M102 58 H138 L140 66 V80 C140 94 131 103 120 103 C109 103 100 94 100 80 V66 Z" fill={C.skin} />
      <path d="M98 69 L102 44 C113 39 127 39 138 44 L142 69 C128 63 112 63 98 69 Z" fill={C.ink} />
      <path d="M107 80 C109 83 113 83 115 80 M125 80 C127 83 131 83 133 80 M114 91 C117 95 123 95 126 91" fill="none" stroke={C.ink} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M78 154 C82 138 96 136 112 142 V154 Z M162 154 C158 138 144 136 128 142 V154 Z" fill="#ece6d4" />
      <path d="M110 154 C108 142 114 132 120 124 C126 132 132 142 130 154 Z" fill={C.skin} /><path d="M120 128 V154" stroke="#c98f69" strokeWidth="2" />
    </>
  ),
  usaha: (
    <>
      <path d="M80 70 V150 M160 70 V150" stroke="#8a6a44" strokeWidth="6" />
      <path d="M72 44 H168 L176 74 H64 Z" fill={C.paper} />
      <path d="M72 44 H88 L82.4 74 H64 Z M104 44 H120 V74 H101 Z M136 44 H152 L157.6 74 H139 Z" fill={C.leaf} />
      <path d="M64 74 a9.3 9 0 0 0 18.6 0 Z M101.2 74 a9.4 9 0 0 0 18.8 0 Z M138.6 74 a9.4 9 0 0 0 18.8 0 Z" fill={C.leaf} />
      <path d="M82.6 74 a9.3 9 0 0 0 18.6 0 Z M120 74 a9.3 9 0 0 0 18.6 0 Z M157.4 74 a9.3 9 0 0 0 18.6 0 Z" fill={C.paper} />
      <rect x="72" y="114" width="96" height="40" rx="3" fill={C.forest} /><rect x="66" y="106" width="108" height="10" rx="3" fill="#8a6a44" />
      <path d="M90 92 H106 V103 a3 3 0 0 1 -3 3 H93 a3 3 0 0 1 -3 -3 Z" fill={C.gold} /><rect x="88" y="87" width="20" height="6" rx="2" fill={C.paper} />
      <circle cx="130" cy="100" r="6.5" fill={C.clay} /><circle cx="143" cy="100" r="6.5" fill={C.clay} /><circle cx="136.5" cy="90" r="6.5" fill="#d9674e" />
      <path d="M120 145 C108 137 110 126 120 124 C130 126 132 137 120 145 Z" fill={C.mint} />
    </>
  )
};

export type JenisKeunggulan = keyof typeof GAMBAR;

export const GambarKeunggulan = ({ jenis }: { jenis: JenisKeunggulan }) => (
  <svg viewBox="0 0 240 164" className="mx-auto block w-full max-w-72" aria-hidden="true">
    <path d="M40 154 V86 C40 54 86 46 120 8 C154 46 200 54 200 86 V154 Z" fill="#dcefe5" />
    {GAMBAR[jenis]}
    <path d="M24 154 H216" stroke={C.mint} strokeWidth="4" strokeLinecap="round" />
  </svg>
);
