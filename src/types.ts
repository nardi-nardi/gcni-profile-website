import type { Timestamp } from 'firebase/firestore';

export interface News {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  /** YYYY-MM-DD */
  date: string;
  author: string;
  image: string;
  content: string;
  tags: string[];
  isPinned?: boolean;
}

/** Isian form berita. Tag ditulis dipisah koma. */
export type NewsForm = Omit<News, 'id' | 'tags' | 'isPinned'> & { tags: string; isPinned: boolean };

export interface Poster {
  id: string;
  title: string;
  description?: string;
  imageUrl: string;
  order: number;
}

export type VideoType = 'youtube' | 'shorts' | 'reels';

export interface Video {
  id: string;
  title: string;
  description?: string;
  url: string;
  type: VideoType;
  isPinned?: boolean;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: 'unread' | 'read' | 'replied';
  createdAt: Timestamp | null;
  repliedAt: Timestamp | null;
}

export type RegistrationStatus =
  | 'baru'
  | 'perbaikan'
  | 'dikirim_ulang'
  | 'diverifikasi'
  | 'diterima'
  | 'daftar_ulang'
  | 'ditolak';

/** Isian formulir pendaftaran. */
export interface RegistrationValues {
  jenjang: string;
  kelas: string;
  namaLengkap: string;
  jenisKelamin: string;
  tempatLahir: string;
  tanggalLahir: string;
  nisn: string;
  asalSekolah: string;
  alamat: string;
  bacaanQuran: string;
  hafalan: string;
  namaAyah: string;
  pekerjaanAyah: string;
  namaIbu: string;
  pekerjaanIbu: string;
  namaWali: string;
  whatsapp: string;
  email: string;
  catatan: string;
}

export interface RegistrationProgress {
  status: RegistrationStatus;
  note: string;
  updatedAt: Timestamp | null;
}

export interface Registration extends RegistrationValues, RegistrationProgress {
  id: string;
  tahunAjaran: string;
  persetujuan: boolean;
  createdAt: Timestamp | null;
}

export interface RegistrationSettings {
  isOpen?: boolean;
  tahunAjaran?: string;
  biaya?: string;
  rekening?: string;
}

/** Berkas yang baru diupload pendaftar. */
export interface UploadedFile {
  name: string;
  size: number;
}

/** Berkas pendaftar di penyimpanan, dilihat admin. */
export interface StoredFile {
  type: string;
  size: number;
  uploadedAt: string;
}

/** Hasil aksi simpan, ubah, atau hapus. */
export interface ActionResult {
  success: boolean;
  message: string;
  error?: string;
}
