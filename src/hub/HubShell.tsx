'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AdminUIProvider } from '../components/admin/AdminUI';
import { useAdminUI } from '../components/admin/useAdminUI';
import { Button, Loading, LoadError, Page, buttonClass } from '../components/admin/ui';
import { NgajiDiBawahPohon } from '../components/PemandanganArt';
import { signInGoogle } from '../services/authService';
import { BISA_CONTOH, HubProvider, usePintu } from './HubContext';
import { Ikon, type NamaIkon } from './gambar/Ikon';
import { izinMenunggu, izinTerlambat, labelPeran, type Izin, type Peran } from './types';

const ikonPeran: Record<Peran, NamaIkon> = { wali: 'beranda', santri: 'santri', ustadz: 'ustadz', security: 'gerbang', admin: 'akun' };

interface Menu {
  href: string;
  label: string;
  ikon: NamaIkon;
}

const izinMenu: Menu = { href: '/hub/izin', label: 'Izin', ikon: 'surat' };
const menuPeran: Record<Peran, Menu[]> = {
  wali: [{ href: '/hub', label: 'Anak', ikon: 'beranda' }, izinMenu],
  santri: [{ href: '/hub', label: 'Hafalan', ikon: 'baru' }, izinMenu],
  ustadz: [{ href: '/hub', label: 'Halaqah', ikon: 'halaqah' }, izinMenu],
  security: [{ href: '/hub', label: 'Gerbang', ikon: 'gerbang' }],
  admin: [{ href: '/hub', label: 'Santri', ikon: 'santri' }, izinMenu, { href: '/hub/akun', label: 'Akun', ikon: 'akun' }]
};

const jumlahMenunggu = (izin: Izin[] | null, peran: Peran) =>
  (izin ?? []).filter((item) => izinMenunggu(item, peran) || (peran === 'security' && izinTerlambat(item))).length;

