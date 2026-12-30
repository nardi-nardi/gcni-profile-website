import { Kehadiran } from '@/views/hub/CatatanSantri';

const Halaman = async ({ params }: { params: Promise<{ id: string }> }) => <Kehadiran id={(await params).id} />;

export default Halaman;
