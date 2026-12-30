import type { Peran, Santri } from './types';

/** Admin yang melihat sebagai peran yang tidak dimilikinya sendiri. */
export const sedangMelihat = (asli: Peran[], peran: Peran) => asli.includes('admin') && !asli.includes(peran);

/**
 * Santri yang tampil untuk satu peran. Admin meminjam daftar santrinya: semua untuk ustadz dan guru,
 * satu santri pilihan untuk orang tua dan santri. Hak akses tetap dijaga firestore.rules.
 */
export const santriUntuk = (semua: Santri[], asli: Peran[], peran: Peran, dipilih: string | null): Santri[] => {
  if (!sedangMelihat(asli, peran)) return semua.filter((item) => item.peran === peran);
  const dasar = semua.filter((item) => item.peran === 'admin').map((item) => ({ ...item, peran }));
  if (peran === 'ustadz' || peran === 'guru') return dasar;
  if (peran === 'security') return [];
  const satu = dasar.find((item) => item.id === dipilih) ?? dasar[0];
  return satu ? [satu] : [];
};
