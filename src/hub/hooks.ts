import { useCallback, useEffect, useState } from 'react';
import { useAdminUI } from '../components/admin/useAdminUI';
import { attempt } from '../services/attempt';
import { useHub } from './HubContext';
import type { Berhenti, Gagal } from './store';
import type { Jenis, Rekaman, Santri } from './types';

/** Dengarkan data yang bisa berubah kapan saja. `langganan` harus stabil (useCallback). */
export const usePantau = <T>(langganan: (ok: (data: T) => void, gagal: Gagal) => Berhenti) => {
  const [hasil, setHasil] = useState<{ sumber: unknown; data: T } | null>(null);
  const [gagal, setGagal] = useState(false);
  const [kali, setKali] = useState(0);

  useEffect(() => {
    setGagal(false);
    return langganan(
      (data) => setHasil({ sumber: langganan, data }),
      (error) => {
        console.error('Data hub gagal dimuat:', error);
        setGagal(true);
      }
    );
  }, [langganan, kali]);

  // Jangan tampilkan data santri sebelumnya saat berpindah santri
  return { data: hasil?.sumber === langganan ? hasil.data : null, gagal, ulang: useCallback(() => setKali((n) => n + 1), []) };
};

export const useRekaman = <K extends Jenis>(jenis: K, santri: Santri, batas: number | null) => {
  const { store } = useHub();
  return usePantau<Rekaman[K][]>(useCallback((ok, gagal) => store.pantau(jenis, santri, batas, ok, gagal), [store, jenis, santri, batas]));
};

/** Seperti useState, tapi pilihan tetap ada setelah membuka halaman lain lalu kembali. */
export const useIngat = (kunci: string) => {
  const [nilai, setNilai] = useState(() => {
    try { return sessionStorage.getItem(kunci); } catch { return null; }
  });
  const ubah = (baru: string) => {
    setNilai(baru);
    try { sessionStorage.setItem(kunci, baru); } catch { /* penyimpanan diblokir: pilihan cukup di layar ini */ }
  };
  return [nilai, ubah] as const;
};

/** Jalankan aksi simpan dan beri tahu hasilnya. `berhasil` kosong: layarnya sendiri yang memberi tahu. */
export const useAksi = () => {
  const { notify } = useAdminUI();
  const [sibuk, setSibuk] = useState(false);

  const jalankan = async (berhasil: string, aksi: () => Promise<unknown>) => {
    setSibuk(true);
    const hasil = await attempt(berhasil, 'Belum tersimpan. Coba lagi.', aksi);
    setSibuk(false);
    // Getar singkat di HP yang mendukung
    if (hasil.success) navigator.vibrate?.(12);
    if (hasil.message) notify(hasil.message, !hasil.success);
    return hasil.success;
  };

  return { sibuk, jalankan };
};
