import FormSantri from '@/views/hub/FormSantri';

const Halaman = async ({ params }: { params: Promise<{ id: string }> }) => <FormSantri id={(await params).id} />;

export default Halaman;
