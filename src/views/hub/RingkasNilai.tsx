'use client';

import { useCallback } from 'react';
import { useHub } from '../../hub/HubContext';
import { inputClass } from '../../components/admin/ui';
import { Ikon } from '../../hub/gambar/Ikon';
import { usePantau } from '../../hub/hooks';
import { hariIni, periodeDari, periodeSebelum, type Nilai, type Rapor, tulisKelas, type Santri } from '../../hub/types';

export const Pilih = ({ label, items, nilai, onPilih }: { label: string; items: [string, string][]; nilai: string; onPilih: (nilai: string) => void }) => (
  <span className="relative flex min-w-0 flex-1">
    <select aria-label={label} value={nilai} onChange={(e) => onPilih(e.target.value)} className={`${inputClass} min-h-13 appearance-none truncate pl-4! pr-11! font-semibold`}>
      {items.map(([isi, tulisan]) => <option key={isi} value={isi}>{tulisan}</option>)}
    </select>
    <Ikon nama="lanjut" className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 rotate-90 text-gray-600" />
  </span>
);

/** Kosong berarti semua kelas. */
export const PilihKelas = ({ kelas, nilai, semua, onPilih }: { kelas: string[]; nilai: string; semua?: boolean; onPilih: (kelas: string) => void }) => (
  <Pilih label="Kelas" items={[...(semua ? [['', 'Semua kelas'] as [string, string]] : []), ...kelas.map((item): [string, string] => [item, `Kelas ${tulisKelas(item)}`])]} nilai={nilai} onPilih={onPilih} />
);

export const PilihPeriode = ({ nilai, onPilih }: { nilai: string; onPilih: (periode: string) => void }) => {
  const kini = periodeDari(hariIni());
  return <Pilih label="Semester" items={[[kini, 'Semester ini'], [periodeSebelum(kini), 'Semester lalu']]} nilai={nilai} onPilih={onPilih} />;
};

export type Ringkas = Record<string, { nilai?: Nilai[]; rapor?: Rapor[] }>;

/** Nilai dan rapor banyak santri sekaligus. Siap setelah semuanya datang. */
export const useRingkas = (anggota: Santri[]) => {
  const { store, peran } = useHub();
  return usePantau<Ringkas>(
    useCallback(
      (ok, gagal) => {
        const isi: Ringkas = Object.fromEntries(anggota.map(({ id }) => [id, peran === 'guru' ? { rapor: [] } : {}]));
        const catat = (id: string, bagian: Ringkas[string]) => {
          isi[id] = { ...isi[id], ...bagian };
          if (Object.values(isi).every((item) => item.nilai && item.rapor)) ok({ ...isi });
        };
        const berhenti = anggota.flatMap((santri) => [
          store.pantau('nilai', santri, null, (nilai) => catat(santri.id, { nilai }), gagal),
          ...(peran === 'guru' ? [] : [store.pantau('rapor', santri, 2, (rapor) => catat(santri.id, { rapor }), gagal)])
        ]);
        return () => berhenti.forEach((henti) => henti());
      },
      [store, peran, anggota]
    )
  );
};
