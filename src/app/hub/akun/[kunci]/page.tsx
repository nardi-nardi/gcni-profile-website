import { FormPegawai } from '@/views/hub/HubAkun';

const Halaman = async ({ params }: { params: Promise<{ kunci: string }> }) => <FormPegawai kunci={(await params).kunci} />;

export default Halaman;
