'use client';

import { useEffect, useState } from 'react';

/** Layar memuat penuh. Kalau lebih dari 12 detik, tawarkan muat ulang supaya tidak macet tanpa jalan keluar. */
const PageLoader = ({ text = 'Memuat halaman…' }: { text?: string }) => {
  const [lama, setLama] = useState(false);
  useEffect(() => {
    const waktu = setTimeout(() => setLama(true), 12000);
    return () => clearTimeout(waktu);
  }, []);

  return (
    <div className="late-loader flex min-h-svh flex-col items-center justify-center gap-6 bg-gray-50 px-6 text-center">
      <span className="relative flex size-32 items-center justify-center">
        <span aria-hidden="true" className="absolute inset-0 animate-spin rounded-full border-4 border-emerald-100 border-t-emerald-700" />
        <img src="/gcni-logo.png" alt="" className="size-24 animate-pulse rounded-full" />
      </span>
      <p role="status" className="text-lg font-semibold text-gray-700">{text}</p>
      {lama && (
        <div className="space-y-3">
          <p className="text-gray-600">Lebih lama dari biasanya. Periksa koneksi internetmu.</p>
          <button type="button" onClick={() => window.location.reload()} className="min-h-12 rounded-xl border border-gray-300 bg-white px-6 font-semibold text-gray-800 hover:bg-gray-100">Muat ulang</button>
        </div>
      )}
    </div>
  );
};

export default PageLoader;
