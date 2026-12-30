import {
  Timestamp, addDoc, collection, collectionGroup, deleteDoc, doc, getDoc, getDocs, limit, onSnapshot, orderBy, query, serverTimestamp,
  setDoc, updateDoc, where, writeBatch, type DocumentData, type QueryConstraint, type QueryDocumentSnapshot
} from 'firebase/firestore';
import { db } from '../firebase/config';
import { isAdmin } from '../services/authService';
import {
  idTetap, jejakTahap, type DataIzin, type DataSantri, type DataTagihan, type Isian, type Izin, type Jenis, type Pegawai, type Peran,
  type PeranPegawai, type Rekaman, type Rekening, type Santri, type Tagihan, type TahapIzin
} from './types';

export type Gagal = (error: unknown) => void;
export type Berhenti = () => void;

export interface HubStore {
  email: string;
  /** Foto akun Google yang sedang masuk. */
  foto: string;
  /** Peran yang dimiliki akun ini, santri yang boleh dibuka lewat tiap peran, dan pelajaran yang diajar sebagai guru. */
  masuk: () => Promise<{ daftarPeran: Peran[]; santri: Santri[]; mapel: string[] }>;
  /** Terbaru di atas, dan dipanggil lagi setiap kali datanya berubah. */
  pantau: <K extends Jenis>(jenis: K, santri: Santri, batas: number | null, ok: (data: Rekaman[K][]) => void, gagal: Gagal) => Berhenti;
  pantauIzin: (peran: Peran, santri: Santri[], ok: (data: Izin[]) => void, gagal: Gagal) => Berhenti;
  /** Absensi satu per hari dan rapor satu per semester, jadi mencatat ulang menimpa yang lama. */
  tambah: <K extends Jenis>(jenis: K, santriId: string, data: Isian<K>) => Promise<unknown>;
  /** Nilai satu kelas. `kunci` jadi id-nya, jadi mengulang simpan yang terputus tidak membuat nilai dobel. */
  tambahNilai: (kunci: string, semua: { santriId: string; data: Isian<'nilai'> }[]) => Promise<unknown>;
  hapus: (jenis: Jenis, santriId: string, id: string) => Promise<unknown>;
  ajukanIzin: (santri: Santri, data: DataIzin) => Promise<unknown>;
  majukanIzin: (izin: Izin, tahap: Exclude<TahapIzin, 'ustadz'>, alasanTolak?: string) => Promise<unknown>;
  /** Tagihan milik santri ini, atau semua yang belum lunas kalau `santri` null. */
  pantauTagihan: (santri: Santri[] | null, ok: (data: Tagihan[]) => void, gagal: Gagal) => Berhenti;
  /** Santri yang sudah punya tagihan berjudul sama dilewati. Hasilnya jumlah tagihan yang dibuat. */
  buatTagihan: (santriId: string[], data: DataTagihan) => Promise<number>;
  laporBayar: (tagihan: Tagihan, pengirim: string) => Promise<unknown>;
  putuskanTagihan: (tagihan: Tagihan, status: 'lunas' | 'gagal') => Promise<unknown>;
  hapusTagihan: (tagihan: Tagihan) => Promise<unknown>;
  ambilRekening: () => Promise<Rekening | null>;
  simpanRekening: (data: Rekening) => Promise<unknown>;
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

const bacaTagihan = (item: QueryDocumentSnapshot<DocumentData>) => {
  const data = isi(item);
  const cap = (nama: 'bayar' | 'lunas') => data[nama] && { [nama]: { ...data[nama], waktu: milidetik(data[nama].waktu) } };
  return { ...data, id: item.id, santriId: item.ref.parent.parent?.id ?? '', dibuat: milidetik(data.dibuat), ...cap('bayar'), ...cap('lunas') } as Tagihan;
};

/** Id dari judulnya, supaya satu santri tidak ditagih dua kali untuk hal yang sama. */
export const idTagihan = (judul: string) => judul.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'tagihan';

/** Data asli di Firestore. Hak aksesnya dijaga firestore.rules. */
export const bukaFirestore = (alamat: string, foto: string): HubStore => {
  const email = alamat.toLowerCase();
  const santriRef = collection(db, 'santri');
  const rekaman = (jenis: Jenis | 'izin' | 'tagihan', santriId: string) => collection(db, 'santri', santriId, jenis);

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
      const kelas = jabatan.includes('guru') ? ((pegawai.data()?.kelas ?? []) as string[]) : [];
      const [semua, diajar, sekelas, anak, sendiri] = await Promise.all([
        admin ? cari('admin') : [],
        jabatan.includes('ustadz') ? cari('ustadz', where('ustadz', 'array-contains', email)) : [],
        // Satu permintaan per kelas, supaya cocok dengan pemeriksaan di firestore.rules
        Promise.all(kelas.map((item) => cari('guru', where('kelas', '==', item)))).then((hasil) => hasil.flat()),
        cari('wali', where('wali', 'array-contains', email)),
        cari('santri', where('akun', '==', email))
      ]);
      void simpanFoto(sendiri);
      const punya: Record<Peran, boolean> = {
        admin, ustadz: jabatan.includes('ustadz'), guru: jabatan.includes('guru'), security: jabatan.includes('security'), wali: anak.length > 0, santri: sendiri.length > 0
      };
      return {
        daftarPeran: (Object.keys(punya) as Peran[]).filter((peran) => punya[peran]),
        santri: [...semua, ...diajar, ...sekelas, ...anak, ...sendiri].sort(urutNama),
        mapel: (pegawai.data()?.mapel ?? []) as string[]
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
      if (peran === 'guru' || santri.length === 0) {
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
      const id = idTetap(data);
      return id ? setDoc(doc(rekaman(jenis, santriId), id), baru) : addDoc(rekaman(jenis, santriId), baru);
    },

    tambahNilai: async (kunci, semua) => {
      await Promise.all(semua.map(({ santriId, data }) => setDoc(doc(rekaman('nilai', santriId), kunci), { ...data, oleh: email, dibuat: serverTimestamp() })));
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

    pantauTagihan: (santri, ok, gagal) => {
      const urut = (a: Tagihan, b: Tagihan) => a.tempo.localeCompare(b.tempo) || a.judul.localeCompare(b.judul, 'id');
      if (!santri) {
        const terbuka = query(collectionGroup(db, 'tagihan'), where('status', 'in', ['belum', 'periksa', 'gagal']));
        return onSnapshot(terbuka, (hasil) => ok(hasil.docs.map(bacaTagihan).sort(urut)), gagal);
      }
      if (santri.length === 0) {
        ok([]);
        return () => {};
      }
      const terkumpul = new Map<string, Tagihan[]>();
      const berhenti = santri.map(({ id }) =>
        onSnapshot(
          rekaman('tagihan', id),
          (hasil) => {
            terkumpul.set(id, hasil.docs.map(bacaTagihan));
            if (terkumpul.size === santri.length) ok([...terkumpul.values()].flat().sort(urut));
          },
          gagal
        )
      );
      return () => berhenti.forEach((henti) => henti());
    },

    buatTagihan: async (santriId, data) => {
      const semua = santriId.map((id) => doc(rekaman('tagihan', id), idTagihan(data.judul)));
      const ada = await Promise.all(semua.map((ref) => getDoc(ref)));
      const baru = semua.filter((_, i) => !ada[i].exists());
      for (let i = 0; i < baru.length; i += 400) {
        const paket = writeBatch(db);
        baru.slice(i, i + 400).forEach((ref) => paket.set(ref, { ...data, status: 'belum', oleh: email, dibuat: serverTimestamp() }));
        await paket.commit();
      }
      return baru.length;
    },

    laporBayar: ({ santriId, id }, pengirim) =>
      updateDoc(doc(rekaman('tagihan', santriId), id), { status: 'periksa', bayar: { pengirim, oleh: email, waktu: serverTimestamp() } }),
    putuskanTagihan: ({ santriId, id }, status) =>
      updateDoc(doc(rekaman('tagihan', santriId), id), { status, ...(status === 'lunas' && { lunas: { oleh: email, waktu: serverTimestamp() } }) }),
    hapusTagihan: ({ santriId, id }) => deleteDoc(doc(rekaman('tagihan', santriId), id)),
    ambilRekening: async () => ((await getDoc(doc(db, 'pengaturan', 'rekening'))).data() as Rekening | undefined) ?? null,
    simpanRekening: (data) => setDoc(doc(db, 'pengaturan', 'rekening'), data),

    simpanSantri: (id, data) => (id ? setDoc(doc(santriRef, id), data) : addDoc(santriRef, data)),

    hapusSantri: async (id) => {
      const semua = await Promise.all((['setoran', 'absensi', 'izin', 'catatan', 'nilai', 'rapor', 'tagihan'] as const).map((jenis) => getDocs(rekaman(jenis, id))));
      await Promise.all(semua.flatMap((hasil) => hasil.docs.map((item) => deleteDoc(item.ref))));
      await deleteDoc(doc(santriRef, id));
    },

    ambilPegawai: async () =>
      (await getDocs(collection(db, 'pegawai'))).docs.map((item) => ({ ...(item.data() as Omit<Pegawai, 'email'>), email: item.id })).sort(urutNama),
    simpanPegawai: ({ email: id, ...data }) => setDoc(doc(db, 'pegawai', id), data),
    hapusPegawai: (id) => deleteDoc(doc(db, 'pegawai', id))
  };
};