const Masuk = () => {
  const { bukaContoh } = usePintu();
  const [menunggu, setMenunggu] = useState(false);
  const [error, setError] = useState('');

  const masuk = async () => {
    setMenunggu(true);
    setError('');
    const hasil = await signInGoogle();
    if (!hasil.success) setError(hasil.message);
    setMenunggu(false);
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col justify-center gap-8 px-6 py-10 text-center">
      <div className="overflow-hidden rounded-md"><NgajiDiBawahPohon /></div>
      <div>
        <h1 className="text-3xl font-bold text-gray-900">GCNI Hub</h1>
        <p className="mt-3 text-gray-700">Masuk dengan akun Google yang sudah didaftarkan sekolah.</p>
        {error && <p role="alert" className="mt-6 rounded-sm bg-red-50 px-4 py-3 text-red-800">{error}</p>}
        <Button variant="primary" onClick={masuk} disabled={menunggu} className="mt-6 min-h-12 w-full">
          {menunggu ? 'Menunggu Google…' : 'Masuk dengan Google'}
        </Button>
        <p className="mt-6">
          <Link href="/" className="text-brand underline underline-offset-4">Kembali ke situs</Link>
        </p>
        {BISA_CONTOH && (
          <div className="mt-8 border-t border-gray-200 pt-5">
            <p className="text-sm text-gray-600">Data contoh, hanya ada di komputer pengembang</p>
            <div className="mt-3 grid auto-cols-fr grid-flow-col gap-2">
              {(Object.keys(ikonPeran) as Peran[]).map((peran) => (
                <button key={peran} type="button" onClick={() => bukaContoh(peran)} className="hub-kartu flex min-h-20 flex-col items-center justify-center gap-1.5 text-xs font-semibold text-gray-700 hover:text-brand">
                  <Ikon nama={ikonPeran[peran]} />
                  {labelPeran[peran]}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

const Kerangka = ({ children }: { children: ReactNode }) => {
  const { keadaan, izin, muatUlang, gantiPeran, keluar } = usePintu();
  const { confirm, notify } = useAdminUI();
  const pathname = usePathname();
  const router = useRouter();

  if (keadaan.tahap === 'keluar') return <Masuk />;

  const tanyaKeluar = async () => {
    if (!(await confirm({ title: 'Keluar dari GCNI Hub?', action: 'Keluar' }))) return;
    if (!(await keluar())) notify('Belum bisa keluar. Coba lagi.', true);
  };

  const siap = keadaan.tahap === 'siap' ? keadaan : null;
  const peran = siap?.peran ?? null;
  const menu = peran ? menuPeran[peran] : [];
  const menunggu = peran ? jumlahMenunggu(izin, peran) : 0;
  const aktif = (href: string) => pathname === href || (href === '/hub' && pathname.startsWith('/hub/santri'));

  const pindahPeran = (baru: Peran) => {
    gantiPeran(baru);
    router.push('/hub');
  };

  const pilihPeran = siap && peran && siap.daftarPeran.length > 1 && (
    <label className="relative flex min-h-11 items-center gap-2 rounded-sm bg-gray-100 pl-3 text-gray-800">
      <Ikon nama={ikonPeran[peran]} className="h-5 w-5" />
      <span className="sr-only">Peran</span>
      <select value={peran} onChange={(e) => pindahPeran(e.target.value as Peran)} className="w-full cursor-pointer rounded-sm bg-transparent py-2 pr-2 text-sm font-semibold focus:outline-2 focus:outline-brand">
        {siap.daftarPeran.map((item) => <option key={item} value={item}>{labelPeran[item]}</option>)}
      </select>
    </label>
  );

  const tautan = 'flex min-h-11 items-center gap-3 rounded-sm px-4 font-semibold';

  return (
    <div className="min-h-screen pb-20 lg:flex lg:pb-0">
      <aside className="flex items-center justify-between px-4 pt-4 lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col lg:items-stretch lg:bg-[#fffefc] lg:px-4 lg:py-7">
        <Link href="/hub" className="flex items-center gap-3 rounded-sm text-lg font-bold text-gray-900 lg:px-4">
          <img src="/gcni-logo.png" alt="" className="h-10 w-10 rounded-full" />
          GCNI Hub
        </Link>

        {menu.length > 0 && (
          <nav
            aria-label="Menu hub"
            className={`${menu.length === 1 ? 'hidden lg:flex' : 'flex'} fixed inset-x-3 bottom-3 z-40 gap-1 rounded-md bg-[#fffefc] p-1.5 shadow-lg shadow-black/10 lg:static lg:mt-9 lg:flex-col lg:bg-transparent lg:p-0 lg:shadow-none`}
          >
            {menu.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={aktif(item.href) ? 'page' : undefined}
                className={`relative flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 rounded-sm text-xs font-semibold lg:min-h-12 lg:flex-none lg:flex-row lg:justify-start lg:gap-3 lg:px-4 lg:text-base ${aktif(item.href) ? 'bg-brand-tint text-brand' : 'text-gray-700 hover:bg-gray-100'}`}
              >
                <Ikon nama={item.ikon} />
                {item.label}
                {menunggu > 0 && (item === izinMenu || peran === 'security') && (
                  <span className="absolute left-1/2 top-1 ml-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-700 px-1 text-xs text-white lg:static lg:ml-auto lg:h-6 lg:min-w-6">
                    {menunggu}<span className="sr-only"> menunggu</span>
                  </span>
                )}
              </Link>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2 lg:mt-auto lg:block">
          {pilihPeran}
          {siap && <p className="hidden truncate px-4 pb-2 pt-4 text-sm text-gray-600 lg:block" title={siap.store.email}>{siap.store.email}</p>}
          <Link href="/" className={`${tautan} hidden! text-gray-700 hover:bg-gray-100 lg:flex!`}><Ikon nama="situs" />Situs</Link>
          <button type="button" onClick={tanyaKeluar} className={`${tautan} text-gray-700 hover:bg-gray-100 max-lg:px-2.5 lg:w-full`}>
            <Ikon nama="keluarAkun" /><span className="max-lg:sr-only">Keluar</span>
          </button>
        </div>
      </aside>

      <div key={`${peran}${pathname}`} className="hub-masuk min-w-0 flex-1">
        {keadaan.tahap === 'memuat' && <Page><Loading /></Page>}
        {keadaan.tahap === 'gagal' && <Page><LoadError onRetry={muatUlang} /></Page>}
        {siap && (!peran ? (
          <Page>
            <h1 className="text-2xl font-bold text-gray-900">Akun ini belum terdaftar</h1>
            <p className="mt-2 max-w-prose text-gray-700">
              Kamu masuk sebagai <strong className="wrap-break-word">{siap.store.email}</strong>. Minta admin sekolah mendaftarkan email ini, atau keluar lalu masuk dengan akun Google yang lain.
            </p>
            <Link href="/kontak" className={`${buttonClass('secondary')} mt-6`}>Hubungi sekolah</Link>
          </Page>
        ) : children)}
      </div>
    </div>
  );
};

const HubShell = ({ children }: { children: ReactNode }) => (
  <div className="hub min-h-screen bg-gray-50 text-base text-gray-900">
    <AdminUIProvider>
      <HubProvider>
        <Kerangka>{children}</Kerangka>
      </HubProvider>
    </AdminUIProvider>
  </div>
);

export default HubShell;
