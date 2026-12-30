'use client';

import { useState } from 'react';
import { Ajakan, Hero, Saringan, tombolUtama } from '../components/Bagian';
import { KartuBerita, KartuBeritaKosong, PapanBerita } from '../components/NewsSection';
import { PapanMading } from '../components/PemandanganArt';
import contactData from '../data/contactData';
import { useData } from '../services/dataStore';
import type { News } from '../types';

const Berita = ({ news: initial }: { news?: News[] }) => {
  const [filter, setFilter] = useState('Semua');
  const { status, data: allNews = [], retry } = useData('news', initial);

  // Hanya kategori yang ada beritanya
  const categories = ['Semua', ...new Set(allNews.map((news) => news.category).filter(Boolean))];
  const filteredNews = filter === 'Semua' ? allNews : allNews.filter((news) => news.category === filter);

  return (
    <div className="min-h-screen">
      <Hero title="Berita Pondok">
        <PapanMading />
      </Hero>

      <section className="bg-linear-to-b from-[#e4f3ea] to-white to-60% pt-10 pb-16">
        <div className="container mx-auto max-w-6xl px-4">
          {categories.length > 2 && (
            <Saringan label="Pilih kategori berita" items={categories.map((name) => ({ value: name, label: name }))} active={filter} onChange={setFilter} />
          )}

          {status === 'loading' && <KartuBeritaKosong />}

          {status === 'error' && (
            <div className="py-12 text-center">
              <p className="mb-4 text-lg text-red-700">Gagal memuat berita. Periksa koneksi internet.</p>
              <button type="button" onClick={retry} className={tombolUtama}>Coba Lagi</button>
            </div>
          )}

          {status === 'ready' && filteredNews.length === 0 && <p className="py-12 text-center text-lg text-gray-600">Belum ada berita</p>}

          {status === 'ready' && filteredNews.length > 0 && (
            <PapanBerita>
              <div className="grid grid-cols-1 gap-x-7 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
                {filteredNews.map((news) => <KartuBerita key={news.id} news={news} />)}
              </div>
            </PapanBerita>
          )}
        </div>
      </section>

      <Ajakan
        title="Ikuti Kegiatan Santri"
        links={[{ label: 'Lihat Instagram', href: contactData.social.instagram.url }, { label: 'Tonton Video', href: '/gallery' }]}
      />
    </div>
  );
};

export default Berita;
