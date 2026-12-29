import { doc, getDoc, serverTimestamp, setDoc, updateDoc, writeBatch } from 'firebase/firestore';
import { db } from '../firebase/config';
import type { RegistrationProgress, RegistrationSettings, RegistrationStatus, RegistrationValues, StoredFile } from '../types';
import { adminToken, request } from './fileService';

const registrationRef = (id: string) => doc(db, 'registrations', id);
const statusRef = (id: string) => doc(db, 'registration_status', id);

// ===== Pendaftar =====

/** Nomor pendaftaran baru beserta token upload. */
export const startRegistration = async (): Promise<{ id: string; token: string }> =>
  (await request('/registrations', { method: 'POST' })).json();

/** Token upload untuk pendaftaran yang diminta memperbaiki berkas. */
export const resumeRegistration = async (id: string): Promise<{ token: string }> =>
  (await request(`/registrations/${id}/resume`, { method: 'POST' })).json();

export const getRegistrationStatus = async (id: string) => {
  const snapshot = await getDoc(statusRef(id));
  return snapshot.exists() ? (snapshot.data() as RegistrationProgress) : null;
};

type Submission = RegistrationValues & { tahunAjaran: string; persetujuan: true };

export const submitRegistration = async (id: string, data: Submission) => {
  const batch = writeBatch(db);
  batch.set(registrationRef(id), { ...data, createdAt: serverTimestamp() });
  batch.set(statusRef(id), { status: 'baru', note: '', updatedAt: serverTimestamp() });
  try {
    await batch.commit();
  } catch (error) {
    // Koneksi bisa putus setelah data tersimpan. Pastikan dulu sebelum dianggap gagal.
    const saved = await getRegistrationStatus(id).catch(() => null);
    if (!saved) throw error;
  }
};

export const reportFixed = (id: string) => updateDoc(statusRef(id), { status: 'dikirim_ulang', updatedAt: serverTimestamp() });

// ===== Admin =====

export const updateRegistrationStatus = (id: string, status: RegistrationStatus, note: string) =>
  setDoc(statusRef(id), { status, note, updatedAt: serverTimestamp() });

export const getFiles = async (id: string): Promise<StoredFile[]> =>
  (await (await request(`/registrations/${id}`, { token: await adminToken() })).json()).files;

export const getFileBlob = async (id: string, type: string) =>
  (await request(`/registrations/${id}/${type}`, { token: await adminToken() })).blob();

export const deleteRegistration = async (id: string) => {
  await request(`/registrations/${id}`, { method: 'DELETE', token: await adminToken() });
  const batch = writeBatch(db);
  batch.delete(registrationRef(id));
  batch.delete(statusRef(id));
  await batch.commit();
};

export const saveSettings = (settings: RegistrationSettings) => setDoc(doc(db, 'settings', 'registration'), settings);
