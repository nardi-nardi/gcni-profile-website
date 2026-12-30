import type { ReactNode } from 'react';

// Satu set: kotak 24, garis 1.8, satu bidang tipis sebagai isian
const isian = { fill: 'currentColor', fillOpacity: 0.16 };

const GAMBAR = {
  berita: <><path {...isian} d="M3 5h14v15H5a2 2 0 0 1-2-2z" /><path d="M17 9h4v9a2 2 0 0 1-4 0M6.5 9h7M6.5 12.5h7M6.5 16h4" /></>,
  pendaftar: <><circle {...isian} cx="9.5" cy="8" r="4" /><path d="M2.5 20.5c.5-4.5 3-6.5 7-6.5s6.5 2 7 6.5M19 7.5v6M16 10.5h6" /></>,
  pesan: <><path {...isian} d="M3 5.5h18v13H3z" /><path d="m3 6.5 9 6.5 9-6.5" /></>,
  video: <><rect {...isian} x="3" y="5" width="18" height="14" rx="2" /><path d="m10 9 5 3-5 3z" /></>,
  poster: <><rect {...isian} x="4" y="3" width="16" height="18" rx="1.5" /><circle cx="9" cy="8.5" r="1.5" /><path d="m4 17 5-4.5 3.5 3 3-2.5 4.5 4" /></>,
  situs: <><circle {...isian} cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3.5 3 3.5 15 0 18-3.5-3-3.5-15 0-18" /></>,
  keluar: <><path {...isian} d="M4 4h9v16H4z" /><path d="M10 12h11M17.5 8.5 21 12l-3.5 3.5" /></>
} satisfies Record<string, ReactNode>;

export type NamaIkonAdmin = keyof typeof GAMBAR;

export const IkonAdmin = ({ nama }: { nama: NamaIkonAdmin }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {GAMBAR[nama]}
  </svg>
);
