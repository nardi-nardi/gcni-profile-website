import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Source_Sans_3 } from 'next/font/google';
import { AuthProvider } from '@/context/AuthContext';
import '../../admin.css';

const sourceSans = Source_Sans_3({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-source-sans' });

export const metadata: Metadata = {
  title: 'Admin GCNI',
  robots: { index: false, follow: false }
};

const AdminRootLayout = ({ children }: { children: ReactNode }) => (
  <div className={sourceSans.variable}>
    <AuthProvider>{children}</AuthProvider>
  </div>
);

export default AdminRootLayout;
