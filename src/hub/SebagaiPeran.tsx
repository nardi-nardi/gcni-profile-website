'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Pilih } from '../views/hub/RingkasNilai';
import { usePintu } from './HubContext';
import { labelPeran, tulisKelas, type Peran } from './types';

// Sebagai admin, bilah ini cukup ada di halaman menu supaya formulir tetap lega
const halamanMenu = ['/hub', '/hub/nilai', '/hub/bayar', '/hub/izin', '/hub/akun', '/hub/saya'];

/** Bilah untuk admin berganti peran dari mana saja. */
const SebagaiPeran = () => {
  const { keadaan, gantiPeran, pilihSantri, pilihanSantri } = usePintu();
  const router = useRouter();
  const pathname = usePathname();
  if (keadaan.tahap !== 'siap' || !keadaan.peran || !keadaan.asli.includes('admin')) return null;
  const { peran, santri, daftarPeran } = keadaan;
  const admin = peran === 'admin';
  if (admin && !halamanMenu.includes(pathname)) return null;
  const pilihAnak = (peran === 'wali' || peran === 'santri') && pilihanSantri.length > 0;

  return (
    <div className={`flex flex-wrap items-center gap-x-3 gap-y-2 border-b px-4 py-2 print:hidden lg:px-10 ${admin ? 'border-gray-200 bg-white' : 'border-amber-300 bg-amber-100'}`}>
      <span className="text-ket font-semibold text-gray-700" aria-hidden="true">Peran</span>
      <div className="flex min-w-0 flex-1 lg:max-w-60">
        <Pilih label="Ganti peran" items={daftarPeran.map((item): [string, string] => [item, labelPeran[item]])} nilai={peran} onPilih={(baru) => { gantiPeran(baru as Peran); router.push('/hub'); }} />
      </div>
      {pilihAnak && (
        <div className="flex w-full lg:w-80">
          <Pilih label="Santri yang dilihat" items={pilihanSantri.map((item): [string, string] => [item.id, `${item.nama} · ${tulisKelas(item.kelas)}`])} nilai={santri[0]?.id ?? ''} onPilih={(id) => { pilihSantri(id); router.push('/hub'); }} />
        </div>
      )}
    </div>
  );
};

export default SebagaiPeran;
