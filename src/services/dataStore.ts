import { useCallback, useEffect, useSyncExternalStore } from 'react';
import { collection, doc, getDoc, getDocs, orderBy, query, type OrderByDirection } from 'firebase/firestore';
import { db } from '../firebase/config';
import type { Message, News, Poster, Registration, RegistrationProgress, RegistrationSettings, Video } from '../types';

// Data yang sudah pernah dimuat disimpan di memori browser. Saat halaman dibuka lagi,
// data lama langsung tampil dan versi terbarunya diambil diam-diam.
const FRESH_MS = 60_000;

interface DataMap {
  news: News[];
  videos: Video[];
  posters: Poster[];
  messages: Message[];
  settings: RegistrationSettings;
  registrations: Registration[];
}

export type DataKey = keyof DataMap;

interface State<T> {
  status: 'loading' | 'ready' | 'error';
  data: T | undefined;
}

interface Entry<T> {
  state: State<T>;
  listeners: Set<() => void>;
  request: number;
  pending: Promise<void> | null;
  loadedAt: number;
}

const list = async <T>(name: string, field: string, direction: OrderByDirection) => {
  const snapshot = await getDocs(query(collection(db, name), orderBy(field, direction)));
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }) as T);
};

const sources: { [K in DataKey]: () => Promise<DataMap[K]> } = {
  news: () => list('news', 'date', 'desc'),
  videos: () => list('videos', 'createdAt', 'desc'),
  posters: () => list('posters', 'order', 'asc'),
  messages: () => list('messages', 'createdAt', 'desc'),
  settings: async () => (await getDoc(doc(db, 'settings', 'registration'))).data() || {},
  registrations: async () => {
    const [registrations, statuses] = await Promise.all([
      list<Registration>('registrations', 'createdAt', 'desc'),
      list<RegistrationProgress & { id: string }>('registration_status', 'updatedAt', 'desc')
    ]);
    const byId = new Map(statuses.map((item) => [item.id, item]));
    return registrations.map((item) => ({ ...item, status: 'baru', note: '', ...byId.get(item.id) }));
  }
};

const PRIVATE: DataKey[] = ['messages', 'registrations'];
const EMPTY: State<never> = { status: 'loading', data: undefined };

const entries: { [K in DataKey]?: Entry<DataMap[K]> } = {};

const getEntry = <K extends DataKey>(key: K): Entry<DataMap[K]> => {
  const store = entries as Record<K, Entry<DataMap[K]> | undefined>;
  return (store[key] ??= { state: EMPTY, listeners: new Set(), request: 0, pending: null, loadedAt: 0 });
};

const setState = <T>(entry: Entry<T>, state: State<T>) => {
  entry.state = state;
  entry.listeners.forEach((listener) => listener());
};

/** Ambil data terbaru dari server. */
export const refreshData = <K extends DataKey>(key: K): Promise<void> => {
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
export const loadData = (key: DataKey): Promise<void> => {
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

interface DataResult<T> extends State<T> {
  refresh: () => Promise<void>;
  retry: () => void;
}

/** `initial` adalah data dari server, dipakai sampai browser punya versi terbarunya. */
export const useData = <K extends DataKey>(key: K, initial?: DataMap[K]): DataResult<DataMap[K]> => {
  const entry = getEntry(key);
  const subscribe = useCallback((listener: () => void) => {
    entry.listeners.add(listener);
    return () => { entry.listeners.delete(listener); };
  }, [entry]);
  const state = useSyncExternalStore<State<DataMap[K]>>(subscribe, () => entry.state, () => EMPTY);
  const { status, data }: State<DataMap[K]> = state.status !== 'ready' && initial ? { status: 'ready', data: initial } : state;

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
