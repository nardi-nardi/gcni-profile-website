import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import ProtectedRoute from './components/ProtectedRoute';
import PageLoader from './components/PageLoader';
import { AuthProvider } from './context/AuthContext';
import { loadData } from './services/dataStore';

// Setiap halaman jadi file terpisah. Setelah halaman pertama tampil, sisanya
// diunduh di latar supaya pindah halaman terasa langsung.
const lazyPage = (load) => Object.assign(lazy(load), { preload: load });

const Home = lazyPage(() => import('./pages/Home'));
const Tentang = lazyPage(() => import('./pages/Tentang'));
const Program = lazyPage(() => import('./pages/Program'));
const Berita = lazyPage(() => import('./pages/Berita'));
const Artikel = lazyPage(() => import('./pages/Artikel'));
const Gallery = lazyPage(() => import('./pages/Gallery'));
const FAQ = lazyPage(() => import('./pages/FAQ'));
const Kontak = lazyPage(() => import('./pages/Kontak'));
const Donasi = lazyPage(() => import('./pages/Donasi'));
const Pendaftaran = lazyPage(() => import('./pages/Pendaftaran'));
const FormulirPendaftaran = lazyPage(() => import('./pages/FormulirPendaftaran'));
const StatusPendaftaran = lazyPage(() => import('./pages/StatusPendaftaran'));
const AdminLayout = lazyPage(() => import('./components/AdminLayout'));
const AdminLogin = lazyPage(() => import('./pages/admin/AdminLogin'));
const AdminNews = lazyPage(() => import('./pages/admin/AdminNews'));
const AdminRegistrations = lazyPage(() => import('./pages/admin/AdminRegistrations'));
const AdminMessages = lazyPage(() => import('./pages/admin/AdminMessages'));
const AdminVideos = lazyPage(() => import('./pages/admin/AdminVideos'));
const AdminPosters = lazyPage(() => import('./pages/admin/AdminPosters'));

const publicPages = [Home, Tentang, Program, Berita, Artikel, Gallery, FAQ, Kontak, Donasi, Pendaftaran, FormulirPendaftaran, StatusPendaftaran];
const adminPages = [AdminLayout, AdminLogin, AdminNews, AdminRegistrations, AdminMessages, AdminVideos, AdminPosters];

const preloadPages = () => {
  const isAdmin = window.location.pathname.startsWith('/admin');
  (isAdmin ? adminPages : publicPages).forEach((page) => page.preload().catch(() => {}));
  if (!isAdmin) ['news', 'posters', 'videos', 'settings'].forEach(loadData);
};

// Tanpa ini, kunjungan pertama ke halaman baru menampilkan layar kosong sesaat
const routerFuture = { v7_startTransition: true, v7_relativeSplatPath: true };

function App() {
  useEffect(() => {
    const timer = setTimeout(preloadPages, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AuthProvider>
      <Router future={routerFuture}>
        <ScrollToTop />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="tentang" element={<Tentang />} />
              <Route path="program" element={<Program />} />
              <Route path="berita" element={<Berita />} />
              <Route path="artikel/:id" element={<Artikel />} />
              <Route path="gallery" element={<Gallery />} />
              <Route path="faq" element={<FAQ />} />
              <Route path="kontak" element={<Kontak />} />
              <Route path="donasi" element={<Donasi />} />
              <Route path="pendaftaran" element={<Pendaftaran />} />
              <Route path="pendaftaran/formulir" element={<FormulirPendaftaran />} />
              <Route path="pendaftaran/status" element={<StatusPendaftaran />} />
            </Route>
            
            {/* Admin Login - No Protection */}
            <Route path="/admin/login" element={<AdminLogin />} />
            
            {/* Protected Admin Routes - Nested with persistent sidebar */}
            <Route path="/admin" element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }>
              <Route index element={<Navigate to="/admin/news" replace />} />
              <Route path="news" element={<AdminNews />} />
              <Route path="registrations" element={<AdminRegistrations />} />
              <Route path="messages" element={<AdminMessages />} />
              <Route path="videos" element={<AdminVideos />} />
              <Route path="posters" element={<AdminPosters />} />
            </Route>
          </Routes>
        </Suspense>
      </Router>
    </AuthProvider>
  );
}

export default App;
