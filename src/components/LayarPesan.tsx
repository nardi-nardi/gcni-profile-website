import type { ReactNode } from 'react';

export const tombolPesan = 'inline-flex min-h-12 items-center justify-center rounded-xl bg-emerald-700 px-6 font-semibold text-white hover:bg-emerald-800';
export const tombolPesanLain = 'inline-flex min-h-12 items-center justify-center rounded-xl border border-gray-300 bg-white px-6 font-semibold text-gray-800 hover:bg-gray-100';

const gambar = {
  // Kompas: alamat yang dicari tidak ada
  hilang: <><circle cx="48" cy="48" r="34" /><path d="m60 36-8 16-16 8 8-16z" /></>,
  // Sambungan putus
  gagal: <><path d="M28 62h-2a16 16 0 0 1-1-32 22 22 0 0 1 42-4 17 17 0 0 1 8 32" /><path d="M40 58l16 16M56 58 40 74" /></>
};

/** Satu pesan memenuhi layar: halaman tidak ditemukan atau terjadi kesalahan. */
const LayarPesan = ({ jenis, judul, teks, children }: { jenis: keyof typeof gambar; judul: string; teks: string; children: ReactNode }) => (
  <div role={jenis === 'gagal' ? 'alert' : undefined} className="flex min-h-svh w-full flex-col items-center justify-center gap-5 bg-gray-50 px-6 py-24 text-center">
    <span className="flex size-40 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
      <svg viewBox="0 0 96 96" aria-hidden="true" className="size-24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">{gambar[jenis]}</svg>
    </span>
    <h1 className="text-3xl font-bold text-balance text-gray-900 md:text-4xl">{judul}</h1>
    <p className="max-w-md text-lg text-gray-600">{teks}</p>
    <div className="mt-2 flex flex-wrap justify-center gap-3">{children}</div>
  </div>
);

export default LayarPesan;
