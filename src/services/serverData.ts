import type { News, Poster, RegistrationSettings, Video } from '../types';

// Data publik untuk halaman yang dibuat di server. Hasil undefined berarti gagal
// dimuat, dan browser akan mengambilnya sendiri.
const DOCUMENTS = 'https://firestore.googleapis.com/v1/projects/gcni-backend/databases/(default)/documents';
const REVALIDATE_SECONDS = 60;
const TIMEOUT_MS = 8000;

interface FirestoreValue {
  stringValue?: string;
  booleanValue?: boolean;
  integerValue?: string;
  doubleValue?: number;
  arrayValue?: { values?: FirestoreValue[] };
}

interface FirestoreDocument {
  name: string;
  fields?: Record<string, FirestoreValue>;
}

const readValue = (value: FirestoreValue): unknown => {
  if (value.integerValue !== undefined) return Number(value.integerValue);
  if (value.arrayValue) return (value.arrayValue.values ?? []).map(readValue);
  return value.stringValue ?? value.booleanValue ?? value.doubleValue;
};

const readDocument = <T>({ name, fields = {} }: FirestoreDocument) => ({
  id: name.split('/').pop(),
  ...Object.fromEntries(
    Object.entries(fields)
      .map(([key, value]) => [key, readValue(value)])
      .filter(([, value]) => value !== undefined)
  )
}) as T;

/** Hasil null berarti datanya memang tidak ada. */
const load = async <T>(path: string): Promise<T | null | undefined> => {
  try {
    const response = await fetch(`${DOCUMENTS}/${path}`, {
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(TIMEOUT_MS)
    });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error(`Gagal memuat ${path} di server:`, error);
    return undefined;
  }
};

const list = async <T>(collection: string, orderBy: string) => {
  const result = await load<{ documents?: FirestoreDocument[] }>(
    `${collection}?pageSize=300&orderBy=${encodeURIComponent(orderBy)}`
  );
  return result ? (result.documents ?? []).map((item) => readDocument<T>(item)) : undefined;
};

export const getNews = () => list<News>('news', 'date desc');
export const getVideos = () => list<Video>('videos', 'createdAt desc');
export const getPosters = () => list<Poster>('posters', 'order');

export const getNewsById = async (id: string) => {
  const result = await load<FirestoreDocument>(`news/${encodeURIComponent(id)}`);
  return result && readDocument<News>(result);
};

export const getSettings = async () => {
  const result = await load<FirestoreDocument>('settings/registration');
  return result ? readDocument<RegistrationSettings>(result) : undefined;
};
