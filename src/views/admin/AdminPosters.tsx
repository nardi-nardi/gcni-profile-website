'use client';

import { useState, type FormEvent } from 'react';
import { collection, addDoc, deleteDoc, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { useData } from '../../services/dataStore';
import type { Poster } from '../../types';
import { errorMessage } from '../../utils/errorMessage';
import { useAdminUI } from '../../components/admin/useAdminUI';
import ImageUpload from '../../components/admin/ImageUpload';
import {
  Button, Empty, Field, FormActions, List, ListRow, LoadError, Loading, Page, PageHeader, Thumb, inputClass
} from '../../components/admin/ui';

const emptyForm = { title: '', description: '', imageUrl: '' };

const AdminPosters = () => {
  const { notify, confirm } = useAdminUI();
  const { status, data: posters = [], refresh, retry } = useData('posters');
  const [formData, setFormData] = useState<typeof emptyForm | null>(null); // null = tampilkan daftar
  const [editId, setEditId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [moving, setMoving] = useState(false);

  const openForm = (poster?: Poster) => {
    setEditId(poster?.id ?? null);
    setFormData(
      poster
        ? { title: poster.title || '', description: poster.description || '', imageUrl: poster.imageUrl || '' }
        : emptyForm
    );
    window.scrollTo(0, 0);
  };

  const closeForm = () => {
    setFormData(null);
    setEditId(null);
  };

  const setField = (name: keyof typeof emptyForm, value: string) =>
    setFormData((prev) => prev && { ...prev, [name]: value });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData) return;
    if (!formData.imageUrl) {
      notify('Upload gambar poster dulu.', true);
      return;
    }
    setSaving(true);
    try {
      if (editId) {
        await updateDoc(doc(db, 'posters', editId), { ...formData, updatedAt: serverTimestamp() });
      } else {
        await addDoc(collection(db, 'posters'), {
          ...formData,
          order: posters.length,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      }
      notify(editId ? 'Perubahan poster disimpan.' : 'Poster ditambahkan.');
      closeForm();
      refresh();
    } catch (error) {
      console.error('Error saving poster:', error);
      notify(`Poster gagal disimpan. ${errorMessage(error)}`, true);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (poster: Poster) => {
    const yes = await confirm({
      title: 'Hapus poster ini?',
      body: `“${poster.title}” akan hilang dari slideshow beranda.`,
      action: 'Hapus poster',
      danger: true
    });
    if (!yes) return;
    try {
      await deleteDoc(doc(db, 'posters', poster.id));
      notify('Poster dihapus.');
      refresh();
    } catch (error) {
      console.error('Error deleting poster:', error);
      notify(`Poster gagal dihapus. ${errorMessage(error)}`, true);
    }
  };

  const movePoster = async (index: number, step: number) => {
    const target = index + step;
    if (target < 0 || target >= posters.length) return;
    setMoving(true);
    try {
      await updateDoc(doc(db, 'posters', posters[index].id), { order: target });
      await updateDoc(doc(db, 'posters', posters[target].id), { order: index });
      await refresh();
    } catch (error) {
      console.error('Error updating order:', error);
      notify(`Urutan gagal diubah. ${errorMessage(error)}`, true);
    } finally {
      setMoving(false);
    }
  };

  if (formData) {
    return (
      <Page>
        <PageHeader title={editId ? 'Edit poster' : 'Tambah poster'} />
        <form onSubmit={handleSubmit} className="max-w-2xl">
          <div className="space-y-6">
            <ImageUpload
              label="Gambar"
              value={formData.imageUrl}
              onChange={(url) => setField('imageUrl', url)}
              onBusyChange={setUploading}
              className="aspect-video w-full object-contain!"
            />
            <Field label="Judul" htmlFor="title">
              <input id="title" value={formData.title} onChange={(e) => setField('title', e.target.value)} className={inputClass} required />
            </Field>
            <Field label="Deskripsi" optional htmlFor="description">
              <textarea id="description" rows={3} value={formData.description} onChange={(e) => setField('description', e.target.value)} className={inputClass} />
            </Field>
          </div>
          <FormActions saving={saving} blocked={uploading} submitLabel={editId ? 'Simpan perubahan' : 'Tambah poster'} onCancel={closeForm} />
        </form>
      </Page>
    );
  }

  return (
    <Page>
      <PageHeader title="Poster" note="Tampil bergantian di beranda, sesuai urutan di bawah.">
        <Button variant="primary" onClick={() => openForm()}>Tambah poster</Button>
      </PageHeader>

      {status === 'loading' && <Loading />}
      {status === 'error' && <LoadError onRetry={retry} />}
      {status === 'ready' && posters.length === 0 && (
        <Empty title="Belum ada poster.">Tambahkan poster untuk mengisi slideshow beranda.</Empty>
      )}
      {status === 'ready' && posters.length > 0 && (
        <List>
          {posters.map((poster, index) => (
            <ListRow
              key={poster.id}
              thumb={<Thumb src={poster.imageUrl} className="h-20 w-32" />}
              title={poster.title}
              meta={poster.description}
              actions={
                <>
                  <Button variant="quiet" disabled={moving || index === 0} onClick={() => movePoster(index, -1)} aria-label={`Naikkan ${poster.title}`}>Naik</Button>
                  <Button variant="quiet" disabled={moving || index === posters.length - 1} onClick={() => movePoster(index, 1)} aria-label={`Turunkan ${poster.title}`}>Turun</Button>
                  <Button variant="quiet" onClick={() => openForm(poster)}>Edit</Button>
                  <Button variant="danger" onClick={() => handleDelete(poster)}>Hapus</Button>
                </>
              }
            />
          ))}
        </List>
      )}
    </Page>
  );
};

export default AdminPosters;
