import DetailIzin from '@/views/hub/DetailIzin';

const Halaman = async ({ params }: { params: Promise<{ id: string }> }) => <DetailIzin id={(await params).id} />;

export default Halaman;
