// Potongan halaman yang dipakai bersama, supaya semua halaman punya tata letak yang sama
import Link from 'next/link';
import type { ReactNode } from 'react';

export { Muncul } from './Muncul';

interface JudulProps {
  title: string;
  text?: string;
}

/** Bagian atas halaman: hanya gambar. Judul tetap ada untuk pembaca layar dan Google. */
/** `latar` mengganti warna langit bawaan. */
export const Hero = ({ title, latar = 'from-teal-800 to-teal-600', children }: { title: string; latar?: string; children: ReactNode }) => (
  <section data-hero className={`overflow-hidden bg-linear-to-b pt-20 ${latar}`}>
    <h1 className="sr-only">{title}</h1>
    {children}
  </section>
);

export const JudulBagian = ({ title, text }: JudulProps) => (
  <div className="mb-10 text-center">
    <h2 className="text-3xl font-bold text-balance text-gray-900 md:text-4xl">{title}</h2>
    {text && <p className="mx-auto mt-3 max-w-2xl text-lg text-gray-600">{text}</p>}
  </div>
);

/** Pilihan untuk menyaring daftar, misalnya kategori berita. */
export const Saringan = ({ label, items, active, onChange }: { label: string; items: { value: string; label: string }[]; active: string; onChange: (value: string) => void }) => (
  <div role="group" aria-label={label} className="mb-10 flex flex-wrap justify-center gap-2">
    {items.map((item) => (
      <button
        key={item.value}
        type="button"
        aria-pressed={active === item.value}
        onClick={() => onChange(item.value)}
        className={`min-h-11 rounded-lg px-4 font-semibold transition-colors ${active === item.value ? 'bg-teal-700 text-white' : 'bg-[#e3f1ea] text-teal-900 hover:bg-[#cfe6db]'}`}
      >
        {item.label}
      </button>
    ))}
  </div>
);

export const Panah = ({ arah }: { arah: 'kiri' | 'kanan' }) => (
  <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={arah === 'kiri' ? 'M15 5 L8 12 L15 19' : 'M9 5 L16 12 L9 19'} />
  </svg>
);

export const Silang = () => (
  <svg viewBox="0 0 24 24" className="size-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6 L18 18 M18 6 L6 18" />
  </svg>
);

const tombol ='inline-flex min-h-12 items-center justify-center rounded-xl px-7 py-3 font-semibold transition-colors';

export const tombolUtama = `${tombol} bg-teal-700 text-white hover:bg-teal-800`;
export const tombolKuning = `${tombol} bg-yellow-400 text-gray-900 hover:bg-yellow-300`;
export const tombolPutih = `${tombol} bg-white text-teal-800 hover:bg-teal-50`;

/** Ajakan di akhir halaman. Tautan pertama tampil paling menonjol. */
export const Ajakan = ({ title, text, links, latar = 'bg-teal-700' }: JudulProps & { links: { label: string; href: string }[]; latar?: string }) => (
  <section className={`py-16 text-center text-white ${latar}`}>
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold text-balance md:text-4xl">{title}</h2>
      {text && <p className="mx-auto mt-3 max-w-2xl text-lg text-teal-50">{text}</p>}
      <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
        {links.map(({ label, href }, i) => {
          const className = i === 0 ? tombolKuning : tombolPutih;
          return href.startsWith('http') ? (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer" className={className}>{label}</a>
          ) : (
            <Link key={href} href={href} className={className}>{label}</Link>
          );
        })}
      </div>
    </div>
  </section>
);
