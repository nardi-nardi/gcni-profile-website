import { DaftarCatatan } from '@/views/hub/CatatanSantri';

const Halaman = async ({ params }: { params: Promise<{ id: string }> }) => <DaftarCatatan id={(await params).id} />;

export default Halaman;
