'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { logout, subscribeToAuthChanges } from '../services/authService';
import { bukaFirestore, type HubStore } from './store';
import type { Izin, Peran, Santri, Tagihan } from './types';

const KUNCI_CONTOH = 'hub-peran';
const KUNCI_PERAN = 'hub-peran-aktif';
export const BISA_CONTOH = process.env.NODE_ENV === 'development';

type Keadaan =
  | { tahap: 'memuat' | 'keluar' | 'gagal' }
  | { tahap: 'siap'; store: HubStore; daftarPeran: Peran[]; peran: Peran | null; santri: Santri[]; mapel: string[] };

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
  keluar: () => Promise<boolean>;
  bukaContoh: (peran: Peran) => void;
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

interface Cara {
  store: () => Promise<HubStore>;
  /** Peran yang dipaksakan saat mencoba data contoh. */
  peran?: Peran;
}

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
      const store = await baru.store();
      const { daftarPeran, santri, mapel } = await store.masuk();
      if (giliran !== urutan.current) return;
      const simpanan = baru.peran ?? (localStorage.getItem(KUNCI_PERAN) as Peran | null);
      const peran = simpanan && daftarPeran.includes(simpanan) ? simpanan : (daftarPeran[0] ?? null);
      semuaSantri.current = santri;
      hasil = { tahap: 'siap', store, daftarPeran, peran, santri: santri.filter((item) => item.peran === peran), mapel };
    } catch (error) {
      console.error('Hub gagal dimuat:', error);
      hasil = { tahap: 'gagal' };
    }
    if (giliran === urutan.current) setKeadaan(hasil);
  }, []);

  const bukaContoh = useCallback(
    (peran: Peran) => {
      if (!BISA_CONTOH) return;
      sessionStorage.setItem(KUNCI_CONTOH, peran);
      muat({ peran, store: async () => (await import('./contoh')).bukaContoh(peran) });
    },
    [muat]
  );

  useEffect(
    () =>
      subscribeToAuthChanges((user) => {
        const peran = BISA_CONTOH && (sessionStorage.getItem(KUNCI_CONTOH) as Peran | null);
        if (peran) {
          bukaContoh(peran);
          return;
        }
        const email = user?.email;
        if (email) setKeadaan({ tahap: 'memuat' });
        muat(email ? { store: async () => bukaFirestore(email, user.photoURL?.replace(/=s\d+-c$/, '=s192-c') ?? '') } : null);
      }),
    [muat, bukaContoh]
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
      bukaContoh,
      muatUlang: () => muat(cara.current),
      gantiPeran: (peran: Peran) => {
        if (cara.current?.peran) {
          bukaContoh(peran);
          return;
        }
        localStorage.setItem(KUNCI_PERAN, peran);
        setKeadaan((lama) => (lama.tahap === 'siap' ? { ...lama, peran, santri: semuaSantri.current.filter((item) => item.peran === peran) } : lama));
      },
      keluar: async () => {
        if (cara.current?.peran) {
          sessionStorage.removeItem(KUNCI_CONTOH);
          await muat(null);
          return true;
        }
        return (await logout()).success;
      }
    }),
    [keadaan, izin, izinGagal, tagihan, tagihanGagal, bukaContoh, muat]
  );

  return <HubContext.Provider value={value}>{children}</HubContext.Provider>;
};
