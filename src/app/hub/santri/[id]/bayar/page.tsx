import { BayarSantri } from '@/views/hub/Pembayaran';

const Halaman = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return <BayarSantri id={id} />;
};

export default Halaman;
