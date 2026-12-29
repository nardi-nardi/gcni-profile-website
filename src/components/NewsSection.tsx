'use client';

import Link from 'next/link';
import { showFallback } from '../utils/showFallback';
import { motion } from 'framer-motion';
import { useData } from '../services/dataStore';
import type { News } from '../types';
import { categoryStyle, formatDate } from '../data/newsData';

const NewsSection = ({ news: initial }: { news?: News[] }) => {
  const { status, data: allNews = [] } = useData('news', initial);
  const pinnedNews = allNews.filter((news) => news.isPinned).slice(0, 3);

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" as const }
    }
  };

  // Don't render section if no pinned news
  if (status !== 'loading' && pinnedNews.length === 0) {
    return null;
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            <span className="gradient-text">Berita Terkini</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Update terbaru kegiatan dan informasi seputar Yayasan GCNI
          </p>
        </motion.div>

        {/* Loading State */}
        {status === 'loading' && (
          <div role="status" aria-label="Memuat berita" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[0, 1, 2].map((item) => <div key={item} className="h-96 rounded-xl bg-gray-100" />)}
          </div>
        )}

        {/* News Grid */}
        {pinnedNews.length > 0 && (
          <>
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={staggerContainer}
            >
              {pinnedNews.map((news, index) => (
                <Link
                  key={news.id}
                  href={`/artikel/${news.id}`}
                  className="block"
                >
                  <motion.article
                    className="bg-white rounded-xl shadow-lg overflow-hidden hover-lift cursor-pointer h-full"
                    variants={scaleIn}
                    whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.3 } }}
                  >
                    <div className={`h-48 bg-linear-to-r ${categoryStyle(news.category).gradient} flex items-center justify-center relative overflow-hidden`}>
                      <img
                        src={news.image}
                        alt={news.title}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                        onError={showFallback}
                      />
                      <div className={`absolute inset-0 bg-linear-to-r ${categoryStyle(news.category).gradient} hidden items-center justify-center`}>
                        <i className="fas fa-newspaper text-6xl text-white"></i>
                      </div>
                      {/* Pin Badge */}
                      <div className="absolute top-3 right-3 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold shadow-lg flex items-center gap-1">
                        <i className="fas fa-thumbtack"></i>
                        Pinned
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center text-sm text-gray-500 mb-3">
                        <i className="fas fa-calendar mr-2"></i>
                        <span>{formatDate(news.date)}</span>
                        <span className="mx-2">•</span>
                        <span className={`${categoryStyle(news.category).badge} px-2 py-1 rounded-full text-xs`}>
                          {news.category}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                        {news.title}
                      </h3>
                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {news.excerpt}
                      </p>
                      <div className={`inline-flex items-center ${categoryStyle(news.category).link} font-semibold group`}>
                        <i className="fas fa-arrow-right mr-2 group-hover:translate-x-1 transition-transform"></i>
                        Baca Selengkapnya
                      </div>
                    </div>
                  </motion.article>
                </Link>
              ))}
            </motion.div>

            {/* View All Button */}
            <motion.div 
              className="text-center mt-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Link
                href="/berita"
                className="inline-flex items-center bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <i className="fas fa-newspaper mr-2"></i>
                Lihat Semua Berita
              </Link>
            </motion.div>
          </>
        )}
      </div>
    </section>
  );
};

export default NewsSection;
