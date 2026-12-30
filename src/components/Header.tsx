'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Silang } from './Bagian';

const menu = [
  { label: 'Beranda', href: '/' },
  { label: 'Tentang', href: '/tentang' },
  { label: 'Program', href: '/program' },
  { label: 'Usaha', href: '/usaha' },
  { label: 'Berita', href: '/berita' },
  { label: 'Galeri', href: '/gallery' },
  { label: 'Tanya Jawab', href: '/faq' },
  { label: 'Kontak', href: '/kontak' },
  { label: 'Donasi', href: '/donasi' }
];

// Tanya Jawab tidak masuk menu layar lebar, tautannya ada di bagian bawah situs.
const menuUtama = menu.filter(({ href }) => href !== '/faq');

const Header = () => {
  const [open, setOpen] = useState(false);
  const [atas, setAtas] = useState(true);
  const pathname = usePathname();
  const close = () => setOpen(false);

  // Garis menu langsung pindah saat diklik, tidak menunggu halaman tujuan selesai dibuka
  const [klik, setKlik] = useState<{ dari: string; ke: string } | null>(null);
  if (klik && klik.dari !== pathname) setKlik(null);
  const lokasi = klik?.dari === pathname ? klik.ke : pathname;
  const pindah = (ke: string) => setKlik({ dari: pathname, ke });

  const isActive = (href: string) =>
    href === '/' ? lokasi === '/' : lokasi.startsWith(href) || (href === '/berita' && lokasi.startsWith('/artikel'));

  useEffect(() => {
    const cek = () => setAtas(window.scrollY < 16);
    cek();
    window.addEventListener('scroll', cek, { passive: true });
    return () => window.removeEventListener('scroll', cek);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header
        data-atas={atas || undefined}
        className="fixed inset-x-0 top-0 z-50 bg-white text-gray-800 shadow-md transition-colors duration-300 group-has-data-hero/situs:data-atas:bg-transparent group-has-data-hero/situs:data-atas:text-white group-has-data-hero/situs:data-atas:shadow-none before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-28 before:bg-linear-to-b before:from-[#032e25]/75 before:via-[#032e25]/45 before:to-transparent before:opacity-0 before:transition-opacity before:duration-300 group-has-data-hero/situs:data-atas:before:opacity-100"
      >
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <Link href="/" onNavigate={() => pindah('/')} className="flex items-center">
            <img src="/gcni-logo.png" alt="" className="mr-3 size-12 rounded-full" />
            <span>
              <span className="block text-xl leading-tight font-bold">GCNI</span>
              <span className="block text-xs">Global Cahaya Nurbuwwah Insani</span>
            </span>
          </Link>

          <nav aria-label="Menu utama" className="hidden items-center gap-5 xl:flex 2xl:gap-7">
            {menuUtama.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                onNavigate={() => pindah(href)}
                aria-current={isActive(href) ? 'page' : undefined}
                className="border-b-2 border-transparent py-1 font-semibold whitespace-nowrap hover:border-current aria-[current=page]:border-yellow-400"
              >
                {label}
              </Link>
            ))}
            <Link href="/hub" className="rounded-lg border border-current px-4 py-2 font-semibold whitespace-nowrap">GCNI Hub</Link>
            <Link href="/pendaftaran" onNavigate={() => pindah('/pendaftaran')} className="rounded-lg bg-yellow-400 px-5 py-2.5 font-semibold whitespace-nowrap text-gray-900 transition-colors hover:bg-yellow-300">Daftar Santri</Link>
          </nav>

          <button type="button" onClick={() => setOpen(true)} aria-expanded={open} className="min-h-11 rounded-lg border border-current px-4 font-semibold xl:hidden">
            Menu
          </button>
        </div>
      </header>

      {/* Menu HP */}
      <div onClick={close} className={`fixed inset-0 z-9998 bg-black/70 transition-all duration-300 xl:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'}`} />
      <div className={`fixed inset-y-0 right-0 z-9999 w-64 overflow-y-auto bg-white p-4 shadow-2xl transition-all duration-300 xl:hidden ${open ? 'visible translate-x-0' : 'invisible translate-x-full'}`}>
        <div className="mb-4 flex items-center justify-between pl-4">
          <p className="text-xl font-bold text-gray-900">Menu</p>
          <button type="button" onClick={close} aria-label="Tutup menu" className="flex size-11 items-center justify-center text-gray-700">
            <Silang />
          </button>
        </div>
        <nav aria-label="Menu HP">
          {menu.map(({ label, href }) => (
            <Link key={href} href={href} onClick={close} onNavigate={() => pindah(href)} aria-current={isActive(href) ? 'page' : undefined} className={`mb-1 block rounded-lg px-4 py-3 font-medium ${isActive(href) ? 'bg-emerald-50 text-emerald-700' : 'text-gray-800 hover:bg-emerald-50'}`}>
              {label}
            </Link>
          ))}
          <Link href="/hub" onClick={close} className="mt-4 block rounded-lg border border-emerald-700 px-4 py-3 text-center font-semibold text-emerald-700 hover:bg-emerald-50">GCNI Hub</Link>
          <Link href="/pendaftaran" onClick={close} onNavigate={() => pindah('/pendaftaran')} className="mt-3 block rounded-lg bg-yellow-400 px-4 py-3 text-center font-semibold text-gray-900 hover:bg-yellow-300">Daftar Santri</Link>
        </nav>
      </div>
    </>
  );
};

export default Header;
