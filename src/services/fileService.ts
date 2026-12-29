import { auth } from '../firebase/config';
import type { UploadedFile } from '../types';

// Worker penyimpanan file (Cloudflare R2), kodenya di workers/gcni
const FILES_URL = 'https://gcni-files.gcni.workers.dev';

const MB = 1024 * 1024;
const JPEG_QUALITY = 0.85;

export const IMAGE_ACCEPT = 'image/jpeg,image/png,image/webp';
export const DOCUMENT_ACCEPT = `${IMAGE_ACCEPT},application/pdf`;

interface RequestOptions {
  method?: string;
  token?: string;
  body?: Blob;
}

export const request = async (path: string, { method = 'GET', token, body }: RequestOptions = {}) => {
  let response: Response;
  try {
    response = await fetch(FILES_URL + path, {
      method,
      body,
      headers: token ? { Authorization: `Bearer ${token}` } : undefined
    });
  } catch {
    throw new Error('Tidak bisa terhubung ke server. Periksa koneksi internet.');
  }
  if (!response.ok) {
    const { error } = await response.json().catch(() => ({}));
    throw new Error(error || 'Server sedang bermasalah. Coba lagi.');
  }
  return response;
};

export const adminToken = async () => {
  if (!auth.currentUser) throw new Error('Silakan login ulang.');
  return auth.currentUser.getIdToken();
};

/** Foto besar diperkecil di perangkat pengguna supaya upload cepat. */
const shrinkImage = async (file: File, maxSide: number): Promise<Blob> => {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error('Foto ini tidak bisa dibaca. Pakai file JPG atau PNG.');
  }
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  if (scale === 1 && file.size <= MB) {
    bitmap.close();
    return file;
  }
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext('2d');
  if (!context) return file;
  context.fillStyle = '#fff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', JPEG_QUALITY));
  return blob && blob.size < file.size ? blob : file;
};

interface Limits {
  accept: string;
  maxSide: number;
  maxSize: number;
}

const prepare = async (file: File, { accept, maxSide, maxSize }: Limits) => {
  if (!accept.split(',').includes(file.type)) {
    throw new Error(accept === IMAGE_ACCEPT ? 'Pakai file JPG, PNG, atau WebP.' : 'Pakai file JPG, PNG, WebP, atau PDF.');
  }
  const body = file.type.startsWith('image/') ? await shrinkImage(file, maxSide) : file;
  if (body.size > maxSize * MB) throw new Error(`Ukuran file maksimal ${maxSize} MB.`);
  return body;
};

/** Upload gambar berita atau poster, hasilnya alamat gambar. */
export const uploadImage = async (file: File): Promise<string> => {
  const body = await prepare(file, { accept: IMAGE_ACCEPT, maxSide: 1920, maxSize: 8 });
  const response = await request('/media', { method: 'POST', token: await adminToken(), body });
  return (await response.json()).url;
};

/** Upload satu berkas pendaftaran. */
export const uploadDocument = async (id: string, token: string, type: string, file: File): Promise<UploadedFile> => {
  const body = await prepare(file, { accept: DOCUMENT_ACCEPT, maxSide: 2200, maxSize: 5 });
  await request(`/registrations/${id}/${type}`, { method: 'PUT', token, body });
  return { name: file.name, size: body.size };
};

export const formatSize = (bytes: number) =>
  bytes >= MB ? `${(bytes / MB).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
