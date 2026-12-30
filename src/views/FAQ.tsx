'use client';

import { useState } from 'react';
import { Ajakan, Hero, Saringan, tombolUtama } from '../components/Bagian';
import { SerambiTanya } from '../components/PemandanganArt';
import { getWhatsAppLink } from '../data/contactData';
import { categories, faqData, searchFaq } from '../data/faqData';

const FAQ = () => {
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');

  const found = search.trim() ? searchFaq(search.trim()) : faqData.filter((faq) => category === 'all' || faq.category === category);
  const groups = categories
    .map(({ value, label }) => ({ value, label, items: found.filter((faq) => faq.category === value) }))
    .filter((group) => group.items.length > 0);

  const chooseCategory = (value: string) => {
    setCategory(value);
    setSearch('');
  };

  return (
    <div className="min-h-screen">
      <Hero title="Tanya Jawab">
        <SerambiTanya />
      </Hero>

      <section className="bg-linear-to-b from-[#e4f3ea] to-white to-60% py-12">
        <div className="container mx-auto max-w-3xl px-4">
          <label htmlFor="cari" className="mb-2 block font-semibold text-gray-900">Cari pertanyaan</label>
          <input
            id="cari"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Contoh: biaya asrama"
            className="mb-8 w-full rounded-xl border-2 border-gray-300 px-5 py-3.5 text-gray-900 focus:border-emerald-600 focus:outline-hidden"
          />

          <Saringan label="Pilih topik" items={categories} active={search ? '' : category} onChange={chooseCategory} />

          {search && <p role="status" className="mb-6 text-gray-600">{found.length} jawaban untuk "{search}"</p>}

          {groups.length === 0 && (
            <div className="py-10 text-center">
              <p className="mb-6 text-lg text-gray-700">Pertanyaan itu belum ada di sini.</p>
              <button type="button" onClick={() => chooseCategory('all')} className={tombolUtama}>Lihat Semua Pertanyaan</button>
            </div>
          )}

          <div className="space-y-12">
            {groups.map((group) => (
              <div key={group.value}>
                <h2 className="mb-2 text-2xl font-bold text-emerald-800">{group.label}</h2>
                <div className="divide-y divide-gray-200 border-y border-gray-200">
                  {group.items.map((faq) => (
                    <details key={faq.id} name="faq" className="group">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold text-gray-900 hover:text-emerald-700 [&::-webkit-details-marker]:hidden">
                        {faq.question}
                        <span aria-hidden="true" className="relative size-4 shrink-0 before:absolute before:inset-x-0 before:top-1/2 before:h-0.5 before:-translate-y-1/2 before:bg-emerald-700 after:absolute after:inset-y-0 after:left-1/2 after:w-0.5 after:-translate-x-1/2 after:bg-emerald-700 group-open:after:hidden" />
                      </summary>
                      <div className="space-y-1.5 pb-5 text-gray-700">
                        {faq.answer.split('<br>').map((line) => line.trim()).filter(Boolean).map((line) => (
                          <p key={line} className={/^(•|\d+\.)/.test(line) ? 'pl-5 -indent-4' : ''} dangerouslySetInnerHTML={{ __html: line }} />
                        ))}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Ajakan
        title="Masih Ada Pertanyaan?"
        links={[{ label: 'Chat WhatsApp', href: getWhatsAppLink() }, { label: 'Halaman Kontak', href: '/kontak' }]}
      />
    </div>
  );
};

export default FAQ;
