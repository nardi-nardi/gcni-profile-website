import { TolakIzin } from '@/views/hub/DetailIzin';

const Halaman = async ({ params }: { params: Promise<{ id: string }> }) => <TolakIzin id={(await params).id} />;

export default Halaman;
