'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AdminUIProvider } from '../components/admin/AdminUI';
import { useAdminUI } from '../components/admin/useAdminUI';
import { LoadError, Loading } from '../components/admin/ui';
import { signInGoogle } from '../services/authService';
import { BISA_CONTOH, HubProvider, usePintu } from './HubContext';
import { Tombol, catatPindah, tombolClass } from './bagian';
import { Panel, Pola } from './gambar/Grafik';
import { Ikon, type NamaIkon } from './gambar/Ikon';
import { izinMenunggu, izinTerlambat, labelPeran, perluDibayar, type Izin, type Peran, type Tagihan } from './types';

interface Menu {
  href: string;
  label: string;
  ikon: NamaIkon;
}

const izinMenu: Menu = { href: '/hub/izin', label: 'Izin', ikon: 'surat' };
const bayar: Menu = { href: '/hub/bayar', label: 'Bayar', ikon: 'bayar' };
const saya: Menu = { href: '/hub/saya', label: 'Akun', ikon: 'santri' };
const beranda: Menu = { href: '/hub', label: 'Beranda', ikon: 'beranda' };
const menuPeran: Record<Peran, Menu[]> = {
  wali: [beranda, bayar, izinMenu, saya],
  santri: [beranda, izinMenu, saya],
  ustadz: [{ href: '/hub', label: 'Santri', ikon: 'akun' }, { href: '/hub/nilai', label: 'Nilai', ikon: 'nilai' }, izinMenu, saya],
  guru: [{ href: '/hub', label: 'Nilai', ikon: 'nilai' }, saya],
  security: [{ href: '/hub', label: 'Gerbang', ikon: 'gerbang' }, saya],
  admin: [{ href: '/hub', label: 'Santri', ikon: 'akun' }, bayar, izinMenu, { href: '/hub/akun', label: 'Pegawai', ikon: 'ustadz' }, saya]
};

const jumlahMenunggu = (izin: Izin[] | null, peran: Peran) =>
  (izin ?? []).filter((item) => izinMenunggu(item, peran) || (peran === 'security' && izinTerlambat(item))).length;

const jumlahTagihan = (tagihan: Tagihan[] | null, peran: Peran) =>
  (tagihan ?? []).filter((item) => (peran === 'admin' ? item.status === 'periksa' : perluDibayar(item))).length;

const Tengah = ({ gambar, children }: { gambar?: ReactNode; children: ReactNode }) => (
  <main className="mx-auto flex min-h-dvh max-w-sm flex-col items-center justify-center gap-6 px-6 py-10 text-center">
    {gambar ?? <img src="/gcni-logo.png" alt="" className="size-24 rounded-full" />}
    {children}
  </main>
);

/** Foto pondok dalam bingkai lengkung seperti mihrab. */
const Lengkung = () => (
  <div className="relative w-52 lg:w-80">
    <div className="overflow-hidden rounded-t-full rounded-b-3xl border-4 border-yellow-400 p-1.5"><img src="/foto/tentang.jpg" alt="Pondok GCNI" className="aspect-[4/5] w-full rounded-t-full rounded-b-2xl object-cover" /></div>
    <img src="/gcni-logo.png" alt="" className="absolute -bottom-7 left-1/2 size-16 lg:hidden -translate-x-1/2 rounded-full ring-4 ring-gray-50" />
    <div className="h-4 lg:hidden" />
  </div>
);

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
    <div className="lg:grid lg:grid-cols-2 lg:p-6 lg:*:min-h-[calc(100dvh-3rem)]!">
      <Panel className="hidden place-items-center p-10 lg:grid"><Lengkung /></Panel>
      <Tengah gambar={<><div className="lg:hidden"><Lengkung /></div><img src="/gcni-logo.png" alt="" className="hidden size-24 rounded-full lg:block" /></>}>
        <div>
          <h1 className="text-judul">GCNI Hub</h1>
          <p className="mt-2 text-subjudul font-normal! text-gray-600">Kabar, nilai, dan pembayaran santri</p>
        </div>
        {error && <p role="alert" className="w-full rounded-sm bg-red-50 px-4 py-3 text-red-800">{error}</p>}
        <Tombol onClick={masuk} disabled={menunggu}>{menunggu ? 'Menunggu Google…' : 'Masuk dengan Google'}</Tombol>
        <Link href="/" className="flex min-h-12 items-center px-4 font-semibold text-brand">Kembali ke situs</Link>
        {BISA_CONTOH && (
          <div className="w-full border-t border-gray-200 pt-5">
            <p className="text-sm text-gray-600">Data contoh, hanya di komputer pengembang</p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {(Object.keys(menuPeran) as Peran[]).map((peran) => (
                <button key={peran} type="button" onClick={() => bukaContoh(peran)} className="min-h-11 rounded-full border border-gray-300 bg-white px-4 text-sm font-semibold">{labelPeran[peran]}</button>
              ))}
            </div>
          </div>
        )}
      </Tengah>
    </div>
  );
};

