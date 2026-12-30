'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LogoGoogle } from '../../components/LogoGoogle';
import { loginWithGoogle } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';
import { buttonClass } from '../../components/admin/ui';

const AdminLogin = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const { user } = useAuth();

  // Berlaku untuk admin yang baru login maupun yang sudah login sebelumnya
  useEffect(() => {
    if (user) router.replace('/admin/news');
  }, [user, router]);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError('');

    try {
      const result = await loginWithGoogle();
      if (!result.success) setError(result.message);
    } catch (err) {
      console.error('Login error:', err);
      setError('Login gagal. Muat ulang halaman, lalu coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white font-admin text-base text-gray-900 md:flex-row">
      <div className="relative isolate h-40 overflow-hidden bg-brand md:h-auto md:w-2/5">
        <img
          src="/gcni-logo.png"
          alt=""
          className="absolute -right-24 -top-24 w-104 max-w-none rounded-full bg-white mix-blend-screen contrast-[3] grayscale md:-right-1/3 md:top-1/2 md:w-3xl md:-translate-y-1/2"
        />
      </div>

      <main className="flex flex-1 items-start px-6 md:items-center py-10 sm:px-12 lg:px-24">
        <div className="w-full max-w-sm">
          <h1 className="text-3xl font-bold">Admin GCNI</h1>
          <p className="mt-2 text-gray-700">Masuk dengan akun Google yang terdaftar sebagai admin.</p>

          {error && (
            <p role="alert" className="mt-6 rounded-sm bg-red-50 px-4 py-3 text-red-800">{error}</p>
          )}

          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading}
            className={`${buttonClass('secondary')} mt-8 min-h-12 w-full gap-3`}
          >
            <LogoGoogle />
            {loading ? 'Menunggu Google…' : 'Masuk dengan Google'}
          </button>

          <Link href="/" className="mt-8 inline-block text-brand underline underline-offset-4 hover:text-brand-dark">
            Kembali ke situs
          </Link>
        </div>
      </main>
    </div>
  );
};

export default AdminLogin;
