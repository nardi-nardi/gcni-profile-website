'use client';

import { useRouter } from 'next/navigation';
import { Pilih } from '../views/hub/RingkasNilai';
import { usePintu } from './HubContext';
import { sedangMelihat } from './lihatSebagai';
import { labelPeran, tulisKelas } from './types';

/** Bilah untuk admin yang sedang melihat sebagai peran lain. */
const SebagaiPeran = () => {
  const { keadaan, gantiPeran, pilihSantri, pilihanSantri } = usePintu();
  const router = useRouter();
  if (keadaan.tahap !== 'siap' || !keadaan.peran || !sedangMelihat(keadaan.asli, keadaan.peran)) return null;
  const { peran, santri } = keadaan;
  const pilihAnak = (peran === 'wali' || peran === 'santri') && pilihanSantri.length > 0;

  return (
    <div role="status" className="flex flex-wrap items-center gap-3 border-b border-amber-300 bg-amber-100 px-4 py-2 text-ket print:hidden lg:px-10">
      <p className="min-w-0 flex-1">Admin melihat sebagai <strong>{labelPeran[peran]}</strong></p>
      <button type="button" onClick={() => { gantiPeran('admin'); router.push('/hub'); }} className="min-h-11 rounded-sm border border-gray-900 px-4 font-semibold">Kembali ke Admin</button>
      {pilihAnak && (
        <div className="flex w-full lg:max-w-xs">
          <Pilih label="Santri yang dilihat" items={pilihanSantri.map((item): [string, string] => [item.id, `${item.nama} · ${tulisKelas(item.kelas)}`])} nilai={santri[0]?.id ?? ''} onPilih={(id) => { pilihSantri(id); router.push('/hub'); }} />
        </div>
      )}
    </div>
  );
};

export default SebagaiPeran;
