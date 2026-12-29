import { createContext, useContext } from 'react';

export interface Question {
  title: string;
  body?: string;
  action: string;
  danger?: boolean;
}

interface AdminUI {
  notify: (text: string, error?: boolean) => void;
  confirm: (question: Question) => Promise<boolean>;
}

export const AdminUIContext = createContext<AdminUI | null>(null);

export const useAdminUI = () => {
  const context = useContext(AdminUIContext);
  if (!context) throw new Error('useAdminUI must be used within AdminUIProvider');
  return context;
};

/** Hitung ulang pesan yang belum dibaca di menu admin. */
export const RefreshUnreadContext = createContext<() => void>(() => {});
