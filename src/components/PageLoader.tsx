/** Hanya untuk kunjungan pertama. Muncul kalau pemuatan lebih dari setengah detik. */
const PageLoader = ({ text = 'Memuat halaman…' }: { text?: string }) => (
  <div role="status" className="late-loader flex min-h-screen items-center justify-center bg-gray-50 text-gray-600">
    {text}
  </div>
);

export default PageLoader;
