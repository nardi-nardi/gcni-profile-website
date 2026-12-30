import type { ReactNode } from 'react';

// Satu set: kotak 24, garis 1.8, satu bidang tipis sebagai isian
const isian = { fill: 'currentColor', fillOpacity: 0.16 };

const GAMBAR = {
  beranda: <><path {...isian} d="M5 10.5V20h14v-9.5" /><path d="M3 12 12 4l9 8" /><path d="M10 20v-5a2 2 0 0 1 4 0v5" /></>,
  surat: <><path {...isian} d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h4" /></>,
  ustadz: <><path {...isian} d="M6 10c0-5 2-6.5 6-6.5s6 1.5 6 6.5z" /><path d="M6.5 10v3a5.5 5.5 0 0 0 11 0v-3M9 18.5 12 21l3-2.5" /></>,
  gerbang: <><path {...isian} d="M4 21V9h4v12M16 21V9h4v12" /><path d="M8 13c0-3 1.5-5 4-6.5 2.5 1.5 4 3.5 4 6.5M12 6.5V3M2.5 21h19" /></>,
  pondok: <><path {...isian} d="M4 11h16v10H4z" /><path d="M2.5 11 12 4l9.5 7M10 21v-4a2 2 0 0 1 4 0v4" /></>,
  santri: <><circle {...isian} cx="12" cy="8.5" r="4" /><path d="M8 7c.5-3 2-4 4-4s3.5 1 4 4M4.5 21c.5-5 3.5-7 7.5-7s7 2 7.5 7" /></>,
  akun: <><circle {...isian} cx="9" cy="8" r="3.5" /><path d="M2.5 20c.5-4.5 3-6.5 6.5-6.5s6 2 6.5 6.5M15.5 4.8a3.5 3.5 0 0 1 0 6.4M18 14.2c2 1 3.2 2.8 3.5 5.8" /></>,
  halaqah: <><circle cx="12" cy="12" r="8" strokeDasharray="0.01 6.273" strokeWidth="3.6" strokeLinecap="round" /><circle {...isian} cx="12" cy="12" r="2.5" /></>,
  keluarAkun: <><path {...isian} d="M4 4h9v16H4z" /><path d="M10 12h11M17.5 8.5 21 12l-3.5 3.5" /></>,
  situs: <><circle {...isian} cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3.5 15 0 18-3.5-3-3-15 0-18" /></>,

  hadir: <><circle {...isian} cx="12" cy="12" r="9" /><path d="m8 12.5 2.8 2.8L16.5 9" /></>,
  izin: <><path {...isian} d="M3 6h18v13H3z" /><path d="m3 7 9 6.5L21 7" /></>,
  sakit: <><path {...isian} d="M10 13.5V5a2 2 0 0 1 4 0v8.5a4.2 4.2 0 1 1-4 0z" /><path d="M12 9v8M17 6h2.5M17 9.5h2.5" /></>,
  alpa: <><circle {...isian} cx="12" cy="12" r="9" /><path d="m9 9 6 6M15 9l-6 6" /></>,
  pulang: <><path {...isian} d="M5 8.5h14V20H5z" /><path d="M9 8.5V6a3 3 0 0 1 6 0v2.5M5 13.5h14M12 12v3" /></>,
  keluar: <><circle {...isian} cx="13" cy="4.5" r="2" /><path d="m8 21 3-6-2.5-3 1.5-4.5 3.5.5 2 3.5 3 1M11 15l3.5 2 1 4M10 7.5 6.5 9.5 6 13" /></>,

  baru: <><path {...isian} d="M12 6.5C10 5 7 4.5 3 5v13c4-.5 7 0 9 1.5z" /><path d="M12 6.5C14 5 17 4.5 21 5v6M12 6.5v13M18 14v7M14.5 17.5h7" /></>,
  murojaah: <><path {...isian} d="M8.5 9c1.5-.3 2.7 0 3.5.8.8-.8 2-1.1 3.5-.8v6c-1.5-.3-2.7 0-3.5.8-.8-.8-2-1.1-3.5-.8z" /><path d="M20.5 12a8.5 8.5 0 1 1-2.7-6.2M18.5 2.5v3.7h-3.7" /></>,
  lancar: <path {...isian} d="m12 3 2.7 5.8 6.3.8-4.6 4.3 1.2 6.3L12 17.1l-5.6 3.1 1.2-6.3L3 9.6l6.3-.8z" />,
  cukup: <><circle {...isian} cx="12" cy="12" r="9" /><path d="M8 13.5c1.3-1.3 2.7-1.3 4 0s2.7 1.3 4 0M9 8.8v.2M15 8.8v.2" /></>,
  ulang: <><path {...isian} d="M12 8.5a4 4 0 1 1-.1 0z" /><path d="M4 12a8 8 0 1 0 2.6-5.9M6.5 2.5v3.8h3.8" /></>,

  prestasi: <><path {...isian} d="M7 4h10v6a5 5 0 0 1-10 0z" /><path d="M7 6H3.5c0 3 1.2 4.5 3.8 4.8M17 6h3.5c0 3-1.2 4.5-3.8 4.8M12 15v3.5M8 21h8l-1.5-2.5h-5z" /></>,
  pelanggaran: <><path {...isian} d="M12 3.5 22 20.5H2z" /><path d="M12 10v5M12 17.7v.1" /></>,
  kesehatan: <><path {...isian} d="M12 20.5C6 16.5 3 13 3 9a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1c0 4-3 7.5-9 11.5z" /><path d="M12 10v6M9 13h6" /></>,

  bayar: <><path {...isian} d="M3 7h18v13H3z" /><path d="M3 7l12-3.5V7M21 11.5h-5a2 2 0 0 0 0 4h5" /></>,
  nilai: <><path {...isian} d="M4 4h16v16H4z" /><path d="M8 16.5v-3M12 16.5v-9M16 16.5v-6" /></>,
  rapor: <><path {...isian} d="M5 3h14v18H5z" /><path d="M8.5 3v18M12 8h4M12 12h4M12 16h2" /></>,
  cetak: <><path {...isian} d="M4 9h16v8H4z" /><path d="M7 9V3.5h10V9M7 14h10v6.5H7z" /></>,
  salin: <><path {...isian} d="M8.5 8.5H20V20H8.5z" /><path d="M5.5 15.5H4V4h11.5v1.5" /></>,

  jam: <><circle {...isian} cx="12" cy="12" r="9" /><path d="M12 7v5.2l3.5 2" /></>,
  kalender: <><path {...isian} d="M4 6h16v14H4z" /><path d="M4 10.5h16M8 3.5V7M16 3.5V7" /></>,
  jemput: <><path {...isian} d="M3 11h18v6.5H3z" /><path d="m5 11 2-5h10l2 5M7 14.2h.1M17 14.2h.1M5.5 17.5V20M18.5 17.5V20" /></>,
  centang: <path d="m5 12.5 4.5 4.5L19 7.5" strokeWidth="2.6" />,
  silang: <path d="M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5" strokeWidth="2.6" />,
  tambah: <path d="M12 5v14M5 12h14" strokeWidth="2.4" />,
  panah: <path d="M5 12h14M13.5 6.5 19 12l-5.5 5.5" />,
  lanjut: <path d="m9 5 7 7-7 7" strokeWidth="2.2" />,
  cari: <><circle {...isian} cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></>,
  pensil: <><path {...isian} d="m4 20 1-4.5L16 4.5l3.5 3.5L8.5 19z" /><path d="M13.5 7 17 10.5" /></>,
  hapus: <><path {...isian} d="M6 7h12l-1 14H7z" /><path d="M4 7h16M9.5 7V4h5v3M10 11v6M14 11v6" /></>,
  bagikan: <><path {...isian} d="M2.5 12C5 7.5 8 5.5 12 5.5s7 2 9.5 6.5c-2.5 4.5-5.5 6.5-9.5 6.5S5 16.5 2.5 12z" /><circle cx="12" cy="12" r="3" /></>,
  rahasia: <><path {...isian} d="M5 11h14v9.5H5z" /><path d="M8 11V8a4 4 0 0 1 8 0v3M12 14.5v2.5" /></>
} satisfies Record<string, ReactNode>;

export type NamaIkon = keyof typeof GAMBAR;

export const Ikon = ({ nama, className = 'h-6 w-6' }: { nama: NamaIkon; className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {GAMBAR[nama]}
  </svg>
);
