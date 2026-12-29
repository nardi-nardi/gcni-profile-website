'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { isAdmin, subscribeToAuthChanges } from '../services/authService';

interface Auth {
  /** Admin yang sedang login. */
  user: { email: string } | null;
  loading: boolean;
}

const AuthContext = createContext<Auth | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [auth, setAuth] = useState<Auth>({ user: null, loading: true });

  useEffect(
    () =>
      subscribeToAuthChanges(async (user) => {
        const email = user?.email;
        setAuth({ user: email && (await isAdmin(email)) ? { email } : null, loading: false });
      }),
    []
  );

  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
};
