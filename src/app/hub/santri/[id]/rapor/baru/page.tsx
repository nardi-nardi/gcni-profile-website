import { RaporBaru } from '@/views/hub/NilaiRapor';

const Halaman = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return <RaporBaru id={id} />;
};

export default Halaman;
