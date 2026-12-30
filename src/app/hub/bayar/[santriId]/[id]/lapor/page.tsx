import { LaporBayar } from '@/views/hub/Pembayaran';

const Halaman = async ({ params }: { params: Promise<{ santriId: string; id: string }> }) => {
  const { santriId, id } = await params;
  return <LaporBayar santriId={santriId} id={id} />;
};

export default Halaman;
