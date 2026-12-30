import { SemuaKabar } from '@/views/hub/KabarAnak';

const Halaman = async ({ params }: { params: Promise<{ id: string }> }) => <SemuaKabar id={(await params).id} />;

export default Halaman;
