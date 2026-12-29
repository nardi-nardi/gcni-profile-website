'use client';

import { useState, type FormEvent } from 'react';
import { collection, addDoc, deleteDoc, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { useData } from '../../services/dataStore';
import type { Video, VideoType } from '../../types';
import { errorMessage } from '../../utils/errorMessage';
import { useAdminUI } from '../../components/admin/useAdminUI';
import {
  Button, CheckField, Empty, Field, FormActions, List, ListRow, LoadError, Loading, Page, PageHeader, Thumb, inputClass
} from '../../components/admin/ui';

type VideoForm = Required<Omit<Video, 'id'>>;

const emptyForm: VideoForm = { title: '', description: '', url: '', type: 'youtube', isPinned: false };

const videoTypes: Record<VideoType, string> = { youtube: 'YouTube', shorts: 'YouTube Shorts', reels: 'Instagram Reels' };

const getThumbnail = (url = '') => {
  const id = url.match(/(?:[?&]v=|youtu\.be\/|\/shorts\/|\/embed\/)([\w-]{11})/)?.[1];
  return id ? `https://i.ytimg.com/vi/${id}/mqdefault.jpg` : null;
};

const AdminVideos = () => {
  const { notify, confirm } = useAdminUI();
  const { status, data: videos = [], refresh, retry } = useData('videos');
  const [formData, setFormData] = useState<VideoForm | null>(null); // null = tampilkan daftar
  const [editId, setEditId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const openForm = (video?: Video) => {
    setEditId(video?.id ?? null);
    setFormData(
      video
        ? {
            title: video.title || '',
            description: video.description || '',
            url: video.url || '',
            type: video.type || 'youtube',
            isPinned: video.isPinned || false
          }
        : emptyForm
    );
    window.scrollTo(0, 0);
  };

  const closeForm = () => {
    setFormData(null);
    setEditId(null);
  };

  const setField = (name: keyof typeof emptyForm, value: string | boolean) =>
    setFormData((prev) => prev && { ...prev, [name]: value });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData) return;
    setSaving(true);
    try {
      if (editId) {
        await updateDoc(doc(db, 'videos', editId), { ...formData, updatedAt: serverTimestamp() });
      } else {
        await addDoc(collection(db, 'videos'), {
          ...formData,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      }
      notify(editId ? 'Perubahan video disimpan.' : 'Video ditambahkan.');
      closeForm();
      refresh();
    } catch (error) {
      console.error('Error saving video:', error);
      notify(`Video gagal disimpan. ${errorMessage(error)}`, true);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (video: Video) => {
    const yes = await confirm({
      title: 'Hapus video ini?',
      body: `“${video.title}” akan hilang dari galeri. Video aslinya di YouTube atau Instagram tetap ada.`,
      action: 'Hapus video',
      danger: true
    });
    if (!yes) return;
    try {
      await deleteDoc(doc(db, 'videos', video.id));
      notify('Video dihapus.');
      refresh();
    } catch (error) {
      console.error('Error deleting video:', error);
      notify(`Video gagal dihapus. ${errorMessage(error)}`, true);
    }
  };

  const togglePin = async (video: Video) => {
    try {
      await updateDoc(doc(db, 'videos', video.id), { isPinned: !video.isPinned, updatedAt: serverTimestamp() });
      notify(video.isPinned ? 'Video dilepas dari beranda.' : 'Video tampil di beranda.');
      refresh();
    } catch (error) {
      console.error('Error toggling pin:', error);
      notify(`Status beranda gagal diubah. ${errorMessage(error)}`, true);
    }
  };

  if (formData) {
    return (
      <Page>
        <PageHeader title={editId ? 'Edit video' : 'Tambah video'} />
        <form onSubmit={handleSubmit} className="max-w-2xl">
          <div className="space-y-6">
            <Field label="Link video" htmlFor="url" hint="Salin dari YouTube, YouTube Shorts, atau Instagram Reels.">
              <input id="url" type="url" value={formData.url} onChange={(e) => setField('url', e.target.value)} placeholder="https://" className={inputClass} required />
            </Field>
            <Field label="Jenis" htmlFor="type">
              <select id="type" value={formData.type} onChange={(e) => setField('type', e.target.value)} className={inputClass}>
                {Object.entries(videoTypes).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </Field>
            <Field label="Judul" htmlFor="title">
              <input id="title" value={formData.title} onChange={(e) => setField('title', e.target.value)} className={inputClass} required />
            </Field>
            <Field label="Deskripsi" optional htmlFor="description">
              <textarea id="description" rows={4} value={formData.description} onChange={(e) => setField('description', e.target.value)} className={inputClass} />
            </Field>
            <CheckField label="Tampilkan di beranda" checked={formData.isPinned} onChange={(e) => setField('isPinned', e.target.checked)} />
          </div>
          <FormActions saving={saving} submitLabel={editId ? 'Simpan perubahan' : 'Tambah video'} onCancel={closeForm} />
        </form>
      </Page>
    );
  }

  return (
    <Page>
      <PageHeader title="Video" note={status === 'ready' ? `${videos.length} video di galeri` : undefined}>
        <Button variant="primary" onClick={() => openForm()}>Tambah video</Button>
      </PageHeader>

      {status === 'loading' && <Loading />}
      {status === 'error' && <LoadError onRetry={retry} />}
      {status === 'ready' && videos.length === 0 && (
        <Empty title="Belum ada video.">Tambahkan link YouTube atau Instagram untuk mengisi galeri.</Empty>
      )}
      {status === 'ready' && videos.length > 0 && (
        <List>
          {videos.map((video) => (
            <ListRow
              key={video.id}
              thumb={<Thumb src={getThumbnail(video.url)} label={videoTypes[video.type]} />}
              title={video.title}
              meta={
                <a href={video.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-brand">
                  Buka di {videoTypes[video.type] || 'tab baru'}
                </a>
              }
              note={video.isPinned && 'Tampil di beranda'}
              actions={
                <>
                  <Button variant="quiet" onClick={() => togglePin(video)}>
                    {video.isPinned ? 'Lepas dari beranda' : 'Tampilkan di beranda'}
                  </Button>
                  <Button variant="quiet" onClick={() => openForm(video)}>Edit</Button>
                  <Button variant="danger" onClick={() => handleDelete(video)}>Hapus</Button>
                </>
              }
            />
          ))}
        </List>
      )}
    </Page>
  );
};

export default AdminVideos;
