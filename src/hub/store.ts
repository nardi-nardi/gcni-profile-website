import {
  Timestamp, addDoc, collection, collectionGroup, deleteDoc, doc, getDoc, getDocs, limit, onSnapshot, orderBy, query, serverTimestamp,
  setDoc, updateDoc, where, type DocumentData, type QueryConstraint, type QueryDocumentSnapshot
} from 'firebase/firestore';
import { db } from '../firebase/config';
import { isAdmin } from '../services/authService';
import {
  jejakTahap, type DataIzin, type DataSantri, type Isian, type Izin, type Jenis, type Pegawai, type Peran, type PeranPegawai, type Rekaman,
  type Santri, type TahapIzin
} from './types';

export type Gagal = (error: unknown) => void;
export type Berhenti = () => void;

export interface HubStore {
  email: string;
  /** Foto akun Google yang sedang masuk. */
  foto: string;
  /** Peran yang dimiliki akun ini, beserta santri yang boleh dibuka lewat tiap peran. */
  masuk: () => Promise<{ daftarPeran: Peran[]; santri: Santri[] }>;
  /** Terbaru di atas, dan dipanggil lagi setiap kali datanya berubah. */
  pantau: <K extends Jenis>(jenis: K, santri: Santri, batas: number | null, ok: (data: Rekaman[K][]) => void, gagal: Gagal) => Berhenti;
  pantauIzin: (peran: Peran, santri: Santri[], ok: (data: Izin[]) => void, gagal: Gagal) => Berhenti;
  /** Absensi disimpan satu per hari, jadi mencatat ulang menimpa yang lama. */
  tambah: <K extends Jenis>(jenis: K, santriId: string, data: Isian<K>) => Promise<unknown>;
  hapus: (jenis: Jenis, santriId: string, id: string) => Promise<unknown>;
  ajukanIzin: (santri: Santri, data: DataIzin) => Promise<unknown>;
  majukanIzin: (izin: Izin, tahap: Exclude<TahapIzin, 'ustadz'>, alasanTolak?: string) => Promise<unknown>;
  simpanSantri: (id: string | null, data: DataSantri) => Promise<unknown>;
  /** Menghapus santri beserta semua catatannya. */
  hapusSantri: (id: string) => Promise<unknown>;
  ambilPegawai: () => Promise<Pegawai[]>;
  simpanPegawai: (data: Pegawai) => Promise<unknown>;
  hapusPegawai: (email: string) => Promise<unknown>;
}

export const urutNama = <T extends { nama: string }>(a: T, b: T) => a.nama.localeCompare(b.nama, 'id');

const milidetik = (waktu: unknown) => (waktu instanceof Timestamp ? waktu.toMillis() : 0);
const isi = (item: QueryDocumentSnapshot<DocumentData>) => item.data({ serverTimestamps: 'estimate' });

const bacaIzin = (item: QueryDocumentSnapshot<DocumentData>) => {
  const data = isi(item);
  const jejak = Object.entries((data.jejak ?? {}) as Record<string, { oleh: string; waktu: unknown }>);
  return {
    ...data,
    id: item.id,
    santriId: item.ref.parent.parent?.id ?? '',
    dibuat: milidetik(data.dibuat),
    jejak: Object.fromEntries(jejak.map(([kunci, langkah]) => [kunci, { ...langkah, waktu: milidetik(langkah.waktu) }]))
  } as Izin;
};

