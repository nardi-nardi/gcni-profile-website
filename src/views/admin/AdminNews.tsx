'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useData } from '../../services/dataStore';
import { createNews, updateNews, deleteNews, togglePinNews } from '../../services/newsService';
import type { News, NewsForm } from '../../types';
import { useAdminUI } from '../../components/admin/useAdminUI';
import ImageUpload from '../../components/admin/ImageUpload';
import {
  Button, CheckField, Empty, Field, FormActions, List, ListRow, LoadError, Loading, Page, PageHeader, Thumb, inputClass
} from '../../components/admin/ui';

const categories = ['Pendaftaran', 'Prestasi', 'Kegiatan', 'Program', 'Beasiswa', 'Pengumuman'];

const emptyForm: NewsForm = {
  slug: '',
  title: '',
  excerpt: '',
  category: 'Pendaftaran',
  date: '',
  author: 'Admin GCNI',
  image: '',
  content: '',
  tags: '',
  isPinned: false
};

const toSlug = (text: string) =>
  text.toLowerCase().normalize('NFKD').replace(/[^a-z0-9\s-]/g, '').trim().replace(/[\s-]+/g, '-');

const formatDate = (value: string) => {
  const date = new Date(value);
  if (!value || Number.isNaN(date.getTime())) return 'Tanpa tanggal';
  return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
};

