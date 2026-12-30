'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { logout, subscribeToAuthChanges } from '../services/authService';
import { santriUntuk, sedangMelihat } from './lihatSebagai';
import { bukaFirestore, type HubStore } from './store';
import { daftarMapel, labelPeran, type Izin, type Peran, type Santri, type Tagihan } from './types';

const KUNCI_PERAN = 'hub-peran-aktif';
const KUNCI_LIHAT = 'hub-lihat-santri';

type Keadaan =
  | { tahap: 'memuat' | 'keluar' | 'gagal' }
  | { tahap: 'siap'; store: HubStore; daftarPeran: Peran[]; asli: Peran[]; peran: Peran | null; santri: Santri[]; mapel: string[]; mapelAsli: string[] };

interface Pintu {
  keadaan: Keadaan;
  /** null selama belum termuat. */
  izin: Izin[] | null;
  izinGagal: boolean;
  /** Hanya untuk orang tua dan admin. Admin menerima yang belum lunas saja. null selama belum termuat. */
  tagihan: Tagihan[] | null;
  tagihanGagal: boolean;
  muatUlang: () => Promise<void>;
  gantiPeran: (peran: Peran) => void;
  /** Untuk admin yang melihat sebagai orang tua atau santri. */
  pilihSantri: (id: string) => void;
  pilihanSantri: Santri[];
  keluar: () => Promise<boolean>;
}

const HubContext = createContext<Pintu | null>(null);

export const usePintu = () => {
  const context = useContext(HubContext);
  if (!context) throw new Error('usePintu must be used within HubProvider');
  return context;
};

/** Hanya untuk halaman di dalam hub, yang baru tampil setelah masuk. */
export const useHub = () => {
  const { keadaan, izin, izinGagal, tagihan, tagihanGagal, muatUlang } = usePintu();
  if (keadaan.tahap !== 'siap' || !keadaan.peran) throw new Error('useHub must be used after login');
  return { store: keadaan.store, peran: keadaan.peran, santri: keadaan.santri, mapel: keadaan.mapel, izin, izinGagal, tagihan, tagihanGagal, muatUlang };
};

type Cara = () => Promise<HubStore>;

export const HubProvider = ({ children }: { children: ReactNode }) => {
  const [keadaan, setKeadaan] = useState<Keadaan>({ tahap: 'memuat' });
  const [izin, setIzin] = useState<Izin[] | null>(null);
  const [izinGagal, setIzinGagal] = useState(false);
  const [tagihan, setTagihan] = useState<Tagihan[] | null>(null);
  const [tagihanGagal, setTagihanGagal] = useState(false);
  const cara = useRef<Cara | null>(null);
  const semuaSantri = useRef<Santri[]>([]);
  // Hasil dari akun sebelumnya tidak boleh menimpa akun yang baru masuk
  const urutan = useRef(0);

  const muat = useCallback(async (baru: Cara | null) => {
    cara.current = baru;
    const giliran = ++urutan.current;
    if (!baru) {
      setKeadaan({ tahap: 'keluar' });
      return;
    }
    let hasil: Keadaan;
    try {
      const store = await baru();
      const { daftarPeran: asli, santri, mapel } = await store.masuk();
      // Admin boleh melihat sebagai semua peran
      const daftarPeran = asli.includes('admin') ? (Object.keys(labelPeran) as Peran[]) : asli;
      if (giliran !== urutan.current) return;
      const simpanan = localStorage.getItem(KUNCI_PERAN) as Peran | null;
      const peran = simpanan && daftarPeran.includes(simpanan) ? simpanan : (daftarPeran[0] ?? null);
      semuaSantri.current = santri;
      hasil = {
        tahap: 'siap', store, daftarPeran, asli, peran, mapelAsli: mapel,
        santri: peran ? santriUntuk(santri, asli, peran, localStorage.getItem(KUNCI_LIHAT)) : [],
        mapel: peran && sedangMelihat(asli, peran) ? daftarMapel : mapel
      };
    } catch (error) {
      console.error('Hub gagal dimuat:', error);
      hasil = { tahap: 'gagal' };
    }
    if (giliran === urutan.current) setKeadaan(hasil);
  }, []);

  useEffect(
    () =>
      subscribeToAuthChanges((user) => {
        const email = user?.email;
        if (email) setKeadaan({ tahap: 'memuat' });
        muat(email ? async () => bukaFirestore(email, user.photoURL?.replace(/=s\d+-c$/, '=s192-c') ?? '') : null);
      }),
    [muat]
  );

  // Izin dipantau di sini karena dipakai menu, beranda, dan halaman izin sekaligus
  useEffect(() => {
    setIzin(null);
    setIzinGagal(false);
    if (keadaan.tahap !== 'siap' || !keadaan.peran) return undefined;
    return keadaan.store.pantauIzin(keadaan.peran, keadaan.santri, setIzin, (error) => {
      console.error('Izin gagal dimuat:', error);
      setIzinGagal(true);
    });
  }, [keadaan]);

  useEffect(() => {
    setTagihan(null);
    setTagihanGagal(false);
    if (keadaan.tahap !== 'siap' || (keadaan.peran !== 'wali' && keadaan.peran !== 'admin')) return undefined;
    return keadaan.store.pantauTagihan(keadaan.peran === 'admin' ? null : keadaan.santri, setTagihan, (error) => {
      console.error('Tagihan gagal dimuat:', error);
      setTagihanGagal(true);
    });
  }, [keadaan]);

  const value = useMemo(
    () => ({
      keadaan,
      izin,
      izinGagal,
      tagihan,
      tagihanGagal,
      muatUlang: () => muat(cara.current),
      gantiPeran: (peran: Peran) => {
        localStorage.setItem(KUNCI_PERAN, peran);
        setKeadaan((lama) => (lama.tahap !== 'siap' ? lama : {
          ...lama,
          peran,
          santri: santriUntuk(semuaSantri.current, lama.asli, peran, localStorage.getItem(KUNCI_LIHAT)),
          mapel: sedangMelihat(lama.asli, peran) ? daftarMapel : lama.mapelAsli
        }));
      },
      pilihSantri: (id: string) => {
        localStorage.setItem(KUNCI_LIHAT, id);
        setKeadaan((lama) => (lama.tahap === 'siap' && lama.peran ? { ...lama, santri: santriUntuk(semuaSantri.current, lama.asli, lama.peran, id) } : lama));
      },
      pilihanSantri: semuaSantri.current.filter((item) => item.peran === 'admin'),
      keluar: async () => {
        return (await logout()).success;
      }
    }),
    [keadaan, izin, izinGagal, tagihan, tagihanGagal, muat]
  );

  return <HubContext.Provider value={value}>{children}</HubContext.Provider>;
};
