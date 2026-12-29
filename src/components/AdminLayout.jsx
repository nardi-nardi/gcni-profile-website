import { useCallback, useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { getUnreadCount } from '../services/messageService';
import { clearPrivateData, loadData, useData } from '../services/dataStore';
import { needsReview } from '../data/registrationData';
import { logout } from '../services/authService';
import { useAuth } from '../context/AuthContext';
import { AdminUIProvider } from './admin/AdminUI';
import { useAdminUI } from './admin/useAdminUI';
import '../admin.css';

const navItems = [
  { path: '/admin/news', label: 'Berita' },
  { path: '/admin/registrations', label: 'Pendaftar' },
  { path: '/admin/messages', label: 'Pesan masuk' },
  { path: '/admin/videos', label: 'Video' },
  { path: '/admin/posters', label: 'Poster' }
];

const sideLink = 'block w-full rounded px-3 py-2 text-left text-gray-700 hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand';

const AdminShell = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { confirm, notify } = useAdminUI();
  const [unreadCount, setUnreadCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: registrations = [] } = useData('registrations');
  const badges = {
    '/admin/messages': unreadCount,
    '/admin/registrations': registrations.filter((item) => needsReview(item.status)).length
  };
  const totalBadge = badges['/admin/messages'] + badges['/admin/registrations'];

  const refreshUnread = useCallback(async () => {
    const result = await getUnreadCount();
    if (result.success) setUnreadCount(result.count);
  }, []);

  // Isi semua tab disiapkan dari awal supaya pindah tab langsung tampil
  useEffect(() => {
    ['news', 'messages', 'videos', 'posters', 'settings'].forEach(loadData);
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
      navigate('/admin/login');
    } else notify(result.message, true);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-admin text-base text-gray-900 lg:flex">
      <aside className="border-b border-gray-200 bg-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-60 lg:flex-shrink-0 lg:flex-col lg:overflow-y-auto lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between px-4 py-3 lg:px-5 lg:py-6">
          <Link to="/admin/news" className="flex items-center gap-3 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-brand">
            <img src="/gcni-logo.png" alt="" className="h-10 w-10 rounded-full lg:h-12 lg:w-12" />
            <span className="text-lg font-bold">Admin GCNI</span>
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="admin-menu"
            className="min-h-10 rounded px-3 font-semibold hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand lg:hidden"
          >
            {menuOpen ? 'Tutup' : 'Menu'}
            {!menuOpen && totalBadge > 0 && ` (${totalBadge})`}
          </button>
        </div>

        <div id="admin-menu" className={`${menuOpen ? 'block' : 'hidden'} px-2 pb-4 lg:flex lg:flex-1 lg:flex-col`}>
          <nav aria-label="Menu admin" className="space-y-0.5">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? 'flex items-center justify-between rounded bg-brand-tint px-3 py-2 font-semibold text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand'
                    : `${sideLink} !flex items-center justify-between`
                }
              >
                {item.label}
                {badges[item.path] > 0 && (
                  <span className="text-sm font-semibold tabular-nums">{badges[item.path]} baru</span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="mt-6 border-t border-gray-200 pt-4 lg:mt-auto">
            <Link to="/" className={sideLink}>Lihat situs</Link>
            <button type="button" onClick={handleLogout} className={sideLink}>Keluar</button>
            {user && <p className="mt-2 truncate px-3 text-sm text-gray-600" title={user.email}>{user.email}</p>}
          </div>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <Outlet context={{ refreshUnread }} />
      </div>
    </div>
  );
};

const AdminLayout = () => (
  <AdminUIProvider>
    <AdminShell />
  </AdminUIProvider>
);

export default AdminLayout;
