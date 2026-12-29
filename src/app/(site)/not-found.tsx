import Link from 'next/link';

const NotFound = () => (
  <div className="flex min-h-screen items-center justify-center px-4 text-center">
    <div>
      <h1 className="text-3xl font-bold text-gray-900">Halaman tidak ditemukan</h1>
      <p className="mb-6 mt-2 text-gray-600">Alamatnya mungkin salah, atau halamannya sudah dihapus.</p>
      <Link href="/" className="inline-block rounded-lg bg-teal-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-teal-700">
        Ke beranda
      </Link>
    </div>
  </div>
);

export default NotFound;
