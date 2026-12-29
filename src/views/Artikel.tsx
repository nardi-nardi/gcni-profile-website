'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useData } from '../services/dataStore';
import { formatDate } from '../data/newsData';
import { SITE_URL } from '../data/site';
import type { News } from '../types';
import { showFallback } from '../utils/showFallback';
import PageLoader from '../components/PageLoader';

const Artikel = ({ id, news: initial }: { id: string; news?: News[] }) => {
  const { status, data: allNews = [] } = useData('news', initial);
  const article = allNews.find((news) => news.id === id);
  const relatedArticles = article
    ? allNews.filter((news) => news.category === article.category && news.id !== id).slice(0, 3)
    : [];
  const url = `${SITE_URL}/artikel/${id}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(url);
    alert('Link berhasil disalin!');
  };

  if (status === 'loading') return <PageLoader text="Memuat artikel…" />;

  // Error State
  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <i className="fas fa-exclamation-triangle text-6xl text-red-400 mb-4"></i>
          <p className="text-red-600 text-lg mb-4">{status === 'error' ? 'Artikel gagal dimuat. Periksa koneksi internet.' : 'Artikel tidak ditemukan'}</p>
          <Link
            href="/berita"
            className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors inline-block"
          >
            <motion.i 
              className="fas fa-arrow-left mr-2"
              animate={{ x: [-2, 0] }}
              transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
            ></motion.i>
            Kembali ke Berita
          </Link>
        </div>
      </div>
    );
  }

  const shareUrl = encodeURIComponent(url);
  const shareTitle = encodeURIComponent(article.title);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Article Header */}
      <section className="pt-32 pb-12 bg-linear-to-r from-teal-600 to-teal-800">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto text-center">
            {/* Breadcrumb */}
            <div className="flex items-center justify-center text-white/80 mb-6">
              <Link href="/" className="hover:text-white">Beranda</Link>
              <i className="fas fa-chevron-right mx-2 text-sm"></i>
              <Link href="/berita" className="hover:text-white">Berita</Link>
              <i className="fas fa-chevron-right mx-2 text-sm"></i>
              <span className="text-white">Artikel</span>
            </div>
            
            {/* Category Badge */}
            <div className="inline-block bg-white/20 backdrop-blur-xs text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
              {article.category}
            </div>
            
            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 px-4">
              {article.title}
            </h1>
            
            {/* Meta Info */}
            <div className="flex items-center justify-center text-white/90 space-x-4 md:space-x-6 text-sm">
              <div className="flex items-center">
                <i className="far fa-calendar mr-2"></i>
                <span>{formatDate(article.date)}</span>
              </div>
              <div className="flex items-center">
                <i className="far fa-user mr-2"></i>
                <span>{article.author}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Featured Image - Landscape Optimized */}
            <div className="mb-8 md:mb-12 rounded-xl md:rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-64 md:h-96 lg:h-[500px] object-cover"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            </div>

            {/* Article Body */}
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10 lg:p-12">
              <div 
                className="article-content"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
              
              {/* Tags */}
              <div className="mt-12 pt-8 border-t">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Tags:</h3>
                <div className="flex flex-wrap gap-2">
                  {article.tags?.map((tag, index) => (
                    <span 
                      key={index}
                      className="inline-block bg-teal-100 text-teal-700 px-4 py-2 rounded-full text-sm font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Share Buttons */}
              <div className="mt-8 pt-8 border-t">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Bagikan Artikel:</h3>
                <div className="flex space-x-4">
                  <a
                    href={`https://wa.me/?text=${shareTitle}%20${shareUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Bagikan ke WhatsApp"
                    className="flex items-center justify-center w-12 h-12 bg-green-500 hover:bg-green-600 text-white rounded-full transition-all hover:scale-110 shadow-lg"
                  >
                    <i className="fab fa-whatsapp text-xl"></i>
                  </a>
                  <a
                    href={`https://t.me/share/url?url=${shareUrl}&text=${shareTitle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Bagikan ke Telegram"
                    className="flex items-center justify-center w-12 h-12 bg-blue-500 hover:bg-blue-600 text-white rounded-full transition-all hover:scale-110 shadow-lg"
                  >
                    <i className="fab fa-telegram text-xl"></i>
                  </a>
                  <button
                    onClick={copyToClipboard}
                    title="Salin Link"
                    className="flex items-center justify-center w-12 h-12 bg-gray-600 hover:bg-gray-700 text-white rounded-full transition-all hover:scale-110 shadow-lg"
                  >
                    <i className="fas fa-link text-xl"></i>
                  </button>
                </div>
              </div>
            </div>

            {/* Related Articles */}
            {relatedArticles.length > 0 && (
              <div className="mt-16">
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Berita Terkait</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {relatedArticles.map((news) => (
                    <Link
                      key={news.id}
                      href={`/artikel/${news.id}`}
                      className="block bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all group"
                    >
                      <div className="h-48 bg-linear-to-r from-teal-400 to-teal-600 relative overflow-hidden">
                        <img
                          src={news.image}
                          alt={news.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          onError={showFallback}
                        />
                        <div className="absolute inset-0 bg-linear-to-r from-teal-400 to-teal-600 hidden items-center justify-center">
                          <i className="fas fa-newspaper text-6xl text-white"></i>
                        </div>
                      </div>
                      <div className="p-6">
                        <span className="inline-block bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-xs font-semibold mb-2">
                          {news.category}
                        </span>
                        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                          {news.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                          {news.excerpt}
                        </p>
                        <div className="flex items-center text-gray-500 text-xs">
                          <i className="far fa-calendar mr-1"></i>
                          <span>{formatDate(news.date)}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Back to News Button */}
            <div className="mt-12 text-center">
              <Link
                href="/berita"
                className="inline-flex items-center bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-lg"
              >
                <i className="fas fa-arrow-left mr-2"></i>
                Kembali ke Berita
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Artikel;
