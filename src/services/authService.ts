import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db, googleProvider } from '../firebase/config';
import type { ActionResult } from '../types';

// Samakan dengan firestore.rules
const SUPER_ADMINS = ['gcniorg@gmail.com'];

/** Admin utama selalu boleh masuk. Admin lain dicari di koleksi admins. */
export const isAdmin = async (email: string | null) => {
  if (!email) return false;
  const address = email.toLowerCase();
  if (SUPER_ADMINS.includes(address)) return true;
  try {
    return (await getDoc(doc(db, 'admins', address))).exists();
  } catch (error) {
    console.error('Error checking admin access:', error);
    return false;
  }
};

const errorCode = (error: unknown) => (error as { code?: string }).code;

const loginErrors: Record<string, string> = {
  'auth/popup-closed-by-user': 'Login dibatalkan oleh user.',
  'auth/popup-blocked': 'Popup diblokir oleh browser. Silakan aktifkan popup untuk domain ini.',
  'auth/network-request-failed': 'Koneksi internet bermasalah. Silakan cek koneksi Anda.'
};

/** Masuk dengan akun Google mana pun. Hak akses diperiksa pemanggil. */
export const signInGoogle = async (): Promise<ActionResult> => {
  try {
    await signInWithPopup(auth, googleProvider);
    return { success: true, message: 'Login berhasil!' };
  } catch (error) {
    console.error('Login error:', error);
    return { success: false, message: loginErrors[errorCode(error) ?? ''] ?? 'Terjadi kesalahan saat login.' };
  }
};

export const loginWithGoogle = async (): Promise<ActionResult> => {
  const result = await signInGoogle();
  if (!result.success || (await isAdmin(auth.currentUser?.email ?? null))) return result;
  await signOut(auth);
  return { success: false, message: 'Akses ditolak! Email Anda tidak terdaftar sebagai admin.' };
};

export const logout = async (): Promise<ActionResult> => {
  try {
    await signOut(auth);
    return { success: true, message: 'Logout berhasil!' };
  } catch (error) {
    console.error('Logout error:', error);
    return { success: false, message: 'Terjadi kesalahan saat logout.' };
  }
};

export const subscribeToAuthChanges = (callback: (user: User | null) => void) => onAuthStateChanged(auth, callback);
