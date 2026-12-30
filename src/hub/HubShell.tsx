'use client';

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AdminUIProvider } from '../components/admin/AdminUI';
import { useAdminUI } from '../components/admin/useAdminUI';
import { LogoGoogle } from '../components/LogoGoogle';
import LayarPesan, { tombolPesan, tombolPesanLain } from '../components/LayarPesan';
import PageLoader from '../components/PageLoader';
import { signInGoogle } from '../services/authService';
import { HubProvider, usePintu } from './HubContext';
import SebagaiPeran from './SebagaiPeran';
import { gudangPendaftar } from './pendaftarStore';
import Pendaftar from '../views/hub/Pendaftar';
import { Tombol, catatPindah, tombolClass } from './bagian';
import { Panel, Pola } from './gambar/Grafik';
import { Ikon, type NamaIkon } from './gambar/Ikon';
import { Jam } from './gambar/Jam';
import { izinMenunggu, izinTerlambat, perluDibayar, type Izin, type Peran, type Tagihan } from './types';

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
  admin: [{ href: '/hub', label: 'Santri', ikon: 'akun' }, { href: '/hub/nilai', label: 'Nilai', ikon: 'nilai' }, bayar, izinMenu, { href: '/hub/akun', label: 'Pegawai', ikon: 'ustadz' }, saya]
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

/** `baru` untuk calon santri: kata-katanya "daftar", bukan "masuk". Akunnya tetap akun Google yang sama. */
const Masuk = ({ baru }: { baru: boolean }) => {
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
      <Panel className="hidden lg:block"><Jam /></Panel>
      <Tengah gambar={<Panel className="aspect-square w-72 max-w-full lg:hidden"><Jam /></Panel>}>
        <div>
          <h1 className="text-judul">{baru ? 'Daftar santri baru' : 'Masuk ke GCNI Hub'}</h1>
          <p className="mt-2 text-subjudul font-normal! text-balance text-gray-600">
            {baru ? 'Buat akun pakai Google, tanpa password baru. Isianmu tersimpan otomatis.' : 'Untuk orang tua, santri, dan pengajar'}
          </p>
        </div>
        {error && <p role="alert" className="w-full rounded-sm bg-red-50 px-4 py-3 text-red-800">{error}</p>}
        <Tombol gaya={baru ? 'utama' : 'biasa'} onClick={masuk} disabled={menunggu}>
          <span className="flex size-8 items-center justify-center rounded-full bg-white"><LogoGoogle /></span>
          {menunggu ? 'Menunggu Google…' : baru ? 'Daftar dengan Google' : 'Masuk dengan Google'}
        </Tombol>
        <div className="w-full border-t border-gray-200 pt-4">
          <p className="mb-2 text-gray-600">{baru ? 'Sudah punya akun?' : 'Mau daftar jadi santri?'}</p>
          <Link href={baru ? '/hub' : '/hub/daftar'} className={tombolClass(baru ? 'biasa' : 'utama')}>{baru ? 'Masuk di sini' : 'Daftar santri baru'}</Link>
        </div>
        <Link href="/" className="flex min-h-12 items-center px-4 font-semibold text-brand">Kembali ke situs</Link>
      </Tengah>
    </div>
  );
};

/** Akun tanpa peran adalah pendaftar. Peran lain membuka halaman yang sama lewat /hub/daftar. */
const HalamanPendaftar = ({ email, kembali }: { email: string; kembali?: string }) => {
  const { keluar } = usePintu();
  const { notify } = useAdminUI();
  const gudang = useMemo(() => gudangPendaftar(email), [email]);
  return <Pendaftar email={email} gudang={gudang} kembali={kembali} onKeluar={async () => { if (!(await keluar())) notify('Belum bisa keluar. Coba lagi.', true); }} />;
};

const Kerangka = ({ children }: { children: ReactNode }) => {
  const { keadaan, izin, tagihan, muatUlang } = usePintu();
  const pathname = usePathname();
  useEffect(catatPindah, [pathname]);

  if (keadaan.tahap === 'keluar') return <Masuk baru={pathname === '/hub/daftar'} />;
  if (keadaan.tahap === 'gagal') {
    return (
      <LayarPesan jenis="gagal" judul="Data gagal dimuat" teks="Periksa koneksi internet, lalu coba lagi.">
        <button type="button" onClick={muatUlang} className={tombolPesan}>Coba lagi</button>
        <Link href="/" className={tombolPesanLain}>Kembali ke situs</Link>
      </LayarPesan>
    );
  }
  if (keadaan.tahap !== 'siap') return <PageLoader text="Memuat data…" />;
  const { peran, store } = keadaan;
  if (!peran) return <div className="flex min-h-dvh flex-col"><HalamanPendaftar email={store.email} /></div>;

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
        className={`${diMenu ? 'flex' : 'hidden lg:flex'} print:hidden! fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)] lg:right-auto lg:bottom-auto lg:top-0 lg:h-dvh lg:w-52 lg:overflow-y-auto xl:w-64 lg:flex-col lg:gap-2 lg:border-t-0 lg:bg-emerald-950 lg:p-4 lg:text-white`}
      >
        <Pola className="hidden lg:block" />
        <p className="mb-6 hidden min-h-12 items-center gap-3 px-2 text-subjudul lg:flex"><img src="/gcni-logo.png" alt="" className="size-10 rounded-full" />GCNI Hub</p>
        {menu.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={aktif(item.href) ? 'page' : undefined}
            className={`relative flex min-h-16 min-w-0 flex-1 flex-col items-center justify-center gap-0.5 text-sm max-[359px]:text-xs font-semibold focus:outline-hidden focus-visible:bg-brand-tint lg:min-h-13 lg:flex-none lg:flex-row lg:justify-start lg:gap-3 lg:rounded-sm lg:px-4 lg:text-base ${aktif(item.href) ? 'text-brand lg:bg-white lg:text-emerald-900' : 'text-gray-600 hover:text-gray-900 lg:text-emerald-50 lg:hover:bg-white/10 lg:hover:text-white'}`}
          >
            <span className={`hub-tab flex h-8 w-14 max-[359px]:w-11 items-center justify-center rounded-full lg:size-6 lg:bg-transparent ${aktif(item.href) ? 'bg-sukses-lembut' : ''}`}><Ikon nama={item.ikon} /></span>
            {item.label}
            {angka(item) > 0 && (
              <span className="absolute left-1/2 top-1.5 ml-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-700 px-1 text-xs text-white lg:static lg:ml-auto lg:h-6 lg:min-w-6">
                {angka(item)}<span className="sr-only"> menunggu</span>
              </span>
            )}
          </Link>
        ))}
      </nav>
      <div key={`${peran}${pathname}`} className={`hub-masuk flex min-w-0 flex-1 flex-col lg:pl-52 xl:pl-64 print:pl-0 ${diMenu ? 'pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0' : ''}`}><SebagaiPeran />{pathname === '/hub/daftar' ? <HalamanPendaftar email={store.email} kembali="/hub/saya" /> : children}</div>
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
