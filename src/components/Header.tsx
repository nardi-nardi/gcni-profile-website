'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Silang } from './Bagian';

const menu = [
  { label: 'Beranda', href: '/' },
  { label: 'Tentang', href: '/tentang' },
  { label: 'Program', href: '/program' },
  { label: 'Berita', href: '/berita' },
  { label: 'Galeri', href: '/gallery' },
  { label: 'Tanya Jawab', href: '/faq' },
  { label: 'Pendaftaran', href: '/pendaftaran' },
  { label: 'Kontak', href: '/kontak' }
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href) || (href === '/berita' && pathname.startsWith('/artikel'));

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
      <header className="fixed inset-x-0 top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <Link href="/" className="flex items-center">
            <img src="/gcni-logo.png" alt="" className="mr-3 size-12 rounded-full" />
            <span>
              <span className="block text-xl leading-tight font-bold text-gray-900">GCNI</span>
              <span className="block text-xs text-gray-600">Global Cahaya Nurbuwwah Insani</span>
            </span>
          </Link>

          <nav aria-label="Menu utama" className="hidden items-center gap-5 lg:flex xl:gap-7">
            {menu.map(({ label, href }) => (
              <Link key={href} href={href} aria-current={isActive(href) ? 'page' : undefined} className={`font-medium whitespace-nowrap transition-colors hover:text-teal-700 ${isActive(href) ? 'text-teal-700' : 'text-gray-700'}`}>
                {label}
              </Link>
            ))}
            <Link href="/donasi" className="rounded-lg bg-teal-700 px-4 py-2 font-medium text-white transition-colors hover:bg-teal-800">Donasi</Link>
          </nav>

          <button type="button" onClick={() => setOpen(true)} aria-expanded={open} className="min-h-11 rounded-lg border border-gray-300 px-4 font-semibold text-gray-800 lg:hidden">
            Menu
          </button>
        </div>
      </header>

      {/* Menu HP */}
      <div onClick={close} className={`fixed inset-0 z-9998 bg-black/70 transition-all duration-300 lg:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'}`} />
      <div className={`fixed inset-y-0 right-0 z-9999 w-64 overflow-y-auto bg-white p-4 shadow-2xl transition-all duration-300 lg:hidden ${open ? 'visible translate-x-0' : 'invisible translate-x-full'}`}>
        <div className="mb-4 flex items-center justify-between pl-4">
          <p className="text-xl font-bold text-gray-900">Menu</p>
          <button type="button" onClick={close} aria-label="Tutup menu" className="flex size-11 items-center justify-center text-gray-700">
            <Silang />
          </button>
        </div>
        <nav aria-label="Menu HP">
          {menu.map(({ label, href }) => (
            <Link key={href} href={href} onClick={close} aria-current={isActive(href) ? 'page' : undefined} className={`mb-1 block rounded-lg px-4 py-3 font-medium ${isActive(href) ? 'bg-teal-50 text-teal-700' : 'text-gray-800 hover:bg-teal-50'}`}>
              {label}
            </Link>
          ))}
          <Link href="/donasi" onClick={close} className="mt-4 block rounded-lg bg-teal-700 px-4 py-3 font-medium text-white hover:bg-teal-800">Donasi</Link>
        </nav>
      </div>
    </>
  );
};

export default Header;
