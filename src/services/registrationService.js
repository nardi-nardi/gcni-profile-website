import { doc, getDoc, serverTimestamp, setDoc, updateDoc, writeBatch } from 'firebase/firestore';
import { db } from '../firebase/config';
import { adminToken, request } from './fileService';

const registrationRef = (id) => doc(db, 'registrations', id);
const statusRef = (id) => doc(db, 'registration_status', id);

// ===== Pendaftar =====

/** Nomor pendaftaran baru beserta token upload. */
export const startRegistration = async () => (await request('/registrations', { method: 'POST' })).json();

/** Token upload untuk pendaftaran yang diminta memperbaiki berkas. */
export const resumeRegistration = async (id) => (await request(`/registrations/${id}/resume`, { method: 'POST' })).json();

export const getRegistrationStatus = async (id) => {
  const snapshot = await getDoc(statusRef(id));
  return snapshot.exists() ? snapshot.data() : null;
};

export const submitRegistration = async (id, data) => {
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

export const reportFixed = (id) => updateDoc(statusRef(id), { status: 'dikirim_ulang', updatedAt: serverTimestamp() });

// ===== Admin =====

export const updateRegistrationStatus = (id, status, note) =>
  setDoc(statusRef(id), { status, note, updatedAt: serverTimestamp() });

export const getFiles = async (id) => (await (await request(`/registrations/${id}`, { token: await adminToken() })).json()).files;

export const getFileBlob = async (id, type) => (await request(`/registrations/${id}/${type}`, { token: await adminToken() })).blob();

export const deleteRegistration = async (id) => {
  await request(`/registrations/${id}`, { method: 'DELETE', token: await adminToken() });
  const batch = writeBatch(db);
  batch.delete(registrationRef(id));
  batch.delete(statusRef(id));
  await batch.commit();
};

export const saveSettings = (settings) => setDoc(doc(db, 'settings', 'registration'), settings);
