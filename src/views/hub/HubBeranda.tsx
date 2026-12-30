'use client';

import { useRouter } from 'next/navigation';
import { Empty } from '../../components/admin/ui';
import { useHub, usePintu } from '../../hub/HubContext';
import { Layar, Tombol } from '../../hub/bagian';
import { sedangMelihat } from '../../hub/lihatSebagai';
import DataSantri from './DataSantri';
import Gerbang from './Gerbang';
import Halaqah from './Halaqah';
import KabarAnak from './KabarAnak';
import HubNilai from './NilaiRapor';

const halaman = { wali: KabarAnak, santri: KabarAnak, ustadz: Halaqah, guru: HubNilai, security: Gerbang, admin: DataSantri };

/** Admin yang melihat sebagai peran lain sebelum ada santri. Tanpa santri, semua peran itu tidak punya isi. */
const BelumAdaSantri = () => {
  const { gantiPeran } = usePintu();
  const router = useRouter();
  return (
    <Layar judul="Beranda" utama={<Tombol onClick={() => { gantiPeran('admin'); router.push('/hub/santri/baru'); }}>Tambah santri</Tombol>}>
      <Empty title="Belum ada santri">Tambah satu santri dulu, baru halaman ini ada isinya.</Empty>
    </Layar>
  );
};

const HubBeranda = () => {
  const { peran, santri } = useHub();
  const { keadaan } = usePintu();
  if (keadaan.tahap === 'siap' && peran !== 'security' && santri.length === 0 && sedangMelihat(keadaan.asli, peran)) return <BelumAdaSantri />;
  const Halaman = halaman[peran];
  return <Halaman />;
};

export default HubBeranda;
