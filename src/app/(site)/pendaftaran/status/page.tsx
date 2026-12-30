import { Suspense } from 'react';
import { pageMetadata } from '@/data/site';
import StatusPendaftaran from '@/views/StatusPendaftaran';

export const metadata = {
  ...pageMetadata(
    '/pendaftaran/status',
    'Status Pendaftaran - GCNI School',
    'Cek status pendaftaran santri baru GCNI School dengan nomor pendaftaran.'
  ),
  // Halaman pribadi pendaftar, tidak perlu muncul di pencarian
  robots: { index: false, follow: true }
};

const Page = () => (
  <Suspense fallback={<div className="min-h-screen bg-gray-50" />}>
    <StatusPendaftaran />
  </Suspense>
);

export default Page;
