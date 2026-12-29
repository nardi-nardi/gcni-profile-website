'use client';

import { useContext, useState } from 'react';
import type { Timestamp } from 'firebase/firestore';
import { useData } from '../../services/dataStore';
import { markAsRead, markAsReplied, deleteMessage } from '../../services/messageService';
import type { Message } from '../../types';
import { RefreshUnreadContext, useAdminUI } from '../../components/admin/useAdminUI';
import { Button, Empty, LoadError, Loading, Page, PageHeader, buttonClass } from '../../components/admin/ui';

const filters = [
  { value: 'all', label: 'Semua' },
  { value: 'unread', label: 'Belum dibaca' },
  { value: 'read', label: 'Belum dibalas' },
  { value: 'replied', label: 'Sudah dibalas' }
];

const formatDate = (timestamp: Timestamp | null, withTime = false) => {
  if (!timestamp) return '';
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    ...(withTime && { year: 'numeric', hour: '2-digit', minute: '2-digit' })
  }).format(timestamp.toDate());
};

// 0812... menjadi 62812... supaya link WhatsApp bisa dibuka
const toWhatsApp = (phone = '') => phone.replace(/\D/g, '').replace(/^0/, '62');

const AdminMessages = () => {
  const { notify, confirm } = useAdminUI();
  const refreshUnread = useContext(RefreshUnreadContext);
  const { status, data: messages = [], refresh: refreshMessages, retry } = useData('messages');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState('all');

  const refresh = () => {
    refreshMessages();
    refreshUnread();
  };

  const openMessage = async (message: Message) => {
    setSelectedId(message.id);
    if (message.status === 'unread') {
      await markAsRead(message.id);
      refresh();
    }
  };

  const handleReplied = async (id: string) => {
    const result = await markAsReplied(id);
    notify(result.success ? 'Pesan ditandai sudah dibalas.' : 'Status pesan gagal diubah.', !result.success);
    refresh();
  };

  const handleDelete = async (message: Message) => {
    const yes = await confirm({
      title: 'Hapus pesan ini?',
      body: `Pesan dari ${message.name} tidak bisa dikembalikan.`,
      action: 'Hapus pesan',
      danger: true
    });
    if (!yes) return;
    const result = await deleteMessage(message.id);
    notify(result.success ? 'Pesan dihapus.' : `${result.message} ${result.error}`, !result.success);
    if (result.success) {
      setSelectedId(null);
      refresh();
    }
  };

  const countOf = (value: string) => (value === 'all' ? messages.length : messages.filter((m) => m.status === value).length);
  const visible = filter === 'all' ? messages : messages.filter((m) => m.status === filter);
  const selected = messages.find((m) => m.id === selectedId);
  const whatsapp = toWhatsApp(selected?.phone);

  return (
    <Page>
      <PageHeader title="Pesan masuk" note="Dari formulir di halaman Kontak." />

      {status === 'loading' && <Loading />}
      {status === 'error' && <LoadError onRetry={retry} />}
      {status === 'ready' && messages.length === 0 && (
        <Empty title="Belum ada pesan.">Pesan dari pengunjung situs akan muncul di sini.</Empty>
      )}

      {status === 'ready' && messages.length > 0 && (
        <>
          <div className={`${selected ? 'hidden lg:flex' : 'flex'} mb-4 flex-wrap gap-1`} role="group" aria-label="Saring pesan">
            {filters.map((item) => (
              <button
                key={item.value}
                type="button"
                aria-pressed={filter === item.value}
                onClick={() => { setFilter(item.value); setSelectedId(null); }}
                className={`${buttonClass('quiet')} ${filter === item.value ? 'bg-brand-tint! text-brand!' : ''}`}
              >
                {item.label}
                <span className="ml-1.5 font-normal tabular-nums">{countOf(item.value)}</span>
              </button>
            ))}
          </div>

          <div className="overflow-hidden rounded-md border border-gray-200 bg-white lg:grid lg:min-h-112 lg:grid-cols-[20rem_minmax(0,1fr)]">
            <ul className={`${selected ? 'hidden lg:block' : ''} divide-y divide-gray-200 lg:border-r lg:border-gray-200`}>
              {visible.length === 0 && <li className="px-4 py-6 text-gray-600">Tidak ada pesan di kelompok ini.</li>}
              {visible.map((message) => {
                const unread = message.status === 'unread';
                return (
                  <li key={message.id}>
                    <button
                      type="button"
                      onClick={() => openMessage(message)}
                      aria-current={message.id === selectedId || undefined}
                      className={`block w-full px-4 py-3 text-left focus:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand ${message.id === selectedId ? 'bg-brand-tint' : 'hover:bg-gray-50'}`}
                    >
                      <span className="flex items-baseline justify-between gap-3">
                        <span className={`truncate ${unread ? 'font-bold' : ''}`}>{message.name}</span>
                        <span className={`shrink-0 text-sm ${unread ? 'font-semibold text-brand' : 'text-gray-600'}`}>
                          {unread ? 'Baru' : formatDate(message.createdAt)}
                        </span>
                      </span>
                      <span className="block truncate text-sm text-gray-600">{message.message}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {selected ? (
              <article className="px-4 py-4 lg:px-8 lg:py-6">
                <Button variant="quiet" className="-ml-3 mb-3 lg:hidden" onClick={() => setSelectedId(null)}>
                  Kembali ke daftar
                </Button>
                <h2 className="wrap-break-word text-xl font-bold">{selected.name}</h2>
                <p className="mt-1 text-gray-600">
                  <span className="capitalize">{selected.subject}</span>, {formatDate(selected.createdAt, true)}
                </p>
                <p className="mt-1 wrap-break-word text-gray-600">
                  {selected.email}
                  {whatsapp && <><br />{selected.phone}</>}
                </p>

                <p className="my-6 max-w-prose whitespace-pre-wrap wrap-break-word text-[17px] leading-relaxed">{selected.message}</p>

                {selected.repliedAt && (
                  <p className="mb-4 text-sm text-gray-600">Dibalas {formatDate(selected.repliedAt, true)}</p>
                )}

                <div className="flex flex-wrap gap-2 border-t border-gray-200 pt-4">
                  {whatsapp && (
                    <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className={buttonClass('primary')}>
                      Balas lewat WhatsApp
                    </a>
                  )}
                  <a
                    href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: ${selected.subject}`)}`}
                    onClick={() => handleReplied(selected.id)}
                    className={buttonClass(whatsapp ? 'secondary' : 'primary')}
                  >
                    Balas lewat email
                  </a>
                  {selected.status !== 'replied' && (
                    <Button variant="quiet" onClick={() => handleReplied(selected.id)}>Tandai sudah dibalas</Button>
                  )}
                  <Button variant="danger" onClick={() => handleDelete(selected)}>Hapus</Button>
                </div>
              </article>
            ) : (
              <p className="hidden p-8 text-gray-600 lg:block">Pilih pesan untuk membacanya.</p>
            )}
          </div>
        </>
      )}
    </Page>
  );
};

export default AdminMessages;
