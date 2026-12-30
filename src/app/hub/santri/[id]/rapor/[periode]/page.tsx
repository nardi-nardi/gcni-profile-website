import { LihatRapor } from '@/views/hub/NilaiRapor';

const Halaman = async ({ params }: { params: Promise<{ id: string; periode: string }> }) => {
  const { id, periode } = await params;
  return <LihatRapor id={id} periode={periode} />;
};

export default Halaman;
