'use client';

import { useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import PageLoader from './PageLoader';

/** Halaman admin hanya untuk admin yang sudah login. Datanya sendiri dijaga firestore.rules. */
const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  const { user, loading } = useAuth();
  const denied = !loading && !user;

  useEffect(() => {
    if (denied) router.replace('/admin/login');
  }, [denied, router]);

  return user ? children : <PageLoader text="Memeriksa login…" />;
};

export default ProtectedRoute;
