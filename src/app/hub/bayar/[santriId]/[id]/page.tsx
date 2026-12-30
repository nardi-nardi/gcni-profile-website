import { DetailTagihan } from '@/views/hub/Pembayaran';

const Halaman = async ({ params }: { params: Promise<{ santriId: string; id: string }> }) => {
  const { santriId, id } = await params;
  return <DetailTagihan santriId={santriId} id={id} />;
};

export default Halaman;
