'use client';

import { useCallback, useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { getUnreadCount } from '../services/messageService';
import { clearPrivateData, loadData, useData, type DataKey } from '../services/dataStore';
import { needsReview } from '../data/registrationData';
import { logout } from '../services/authService';
import { useAuth } from '../context/AuthContext';
import { AdminUIProvider } from './admin/AdminUI';
import { IkonAdmin, type NamaIkonAdmin } from './admin/IkonAdmin';
import { RefreshUnreadContext, useAdminUI } from './admin/useAdminUI';

const adminData: DataKey[] = ['news', 'messages', 'videos', 'posters', 'settings'];

const navItems: { path: string; label: string; ikon: NamaIkonAdmin }[] = [
  { path: '/admin/news', label: 'Berita', ikon: 'berita' },
  { path: '/admin/registrations', label: 'Pendaftar', ikon: 'pendaftar' },
  { path: '/admin/messages', label: 'Pesan masuk', ikon: 'pesan' },
  { path: '/admin/videos', label: 'Video', ikon: 'video' },
  { path: '/admin/posters', label: 'Poster', ikon: 'poster' }
];

const sideLink = 'flex w-full items-center gap-3 rounded-sm px-3 py-2 text-left text-gray-700 hover:bg-gray-100 hover:text-gray-900 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-brand';

const AdminShell = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  const pathname = usePathname();
  const { user } = useAuth();
  const { confirm, notify } = useAdminUI();
  const [unreadCount, setUnreadCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: registrations = [] } = useData('registrations');
  const badges: Record<string, number> = {
    '/admin/messages': unreadCount,
    '/admin/registrations': registrations.filter((item) => needsReview(item.status)).length
  };
  const totalBadge = badges['/admin/messages'] + badges['/admin/registrations'];

  const refreshUnread = useCallback(async () => {
    const count = await getUnreadCount();
    if (count !== null) setUnreadCount(count);
  }, []);

  // Isi semua tab disiapkan dari awal supaya pindah tab langsung tampil
  useEffect(() => {
    adminData.forEach(loadData);
  }, []);

  useEffect(() => {
    refreshUnread();
    const interval = setInterval(refreshUnread, 30000);
    return () => clearInterval(interval);
  }, [refreshUnread]);

  const handleLogout = async () => {
    const yes = await confirm({ title: 'Keluar dari admin?', action: 'Keluar' });
    if (!yes) return;
    const result = await logout();
    if (result.success) {
      clearPrivateData();
      router.push('/admin/login');
    } else notify(result.message, true);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-admin text-base text-gray-900 lg:flex">
      <aside className="border-b border-gray-200 bg-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-60 lg:shrink-0 lg:flex-col lg:overflow-y-auto lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between px-4 py-3 lg:px-5 lg:py-6">
          <Link href="/admin/news" className="flex items-center gap-3 rounded-sm focus:outline-hidden focus-visible:ring-2 focus-visible:ring-brand">
            <img src="/gcni-logo.png" alt="" className="h-10 w-10 rounded-full lg:h-12 lg:w-12" />
            <span className="text-lg font-bold">Admin GCNI</span>
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="admin-menu"
            className="min-h-10 rounded-sm px-3 font-semibold hover:bg-gray-100 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-brand lg:hidden"
          >
            {menuOpen ? 'Tutup' : 'Menu'}
            {!menuOpen && totalBadge > 0 && ` (${totalBadge})`}
          </button>
        </div>

        <div id="admin-menu" className={`${menuOpen ? 'block' : 'hidden'} px-2 pb-4 lg:flex lg:flex-1 lg:flex-col`}>
          <nav aria-label="Menu admin" className="space-y-0.5">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                onClick={() => setMenuOpen(false)}
                aria-current={pathname === item.path ? 'page' : undefined}
                className={
                  pathname === item.path
                    ? 'flex w-full items-center gap-3 rounded-sm bg-brand-tint px-3 py-2 font-semibold text-brand focus:outline-hidden focus-visible:ring-2 focus-visible:ring-brand'
                    : sideLink
                }
              >
                <IkonAdmin nama={item.ikon} />
                {item.label}
                {badges[item.path] > 0 && (
                  <span className="ml-auto text-sm font-semibold tabular-nums">{badges[item.path]} baru</span>
                )}
              </Link>
            ))}
          </nav>

          <div className="mt-6 border-t border-gray-200 pt-4 lg:mt-auto">
            <Link href="/" className={sideLink}><IkonAdmin nama="situs" />Lihat situs</Link>
            <button type="button" onClick={handleLogout} className={sideLink}><IkonAdmin nama="keluar" />Keluar</button>
            {user && <p className="mt-2 truncate px-3 text-sm text-gray-600" title={user.email}>{user.email}</p>}
          </div>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <RefreshUnreadContext.Provider value={refreshUnread}>{children}</RefreshUnreadContext.Provider>
      </div>
    </div>
  );
};

const AdminLayout = ({ children }: { children: ReactNode }) => (
  <AdminUIProvider>
    <AdminShell>{children}</AdminShell>
  </AdminUIProvider>
);

export default AdminLayout;
