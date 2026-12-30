'use client';

import Link from 'next/link';
import { formatDate } from '../data/newsData';
import { useData } from '../services/dataStore';
import type { News } from '../types';
import { showFallback } from '../utils/showFallback';
import { JudulBagian, Muncul, tombolUtama } from './Bagian';
import { GambarBenda } from './BendaArt';

/** Foto dipotong persegi supaya pinggiran buram di file fotonya tidak ikut. */
export const KartuBerita = ({ news }: { news: News }) => (
  <Link href={`/artikel/${news.id}`} className="group block h-full overflow-hidden rounded-xl bg-white shadow-lg transition-shadow hover:shadow-xl">
    <div className="relative aspect-square overflow-hidden bg-[#e3f1ea]">
      <img src={news.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" onError={showFallback} />
      <div className="absolute inset-0 hidden items-center justify-center"><GambarBenda jenis="koran" className="w-full" /></div>
    </div>
    <div className="p-5">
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
