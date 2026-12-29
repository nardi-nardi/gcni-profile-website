import { addDoc, collection, deleteDoc, doc, getCountFromServer, query, serverTimestamp, updateDoc, where } from 'firebase/firestore';
import { db } from '../firebase/config';
import type { ActionResult, Message } from '../types';
import { attempt } from './attempt';

const messages = collection(db, 'messages');

type NewMessage = Pick<Message, 'name' | 'email' | 'phone' | 'subject' | 'message'>;

/** Pesan dari formulir di halaman Kontak. */
export const createMessage = ({ name, email, phone, subject, message }: NewMessage): Promise<ActionResult> =>
  attempt('Pesan berhasil dikirim!', 'Gagal mengirim pesan!', () =>
    addDoc(messages, {
      name,
      email,
      phone: phone || '',
      subject,
      message,
      status: 'unread',
      createdAt: serverTimestamp(),
      readAt: null,
      repliedAt: null
    })
  );

/** Jumlah pesan yang belum dibaca. Hasil null kalau gagal dihitung. */
export const getUnreadCount = async () => {
  try {
    return (await getCountFromServer(query(messages, where('status', '==', 'unread')))).data().count;
  } catch (error) {
    console.error('Error getting unread count:', error);
    return null;
  }
};

export const markAsRead = (id: string) =>
  attempt('Pesan ditandai sudah dibaca.', 'Status pesan gagal diubah.', () =>
    updateDoc(doc(messages, id), { status: 'read', readAt: serverTimestamp() })
  );

export const markAsReplied = (id: string) =>
  attempt('Pesan ditandai sudah dibalas.', 'Status pesan gagal diubah.', () =>
    updateDoc(doc(messages, id), { status: 'replied', repliedAt: serverTimestamp() })
  );

export const deleteMessage = (id: string) =>
  attempt('Pesan berhasil dihapus!', 'Gagal menghapus pesan!', () => deleteDoc(doc(messages, id)));
