'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useData } from '../services/dataStore';
import type { Poster } from '../types';
import { Panah, Silang } from './Bagian';

const tombolGeser = 'flex size-11 items-center justify-center rounded-full bg-[#e3f1ea] text-emerald-800 transition-colors hover:bg-emerald-100';

const PosterSlideshow = ({ posters: initial }: { posters?: Poster[] }) => {
  const { status, data: posters = [] } = useData('posters', initial);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState<Poster | null>(null);
  const total = posters.length;
  const poster = posters[currentIndex];

  // Kunci gulir dan tutup dengan Esc selama gambar penuh terbuka
  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setFullscreen(null);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [fullscreen]);

  // Ganti poster tiap 5 detik
  useEffect(() => {
    if (total < 2 || fullscreen) return;
    const timer = setInterval(() => setCurrentIndex((i) => (i + 1) % total), 5000);
    return () => clearInterval(timer);
  }, [total, fullscreen]);

  if (status === 'loading') {
    return <div role="status" aria-label="Memuat poster" className="mx-auto aspect-video w-full max-w-5xl rounded-xl bg-gray-200 md:aspect-21/9" />;
  }

  if (!poster) {
    return <p className="mx-auto max-w-5xl rounded-xl bg-[#e3f1ea] py-16 text-center text-lg text-gray-700">Belum ada pengumuman baru</p>;
  }

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="overflow-hidden rounded-xl bg-white shadow-lg">
        <div className="relative aspect-video bg-emerald-900 md:aspect-21/9">
          <AnimatePresence initial={false}>
            <motion.button
              key={poster.id}
              type="button"
              onClick={() => setFullscreen(poster)}
              aria-label={`Lihat ukuran penuh: ${poster.title}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 block h-full w-full"
            >
              <img src={poster.imageUrl} alt="" className="h-full w-full object-cover" />
            </motion.button>
          </AnimatePresence>
        </div>

        <div className="flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between md:gap-10 md:px-8 md:py-6">
          {/* Semua keterangan ditumpuk di satu tempat supaya tingginya tidak berubah saat poster berganti */}
          <div className="grid flex-1">
            {posters.map((item, i) => (
              <div key={item.id} className={`col-start-1 row-start-1 md:self-center transition-opacity duration-500 ${i === currentIndex ? '' : 'invisible opacity-0'}`}>
                <h3 className="text-xl font-bold text-gray-900 md:text-2xl">{item.title}</h3>
                {item.description && <p className="mt-1 line-clamp-4 text-gray-600">{item.description}</p>}
              </div>
            ))}
          </div>

          {total > 1 && (
            <div className="flex shrink-0 items-center justify-between gap-2">
              <button type="button" onClick={() => setCurrentIndex((currentIndex + total - 1) % total)} aria-label="Poster sebelumnya" className={tombolGeser}>
                <Panah arah="kiri" />
              </button>
              <div className="flex">
                {posters.map((item, i) => (
                  <button key={item.id} type="button" onClick={() => setCurrentIndex(i)} aria-label={`Poster ${i + 1}`} aria-current={i === currentIndex} className="px-1 py-3">
                    <span className={`block h-2.5 rounded-full transition-all ${i === currentIndex ? 'w-7 bg-emerald-700' : 'w-2.5 bg-gray-300'}`} />
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => setCurrentIndex((currentIndex + 1) % total)} aria-label="Poster berikutnya" className={tombolGeser}>
                <Panah arah="kanan" />
              </button>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {fullscreen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={fullscreen.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-black/95 px-4 py-16"
            onClick={() => setFullscreen(null)}
          >
            <button type="button" autoFocus onClick={() => setFullscreen(null)} aria-label="Tutup" className="fixed top-3 right-3 z-10 flex size-11 items-center justify-center rounded-full bg-white text-gray-900">
              <Silang />
            </button>
            <div className="mx-auto max-w-3xl" onClick={(e) => e.stopPropagation()}>
              <img src={fullscreen.imageUrl} alt={fullscreen.title} className="mx-auto max-h-[70vh] rounded-lg object-contain" />
              <h3 className="mt-6 text-xl font-bold text-white md:text-2xl">{fullscreen.title}</h3>
              {fullscreen.description && <p className="mt-2 leading-relaxed whitespace-pre-wrap text-gray-200">{fullscreen.description}</p>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PosterSlideshow;
