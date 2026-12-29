import { useCallback, useEffect, useSyncExternalStore } from 'react';
import { collection, doc, getDoc, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '../firebase/config';

// Data yang sudah pernah dimuat disimpan di memori. Saat halaman dibuka lagi,
// data lama langsung tampil dan versi terbarunya diambil diam-diam.
const FRESH_MS = 60_000;

const list = async (name, field, direction) => {
  const snapshot = await getDocs(query(collection(db, name), orderBy(field, direction)));
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
};

const sources = {
  news: () => list('news', 'date', 'desc'),
  videos: () => list('videos', 'createdAt', 'desc'),
  posters: () => list('posters', 'order', 'asc'),
  messages: () => list('messages', 'createdAt', 'desc'),
  settings: async () => (await getDoc(doc(db, 'settings', 'registration'))).data() || {},
  registrations: async () => {
    const [registrations, statuses] = await Promise.all([
      list('registrations', 'createdAt', 'desc'),
      list('registration_status', 'updatedAt', 'desc')
    ]);
    const byId = new Map(statuses.map((item) => [item.id, item]));
    return registrations.map((item) => ({ ...item, status: 'baru', note: '', ...byId.get(item.id) }));
  }
};

const PRIVATE = ['messages', 'registrations'];
const EMPTY = { status: 'loading', data: undefined };

const entries = new Map();

const getEntry = (key) => {
  if (!entries.has(key)) entries.set(key, { state: EMPTY, listeners: new Set(), request: 0, pending: null, loadedAt: 0 });
  return entries.get(key);
};

const setState = (entry, state) => {
  entry.state = state;
  entry.listeners.forEach((listener) => listener());
};

/** Ambil data terbaru dari server. */
export const refreshData = (key) => {
  const entry = getEntry(key);
  entry.request += 1;
  const request = entry.request;
  const pending = sources[key]().then(
    (data) => {
      if (request !== entry.request) return;
      entry.pending = null;
      entry.loadedAt = Date.now();
      setState(entry, { status: 'ready', data });
    },
    (error) => {
      if (request !== entry.request) return;
      entry.pending = null;
      console.error(`Gagal memuat ${key}:`, error);
      // Data lama tetap dipakai kalau pembaruannya gagal
      if (entry.state.status !== 'ready') setState(entry, { status: 'error', data: undefined });
    }
  );
  entry.pending = pending;
  return pending;
};

/** Muat data kalau belum ada atau sudah lama. */
export const loadData = (key) => {
  const entry = getEntry(key);
  if (entry.pending) return entry.pending;
  if (entry.state.status === 'ready' && Date.now() - entry.loadedAt < FRESH_MS) return Promise.resolve();
  return refreshData(key);
};

/** Buang data pribadi dari memori saat admin keluar. */
export const clearPrivateData = () => {
  PRIVATE.forEach((key) => {
    const entry = getEntry(key);
    entry.request += 1;
    entry.pending = null;
    setState(entry, EMPTY);
  });
};

export const useData = (key) => {
  const entry = getEntry(key);
  const subscribe = useCallback((listener) => {
    entry.listeners.add(listener);
    return () => entry.listeners.delete(listener);
  }, [entry]);
  const { status, data } = useSyncExternalStore(subscribe, () => entry.state);

  useEffect(() => {
    loadData(key);
  }, [key]);

  const refresh = useCallback(() => refreshData(key), [key]);
  const retry = useCallback(() => {
    setState(getEntry(key), EMPTY);
    refreshData(key);
  }, [key]);

  return { status, data, refresh, retry };
};
