import { addDoc, collection, deleteDoc, doc, serverTimestamp, updateDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import type { NewsForm } from '../types';
import { attempt } from './attempt';

const news = collection(db, 'news');

const toDocument = (form: NewsForm) => ({
  ...form,
  tags: form.tags.split(',').map((tag) => tag.trim()).filter(Boolean),
  updatedAt: serverTimestamp()
});

export const createNews = (form: NewsForm) =>
  attempt('Berita berhasil ditambahkan!', 'Gagal menambahkan berita!', () =>
    addDoc(news, { ...toDocument(form), createdAt: serverTimestamp() })
  );

export const updateNews = (id: string, form: NewsForm) =>
  attempt('Berita berhasil diupdate!', 'Gagal mengupdate berita!', () => updateDoc(doc(news, id), toDocument(form)));

export const deleteNews = (id: string) =>
  attempt('Berita berhasil dihapus!', 'Gagal menghapus berita!', () => deleteDoc(doc(news, id)));

export const togglePinNews = (id: string, isPinned: boolean) =>
  attempt(
    isPinned ? 'Berita berhasil di-pin!' : 'Pin berita berhasil dihapus!',
    'Gagal mengubah status pin berita!',
    () => updateDoc(doc(news, id), { isPinned, updatedAt: serverTimestamp() })
  );
