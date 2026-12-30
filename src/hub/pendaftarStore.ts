import { doc, getDoc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { emptyValues } from '../data/registrationData';
import { uploadDocument } from '../services/fileService';
import { getRegistrationStatus, startRegistration, submitRegistration } from '../services/registrationService';
import type { RegistrationProgress, RegistrationValues, UploadedFile } from '../types';

export interface Anak {
  nomor: string;
  nama: string;
}

export interface Sesi {
  id: string;
  token: string;
  startedAt: number;
}

export interface Draf {
  /** Pendaftaran yang sudah terkirim dari akun ini. */
  anak: Anak[];
  langkah: number;
  isian: RegistrationValues;
  berkas: Record<string, UploadedFile>;
  sesi: Sesi | null;
}

export interface Gudang {
  muat: () => Promise<Draf>;
  simpan: (draf: Draf) => Promise<void>;
  cek: (nomor: string) => Promise<RegistrationProgress | null>;
  pantau: (nomor: string, onData: (data: RegistrationProgress | null) => void, onError: (error: Error) => void) => () => void;
  mulai: typeof startRegistration;
  unggah: typeof uploadDocument;
  kirim: typeof submitRegistration;
}

export const drafKosong: Draf = { anak: [], langkah: 0, isian: emptyValues, berkas: {}, sesi: null };

/** Draf tersimpan di `pendaftar/{email}`, hanya bisa dibuka pemilik akunnya. */
export const gudangPendaftar = (email: string): Gudang => {
  const ref = doc(db, 'pendaftar', email);
  return {
    muat: async () => {
      const data = (await getDoc(ref)).data() as Partial<Draf> | undefined;
      return {
        anak: data?.anak ?? [],
        langkah: data?.langkah ?? 0,
        isian: { ...emptyValues, ...data?.isian },
        berkas: data?.berkas ?? {},
        sesi: data?.sesi ?? null
      };
    },
    simpan: (draf) => setDoc(ref, { ...draf, diperbarui: serverTimestamp() }),
    cek: getRegistrationStatus,
    pantau: (nomor, onData, onError) =>
      onSnapshot(
        doc(db, 'registration_status', nomor),
        (snapshot) => onData(snapshot.exists() ? (snapshot.data({ serverTimestamps: 'estimate' }) as RegistrationProgress) : null),
        onError
      ),
    mulai: startRegistration,
    unggah: uploadDocument,
    kirim: submitRegistration
  };
};
