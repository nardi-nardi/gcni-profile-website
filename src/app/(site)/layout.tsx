import type { ReactNode } from 'react';
import JsonLd from '@/components/JsonLd';
import Layout from '@/components/Layout';
import RemahRoti from '@/components/RemahRoti';
import { organization, website } from '@/data/organization';

// Halaman tanpa data tetap dibuat ulang tiap hari, supaya tahun di bagian bawah situs ikut berganti
export const revalidate = 86400;

const SiteLayout = ({ children }: { children: ReactNode }) => (
  <Layout>
    <JsonLd data={[organization, website]} />
    <RemahRoti />
    {children}
  </Layout>
);

export default SiteLayout;
