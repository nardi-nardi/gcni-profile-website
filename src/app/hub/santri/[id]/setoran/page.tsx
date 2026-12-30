import { SetoranBaru } from '@/views/hub/CatatanSantri';

const Halaman = async ({ params }: { params: Promise<{ id: string }> }) => <SetoranBaru id={(await params).id} />;

export default Halaman;
