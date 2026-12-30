import { NilaiSantri } from '@/views/hub/NilaiRapor';

const Halaman = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return <NilaiSantri id={id} />;
};

export default Halaman;
