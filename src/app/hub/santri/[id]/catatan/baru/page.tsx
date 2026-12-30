import { CatatanBaru } from '@/views/hub/CatatanSantri';

const Halaman = async ({ params }: { params: Promise<{ id: string }> }) => <CatatanBaru id={(await params).id} />;

export default Halaman;
