import ProfilSantri from '@/views/hub/ProfilSantri';

const Halaman = async ({ params }: { params: Promise<{ id: string }> }) => <ProfilSantri id={(await params).id} />;

export default Halaman;
