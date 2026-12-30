'use client';

import Link from 'next/link';
import { useState } from 'react';
import { tombolUtama } from '../components/Bagian';
import { KartuBerita } from '../components/NewsSection';
import PageLoader from '../components/PageLoader';
import { formatDate } from '../data/newsData';
import { SITE_URL } from '../data/site';
import { useData } from '../services/dataStore';
import type { News } from '../types';

const tombolBagikan = 'inline-flex min-h-11 items-center rounded-lg border border-gray-300 px-5 font-semibold text-gray-800 transition-colors hover:bg-gray-100';

const Artikel = ({ id, news: initial }: { id: string; news?: News[] }) => {
  const { status, data: allNews = [] } = useData('news', initial);
  const [copied, setCopied] = useState(false);
  const article = allNews.find((news) => news.id === id);
  const relatedArticles = article
    ? allNews.filter((news) => news.category === article.category && news.id !== id).slice(0, 3)
    : [];
  const url = `${SITE_URL}/artikel/${id}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      window.prompt('Salin link ini:', url);
    }
  };

  if (status === 'loading') return <PageLoader text="Memuat artikel…" />;

  if (!article) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4 text-center">
        <div>
          <p className="mb-6 text-lg text-gray-800">{status === 'error' ? 'Artikel gagal dimuat. Periksa koneksi internet.' : 'Artikel tidak ditemukan'}</p>
          <Link href="/berita" className={tombolUtama}>Kembali ke Berita</Link>
        </div>
      </div>
    );
  }

  const shareUrl = encodeURIComponent(url);
  const shareTitle = encodeURIComponent(article.title);

  return (
    <div className="min-h-screen bg-gray-50">
      <section data-hero className="bg-linear-to-b from-[#075343] to-[#1b8063] pt-28 pb-32 text-white md:pt-32 md:pb-44">
        <div className="container mx-auto max-w-4xl px-4">
          <Link href="/berita" className="text-emerald-50 underline underline-offset-4 hover:text-white">Semua berita</Link>
          <h1 className="mt-4 text-3xl font-bold text-balance md:text-4xl">{article.title}</h1>
          <p className="mt-3 text-emerald-50">{[article.category, formatDate(article.date), article.author].filter(Boolean).join(', ')}</p>
        </div>
      </section>

      <section className="pb-16">
        <div className="container mx-auto -mt-24 max-w-4xl px-4 md:-mt-36">
          <article className="overflow-hidden rounded-xl bg-white shadow-lg">
            <img src={article.image} alt="" className="h-60 w-full object-cover md:h-[26rem]" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
            <div className="p-5 md:p-10">
              <div className="article-content" dangerouslySetInnerHTML={{ __html: article.content }} />

              {article.tags?.length > 0 && <p className="mt-10 text-gray-600">Topik: {article.tags.join(', ')}</p>}

              <div className="mt-8 border-t border-gray-200 pt-6">
                <h2 className="mb-3 text-lg font-bold text-gray-900">Bagikan berita ini</h2>
                <div className="flex flex-wrap gap-3">
                  <a href={`https://wa.me/?text=${shareTitle}%20${shareUrl}`} target="_blank" rel="noopener noreferrer" className={tombolBagikan}>WhatsApp</a>
                  <a href={`https://t.me/share/url?url=${shareUrl}&text=${shareTitle}`} target="_blank" rel="noopener noreferrer" className={tombolBagikan}>Telegram</a>
                  <button type="button" onClick={copyLink} aria-live="polite" className={tombolBagikan}>{copied ? 'Link tersalin' : 'Salin link'}</button>
                </div>
              </div>
            </div>
          </article>
        </div>

        {relatedArticles.length > 0 && (
          <div className="container mx-auto mt-14 max-w-6xl px-4">
            <h2 className="mb-6 text-2xl font-bold text-gray-900 md:text-3xl">Berita lainnya</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedArticles.map((news) => <KartuBerita key={news.id} news={news} />)}
            </div>
          </div>
        )}

        <div className="mt-12 text-center">
          <Link href="/berita" className={tombolUtama}>Kembali ke Berita</Link>
        </div>
      </section>
    </div>
  );
};

export default Artikel;
