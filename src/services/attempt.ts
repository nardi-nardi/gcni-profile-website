import type { ActionResult } from '../types';
import { errorMessage } from '../utils/errorMessage';

/** Jalankan aksi simpan, ubah, atau hapus, dan laporkan hasilnya tanpa melempar error. */
export const attempt = async (done: string, failed: string, action: () => Promise<unknown>): Promise<ActionResult> => {
  try {
    await action();
    return { success: true, message: done };
  } catch (error) {
    console.error(failed, error);
    return { success: false, message: failed, error: errorMessage(error) };
  }
};