const AdminNews = () => {
  const { notify, confirm } = useAdminUI();
  const { status, data: newsList = [], refresh, retry } = useData('news');
  const [formData, setFormData] = useState<NewsForm | null>(null); // null = tampilkan daftar
  const [editId, setEditId] = useState<string | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const openForm = (news?: News) => {
    setEditId(news?.id ?? null);
    setSlugTouched(Boolean(news));
    setFormData(
      news
        ? {
            slug: news.slug || '',
            title: news.title || '',
            excerpt: news.excerpt || '',
            category: news.category || 'Pendaftaran',
            date: news.date || '',
            author: news.author || '',
            image: news.image || '',
            content: news.content || '',
            tags: (news.tags ?? []).join(', '),
            isPinned: news.isPinned || false
          }
        : emptyForm
    );
    window.scrollTo(0, 0);
  };

  const closeForm = () => {
    setFormData(null);
    setEditId(null);
  };

  const update = (changes: Partial<NewsForm>) => setFormData((prev) => prev && { ...prev, ...changes });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === 'slug') setSlugTouched(true);
    update({ [name]: value, ...(name === 'title' && !slugTouched && { slug: toSlug(value) }) });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData) return;
    if (!formData.image) {
      notify('Upload gambar berita dulu.', true);
      return;
    }
    setSaving(true);
    const result = editId ? await updateNews(editId, formData) : await createNews(formData);
    setSaving(false);

    if (!result.success) {
      notify(`${result.message} ${result.error}`, true);
      return;
    }
    notify(editId ? 'Perubahan berita disimpan.' : 'Berita diterbitkan.');
    closeForm();
    refresh();
  };

  const handleDelete = async (news: News) => {
    const yes = await confirm({
      title: 'Hapus berita ini?',
      body: `“${news.title}” akan hilang dari situs dan tidak bisa dikembalikan.`,
      action: 'Hapus berita',
      danger: true
    });
    if (!yes) return;
    const result = await deleteNews(news.id);
    notify(result.success ? 'Berita dihapus.' : `${result.message} ${result.error}`, !result.success);
    if (result.success) refresh();
  };

  const handleTogglePin = async (news: News) => {
    const result = await togglePinNews(news.id, !news.isPinned);
    if (!result.success) {
      notify(`${result.message} ${result.error}`, true);
      return;
    }
    notify(news.isPinned ? 'Berita dilepas dari beranda.' : 'Berita tampil di beranda.');
    refresh();
  };

  if (formData) {
    return (
      <Page>
        <PageHeader title={editId ? 'Edit berita' : 'Tulis berita'} />
        <form onSubmit={handleSubmit}>
          <div className="grid gap-x-10 gap-y-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
            <div className="space-y-6">
              <Field label="Judul" htmlFor="title">
                <input id="title" name="title" value={formData.title} onChange={handleChange} className={inputClass} required />
              </Field>
              <Field label="Alamat halaman" htmlFor="slug" hint={editId ? undefined : 'Terisi otomatis dari judul.'}>
                <input id="slug" name="slug" value={formData.slug} onChange={handleChange} className={inputClass} required />
              </Field>
              <Field label="Ringkasan" htmlFor="excerpt" hint="Satu atau dua kalimat, tampil di daftar berita.">
                <textarea id="excerpt" name="excerpt" rows={3} value={formData.excerpt} onChange={handleChange} className={inputClass} required />
              </Field>
              <Field label="Isi berita" htmlFor="content" hint="Format HTML, misalnya <h2>, <p>, <ul>, <li>, <strong>.">
                <textarea id="content" name="content" rows={16} value={formData.content} onChange={handleChange} className={`${inputClass} font-mono text-sm! leading-relaxed`} required />
              </Field>
            </div>

            <div className="space-y-6">
              <Field label="Kategori" htmlFor="category">
                <select id="category" name="category" value={formData.category} onChange={handleChange} className={inputClass} required>
                  {categories.map((category) => <option key={category}>{category}</option>)}
                </select>
              </Field>
              <Field label="Tanggal" htmlFor="date">
                <input id="date" type="date" name="date" value={formData.date} onChange={handleChange} className={inputClass} required />
              </Field>
              <Field label="Penulis" htmlFor="author">
                <input id="author" name="author" value={formData.author} onChange={handleChange} className={inputClass} required />
              </Field>
              <ImageUpload
                label="Gambar"
                value={formData.image}
                onChange={(image) => update({ image })}
                onBusyChange={setUploading}
              />
              <Field label="Tag" optional htmlFor="tags" hint="Pisahkan dengan koma.">
                <input id="tags" name="tags" value={formData.tags} onChange={handleChange} className={inputClass} />
              </Field>
              <CheckField
                label="Tampilkan di beranda"
                hint="Beranda memuat 3 berita terbaru yang ditandai."
                checked={formData.isPinned}
                onChange={(e) => update({ isPinned: e.target.checked })}
              />
            </div>
          </div>
          <FormActions saving={saving} blocked={uploading} submitLabel={editId ? 'Simpan perubahan' : 'Terbitkan'} onCancel={closeForm} />
        </form>
      </Page>
    );
  }

  return (
    <Page>
      <PageHeader title="Berita" note={status === 'ready' ? `${newsList.length} berita di situs` : undefined}>
        <Button variant="primary" onClick={() => openForm()}>Tulis berita</Button>
      </PageHeader>

      {status === 'loading' && <Loading />}
      {status === 'error' && <LoadError onRetry={retry} />}
      {status === 'ready' && newsList.length === 0 && (
        <Empty title="Belum ada berita.">Berita yang kamu tulis akan muncul di sini dan di halaman Berita.</Empty>
      )}
      {status === 'ready' && newsList.length > 0 && (
        <List>
          {newsList.map((news) => (
            <ListRow
              key={news.id}
              thumb={<Thumb src={news.image} />}
              title={news.title}
              meta={`${news.category}, ${formatDate(news.date)}`}
              note={news.isPinned && 'Tampil di beranda'}
              actions={
                <>
                  <Button variant="quiet" onClick={() => handleTogglePin(news)}>
                    {news.isPinned ? 'Lepas dari beranda' : 'Tampilkan di beranda'}
                  </Button>
                  <Button variant="quiet" onClick={() => openForm(news)}>Edit</Button>
                  <Button variant="danger" onClick={() => handleDelete(news)}>Hapus</Button>
                </>
              }
            />
          ))}
        </List>
      )}
    </Page>
  );
};

export default AdminNews;