/** Data asli di Firestore. Hak aksesnya dijaga firestore.rules. */
export const bukaFirestore = (alamat: string, foto: string): HubStore => {
  const email = alamat.toLowerCase();
  const santriRef = collection(db, 'santri');
  const rekaman = (jenis: Jenis | 'izin', santriId: string) => collection(db, 'santri', santriId, jenis);

  const cari = async (peran: Peran, ...syarat: QueryConstraint[]) =>
    (await getDocs(query(santriRef, ...syarat))).docs.map((item) => ({ ...(item.data() as DataSantri), id: item.id, peran }));

  // Santri menyimpan fotonya sendiri, supaya tampil di halaqah dan di hub orang tuanya
  const simpanFoto = async (sendiri: Santri[]) => {
    if (!foto.startsWith('https://lh3.googleusercontent.com/')) return;
    try {
      await Promise.all(sendiri.filter((item) => item.foto !== foto).map(({ id }) => updateDoc(doc(santriRef, id), { foto })));
    } catch (error) {
      console.warn('Foto belum tersimpan:', error);
    }
  };

  return {
    email,
    foto,

    masuk: async () => {
      const [utama, pegawai] = await Promise.all([isAdmin(email), getDoc(doc(db, 'pegawai', email))]);
      const jabatan = (pegawai.data()?.peran ?? []) as PeranPegawai[];
      const admin = utama || jabatan.includes('admin');
      const [semua, diajar, anak, sendiri] = await Promise.all([
        admin ? cari('admin') : [],
        jabatan.includes('ustadz') ? cari('ustadz', where('ustadz', 'array-contains', email)) : [],
        cari('wali', where('wali', 'array-contains', email)),
        cari('santri', where('akun', '==', email))
      ]);
      void simpanFoto(sendiri);
      const punya: Record<Peran, boolean> = {
        admin, ustadz: jabatan.includes('ustadz'), security: jabatan.includes('security'), wali: anak.length > 0, santri: sendiri.length > 0
      };
      return {
        daftarPeran: (Object.keys(punya) as Peran[]).filter((peran) => punya[peran]),
        santri: [...semua, ...diajar, ...anak, ...sendiri].sort(urutNama)
      };
    },

    pantau: <K extends Jenis>(jenis: K, santri: Santri, batas: number | null, ok: (data: Rekaman[K][]) => void, gagal: Gagal) => {
      const syarat: QueryConstraint[] = [];
      if (jenis === 'catatan' && (santri.peran === 'wali' || santri.peran === 'santri')) {
        // Harus sama dengan yang diizinkan firestore.rules, kalau tidak permintaannya ditolak
        syarat.push(where('dibagikan', '==', true));
        if (santri.peran === 'santri') syarat.push(where('jenis', '==', 'prestasi'));
      } else {
        syarat.push(orderBy('dibuat', 'desc'));
        if (batas) syarat.push(limit(batas));
      }
      return onSnapshot(
        query(rekaman(jenis, santri.id), ...syarat),
        (hasil) => {
          const data = hasil.docs.map((item) => {
            const catat = isi(item);
            return { ...catat, id: item.id, dibuat: milidetik(catat.dibuat) } as Rekaman[K];
          });
          ok(data.sort((a, b) => b.dibuat - a.dibuat));
        },
        gagal
      );
    },

    pantauIzin: (peran, santri, ok, gagal) => {
      if (peran === 'admin' || peran === 'security') {
        const semua = collectionGroup(db, 'izin');
        const pilihan = peran === 'admin' ? query(semua, orderBy('dibuat', 'desc'), limit(200)) : query(semua, where('tahap', 'in', ['security', 'keluar']));
        return onSnapshot(pilihan, (hasil) => ok(hasil.docs.map(bacaIzin).sort((a, b) => b.dibuat - a.dibuat)), gagal);
      }
      if (santri.length === 0) {
        ok([]);
        return () => {};
      }
      const terkumpul = new Map<string, Izin[]>();
      const berhenti = santri.map(({ id }) =>
        onSnapshot(
          query(rekaman('izin', id), orderBy('dibuat', 'desc'), limit(10)),
          (hasil) => {
            terkumpul.set(id, hasil.docs.map(bacaIzin));
            if (terkumpul.size === santri.length) ok([...terkumpul.values()].flat().sort((a, b) => b.dibuat - a.dibuat));
          },
          gagal
        )
      );
      return () => berhenti.forEach((henti) => henti());
    },

    tambah: (jenis, santriId, data) => {
      const baru = { ...data, oleh: email, dibuat: serverTimestamp() };
      return jenis === 'absensi' ? setDoc(doc(rekaman(jenis, santriId), data.tanggal), baru) : addDoc(rekaman(jenis, santriId), baru);
    },

    hapus: (jenis, santriId, id) => deleteDoc(doc(rekaman(jenis, santriId), id)),

    ajukanIzin: ({ id, nama, kelas, putri }, data) =>
      addDoc(rekaman('izin', id), { ...data, nama, kelas, putri, tahap: 'ustadz', alasanTolak: '', jejak: {}, oleh: email, dibuat: serverTimestamp() }),

    majukanIzin: (izin, tahap, alasanTolak) =>
      updateDoc(doc(rekaman('izin', izin.santriId), izin.id), {
        tahap,
        [`jejak.${jejakTahap[tahap]}`]: { oleh: email, waktu: serverTimestamp() },
        ...(tahap === 'ditolak' && { alasanTolak })
      }),

    simpanSantri: (id, data) => (id ? setDoc(doc(santriRef, id), data) : addDoc(santriRef, data)),

    hapusSantri: async (id) => {
      const semua = await Promise.all((['setoran', 'absensi', 'izin', 'catatan'] as const).map((jenis) => getDocs(rekaman(jenis, id))));
      await Promise.all(semua.flatMap((hasil) => hasil.docs.map((item) => deleteDoc(item.ref))));
      await deleteDoc(doc(santriRef, id));
    },

    ambilPegawai: async () =>
      (await getDocs(collection(db, 'pegawai'))).docs.map((item) => ({ ...(item.data() as Omit<Pegawai, 'email'>), email: item.id })).sort(urutNama),
    simpanPegawai: ({ email: id, ...data }) => setDoc(doc(db, 'pegawai', id), data),
    hapusPegawai: (id) => deleteDoc(doc(db, 'pegawai', id))
  };
};