const BelumTerdaftar = ({ email }: { email: string }) => {
  const { keluar } = usePintu();
  const { notify } = useAdminUI();
  return (
    <Tengah>
      <div>
        <h1 className="text-judul">Akun belum terdaftar</h1>
        <p className="mt-2 text-gray-700">Minta sekolah mendaftarkan email ini:</p>
        <p className="mt-1 wrap-break-word font-semibold">{email}</p>
      </div>
      <Link href="/kontak" className={tombolClass()}>Hubungi sekolah</Link>
      <Tombol gaya="biasa" onClick={async () => { if (!(await keluar())) notify('Belum bisa keluar. Coba lagi.', true); }}>Pakai akun lain</Tombol>
    </Tengah>
  );
};

const Kerangka = ({ children }: { children: ReactNode }) => {
  const { keadaan, izin, tagihan, muatUlang } = usePintu();
  const pathname = usePathname();
  useEffect(catatPindah, [pathname]);

  if (keadaan.tahap === 'keluar') return <Masuk />;
  if (keadaan.tahap !== 'siap') return <Tengah>{keadaan.tahap === 'gagal' ? <LoadError onRetry={muatUlang} /> : <Loading />}</Tengah>;
  const { peran, store } = keadaan;
  if (!peran) return <BelumTerdaftar email={store.email} />;

  const menu = menuPeran[peran];
  const angka = (item: Menu) =>
    item === bayar ? jumlahTagihan(tagihan, peran) : item === izinMenu || (peran === 'security' && item !== saya) ? jumlahMenunggu(izin, peran) : 0;
  const diMenu = menu.some(({ href }) => href === pathname);
  const aktif = (href: string) => (href === '/hub' ? pathname === href || pathname.startsWith('/hub/santri') || (peran === 'guru' && pathname.startsWith('/hub/nilai')) : pathname.startsWith(href));

  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      {/* Di HP menu hanya ada di halaman utama. Halaman lain memakai panah kembali. */}
      <nav
        aria-label="Menu hub"
        className={`${diMenu ? 'flex' : 'hidden lg:flex'} print:hidden! fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)] lg:sticky lg:isolate lg:top-0 lg:h-dvh lg:w-52 lg:shrink-0 xl:w-64 lg:flex-col lg:gap-2 lg:border-t-0 lg:bg-emerald-950 lg:p-4 lg:text-white`}
      >
        <Pola className="hidden lg:block" />
        <p className="mb-6 hidden min-h-12 items-center gap-3 px-2 text-subjudul lg:flex"><img src="/gcni-logo.png" alt="" className="size-10 rounded-full" />GCNI Hub</p>
        {menu.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={aktif(item.href) ? 'page' : undefined}
            className={`relative flex min-h-16 flex-1 flex-col items-center justify-center gap-0.5 text-sm font-semibold focus:outline-hidden focus-visible:bg-brand-tint lg:min-h-13 lg:flex-none lg:flex-row lg:justify-start lg:gap-3 lg:rounded-sm lg:px-4 lg:text-base ${aktif(item.href) ? 'text-brand lg:bg-white lg:text-emerald-900' : 'text-gray-600 hover:text-gray-900 lg:text-emerald-50 lg:hover:bg-white/10 lg:hover:text-white'}`}
          >
            <span className={`hub-tab flex h-8 w-14 items-center justify-center rounded-full lg:size-6 lg:bg-transparent ${aktif(item.href) ? 'bg-sukses-lembut' : ''}`}><Ikon nama={item.ikon} /></span>
            {item.label}
            {angka(item) > 0 && (
              <span className="absolute left-1/2 top-1.5 ml-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-700 px-1 text-xs text-white lg:static lg:ml-auto lg:h-6 lg:min-w-6">
                {angka(item)}<span className="sr-only"> menunggu</span>
              </span>
            )}
          </Link>
        ))}
      </nav>
      <div key={`${peran}${pathname}`} className={`hub-masuk flex min-w-0 flex-1 flex-col ${diMenu ? 'pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0' : ''}`}>{children}</div>
    </div>
  );
};

const HubShell = ({ children }: { children: ReactNode }) => (
  <div className="hub min-h-dvh bg-gray-50 text-base text-gray-900">
    <AdminUIProvider>
      <HubProvider>
        <Kerangka>{children}</Kerangka>
      </HubProvider>
    </AdminUIProvider>
  </div>
);

export default HubShell;
