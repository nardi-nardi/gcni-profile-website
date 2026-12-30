'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useData } from '../services/dataStore';
import type { Poster } from '../types';
import { Panah, Silang } from './Bagian';

const tombolGeser = 'absolute top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-emerald-800 shadow-lg transition-colors hover:bg-emerald-50';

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
      <div className="relative aspect-video overflow-hidden rounded-xl bg-emerald-900 shadow-lg md:aspect-21/9">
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
            className="absolute inset-0 block h-full w-full text-left"
          >
            <img src={poster.imageUrl} alt="" className="h-full w-full object-cover" />
            <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 to-transparent px-6 pt-20 pb-5 text-white md:px-20">
              <span className="line-clamp-2 text-xl font-bold md:text-3xl">{poster.title}</span>
              {poster.description && <span className="mt-1 line-clamp-1 text-gray-100">{poster.description}</span>}
            </span>
          </motion.button>
        </AnimatePresence>

        {total > 1 && (
          <>
            <button type="button" onClick={() => setCurrentIndex((currentIndex + total - 1) % total)} aria-label="Poster sebelumnya" className={`${tombolGeser} left-3`}>
              <Panah arah="kiri" />
            </button>
            <button type="button" onClick={() => setCurrentIndex((currentIndex + 1) % total)} aria-label="Poster berikutnya" className={`${tombolGeser} right-3`}>
              <Panah arah="kanan" />
            </button>
          </>
        )}
      </div>

      {total > 1 && (
        <div className="mt-4 flex justify-center">
          {posters.map((item, i) => (
            <button key={item.id} type="button" onClick={() => setCurrentIndex(i)} aria-label={`Poster ${i + 1}`} aria-current={i === currentIndex} className="p-2">
              <span className={`block h-3 rounded-full transition-all ${i === currentIndex ? 'w-8 bg-emerald-700' : 'w-3 bg-gray-300'}`} />
            </button>
          ))}
        </div>
      )}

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
