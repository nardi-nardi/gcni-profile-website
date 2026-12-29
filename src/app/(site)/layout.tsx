import type { ReactNode } from 'react';
import Layout from '@/components/Layout';

// Halaman tanpa data tetap dibuat ulang tiap hari, supaya tahun di bagian bawah situs ikut berganti
export const revalidate = 86400;

const SiteLayout = ({ children }: { children: ReactNode }) => <Layout>{children}</Layout>;

export default SiteLayout;
