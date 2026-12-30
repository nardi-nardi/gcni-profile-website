'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { formatDate } from '../data/newsData';
import { useData } from '../services/dataStore';
import type { News } from '../types';
import { showFallback } from '../utils/showFallback';
import { JudulBagian, Muncul, tombolUtama } from './Bagian';
import { GambarBenda } from './BendaArt';

/** Papan mading beratap, sama seperti yang ada di gambar bagian atas halaman Berita. */
export const PapanBerita = ({ children }: { children: ReactNode }) => (
  <div>
    <svg viewBox="0 0 1200 64" preserveAspectRatio="none" className="relative z-10 -mx-2 -mb-1 block h-9 w-[calc(100%+1rem)] md:-mx-6 md:h-14 md:w-[calc(100%+3rem)]" aria-hidden="true">
      <path d="M0 64 L64 0 H1136 L1200 64 Z" fill="#c4523a" /><path d="M22 42 H1178 M44 20 H1156" stroke="#8f3826" strokeWidth="3" opacity=".6" />
    </svg>
    <div className="rounded-b-lg border-8 border-t-0 border-[#8a6a44] bg-[#f3e6c8] px-4 pt-10 pb-10 shadow-xl md:border-[14px] md:border-t-0 md:px-8 md:pt-12">{children}</div>
  </div>
);

/** Berita sebagai kertas foto yang dipaku. Foto dipotong persegi supaya pinggiran buram di file fotonya tidak ikut. */
export const KartuBerita = ({ news }: { news: News }) => (
  <Link href={`/artikel/${news.id}`} className="group relative block h-full rounded-sm bg-[#fffdf7] p-3 shadow-md transition duration-300 odd:-rotate-1 even:rotate-1 hover:rotate-0 hover:shadow-xl">
    <span aria-hidden="true" className="absolute -top-2 left-1/2 z-10 size-5 -translate-x-1/2 rounded-full bg-[#c4523a] shadow-md after:absolute after:top-1 after:left-1 after:size-1.5 after:rounded-full after:bg-white/60" />
    <div className="relative aspect-square overflow-hidden rounded-sm bg-[#e3f1ea]">
      <img src={news.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" onError={showFallback} />
      <div className="absolute inset-0 hidden items-center justify-center"><GambarBenda jenis="koran" className="w-full" /></div>
    </div>
    <div className="px-1.5 pt-4 pb-2">
      <p className="mb-2 text-sm text-gray-600">{news.category}, {formatDate(news.date)}</p>
      <h3 className="mb-2 line-clamp-2 text-xl font-bold text-gray-900 group-hover:text-emerald-700">{news.title}</h3>
      <p className="line-clamp-3 text-gray-600">{news.excerpt}</p>
    </div>
  </Link>
);

export const KartuBeritaKosong = () => (
  <div role="status" aria-label="Memuat berita" className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
    {[0, 1, 2].map((item) => <div key={item} className="h-96 rounded-xl bg-gray-100" />)}
  </div>
);

const NewsSection = ({ news: initial }: { news?: News[] }) => {
  const { status, data: allNews = [] } = useData('news', initial);
  const pinnedNews = allNews.filter((news) => news.isPinned).slice(0, 3);

  if (status !== 'loading' && pinnedNews.length === 0) return null;

  return (
    <section className="bg-white py-16">
      <Muncul className="container mx-auto max-w-6xl px-4">
        <JudulBagian title="Kabar dari Pondok" />
        {status === 'loading' ? (
          <KartuBeritaKosong />
        ) : (
          <div className="flex flex-wrap justify-center gap-6">
            {pinnedNews.map((news) => <div key={news.id} className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"><KartuBerita news={news} /></div>)}
          </div>
        )}
        <div className="mt-10 text-center">
          <Link href="/berita" className={tombolUtama}>Lihat Semua Berita</Link>
        </div>
      </Muncul>
    </section>
  );
};

export default NewsSection;
