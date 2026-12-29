// Penyimpanan file GCNI di Cloudflare R2.
//
// Publik
//   GET    /media/:key                       gambar berita dan poster
//   POST   /registrations                    minta nomor pendaftaran + token upload
//   POST   /registrations/:id/resume         token baru, hanya saat status "perbaikan"
//   PUT    /registrations/:id/:type          upload satu berkas (token upload)
// Admin (token login Firebase)
//   POST   /media                            upload gambar
//   GET    /registrations/:id                daftar berkas
//   GET    /registrations/:id/:type          buka berkas
//   DELETE /registrations/:id                hapus semua berkas

const MB = 1024 * 1024;
const MAX_DOCUMENT = 5 * MB;
const MAX_IMAGE = 8 * MB;
const TOKEN_HOURS = 12;
const DAY = 24 * 60 * 60 * 1000;

const DOCUMENT_TYPES = [
  'foto', 'akta', 'kk', 'ktp_ortu', 'bukti_bayar',
  'ijazah', 'rapor', 'surat_sehat', 'surat_pindah', 'pendukung'
];
const ID_PATTERN = /^GCNI-\d{2}-[2-9A-HJ-NP-Z]{5}-[2-9A-HJ-NP-Z]{5}$/;
const ID_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // 32 huruf, tanpa 0 O 1 I
const EXTENSIONS = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'application/pdf': 'pdf' };

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const json = (data, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });

const bearer = (request) => (request.headers.get('Authorization') || '').replace(/^Bearer /, '');

// Jenis file dibaca dari isinya, bukan dari nama atau header kiriman pengunjung
const sniff = (buffer) => {
  const text = String.fromCharCode(...new Uint8Array(buffer, 0, Math.min(12, buffer.byteLength)));
  if (text.startsWith('\xff\xd8\xff')) return 'image/jpeg';
  if (text.startsWith('\x89PNG\r\n\x1a\n')) return 'image/png';
  if (text.startsWith('RIFF') && text.slice(8, 12) === 'WEBP') return 'image/webp';
  if (text.startsWith('%PDF-')) return 'application/pdf';
  return null;
};

const readFile = async (request, maxSize, allowed) => {
  const tooLarge = new HttpError(413, `Ukuran file maksimal ${maxSize / MB} MB.`);
  const length = Number(request.headers.get('Content-Length'));
  if (!length) throw new HttpError(411, 'File kosong atau ukurannya tidak diketahui.');
  if (length > maxSize) throw tooLarge;
  const buffer = await request.arrayBuffer();
  if (buffer.byteLength > maxSize) throw tooLarge;
  const type = sniff(buffer);
  if (!type || !allowed.includes(type)) {
    throw new HttpError(415, allowed.includes('application/pdf') ? 'File harus berupa JPG, PNG, WebP, atau PDF.' : 'File harus berupa JPG, PNG, atau WebP.');
  }
  return { buffer, type };
};

const hmacKey = (secret) =>
  crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);

const createToken = async (id, env) => {
  const expires = Date.now() + TOKEN_HOURS * 60 * 60 * 1000;
  const signature = await crypto.subtle.sign('HMAC', await hmacKey(env.UPLOAD_SECRET), new TextEncoder().encode(`${id}.${expires}`));
  return `${expires}.${new Uint8Array(signature).toHex()}`;
};

const requireUploadToken = async (request, id, env) => {
  const denied = new HttpError(401, 'Sesi upload sudah habis. Muat ulang halaman lalu coba lagi.');
  const [expires, signature] = bearer(request).split('.');
  if (!/^\d+$/.test(expires || '') || !/^[0-9a-f]{64}$/.test(signature || '') || Number(expires) < Date.now()) throw denied;
  const valid = await crypto.subtle.verify(
    'HMAC', await hmacKey(env.UPLOAD_SECRET), Uint8Array.fromHex(signature), new TextEncoder().encode(`${id}.${expires}`)
  );
  if (!valid) throw denied;
};

const firestore = (env, path, headers) =>
  fetch(`https://firestore.googleapis.com/v1/projects/${env.FIREBASE_PROJECT}/databases/(default)/documents/${path}`, { headers });

// Koleksi admins hanya terbuka untuk admin, jadi firestore.rules tetap satu-satunya penentu siapa admin.
// Admin mendapat 404 (dokumennya memang tidak ada), selain admin mendapat 401/403.
const requireAdmin = async (request, env) => {
  const token = bearer(request);
  if (!token) throw new HttpError(401, 'Silakan login sebagai admin.');
  const response = await firestore(env, 'admins/cek-akses', { Authorization: `Bearer ${token}` });
  await response.body?.cancel();
  if (response.status === 200 || response.status === 404) return;
  if (response.status === 401 || response.status === 403) throw new HttpError(403, 'Akun ini bukan admin.');
  throw new HttpError(502, 'Pemeriksaan admin gagal. Coba lagi.');
};

// null = dokumen status tidak ada
const getStatus = async (id, env) => {
  const response = await firestore(env, `registration_status/${id}`);
  if (response.status === 404) {
    await response.body?.cancel();
    return null;
  }
  if (!response.ok) throw new HttpError(502, 'Status pendaftaran gagal dibaca. Coba lagi.');
  return (await response.json()).fields?.status?.stringValue || '';
};

const createId = () => {
  const now = new Date();
  const year = String(now.getUTCFullYear() + (now.getUTCMonth() >= 6 ? 1 : 0)).slice(2);
  const letters = [...crypto.getRandomValues(new Uint8Array(10))].map((n) => ID_ALPHABET[n % 32]).join('');
  return `GCNI-${year}-${letters.slice(0, 5)}-${letters.slice(5)}`;
};

const limit = async (limiter, request) => {
  const { success } = await limiter.limit({ key: request.headers.get('CF-Connecting-IP') || 'unknown' });
  if (!success) throw new HttpError(429, 'Terlalu banyak permintaan. Tunggu satu menit lalu coba lagi.');
};

const sendFile = (object, headers) =>
  new Response(object.body, {
    headers: {
      'Content-Type': object.httpMetadata?.contentType || 'application/octet-stream',
      'Content-Length': String(object.size),
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "default-src 'none'; sandbox",
      ...headers
    }
  });

const handleMedia = async (request, env, key) => {
  if (request.method === 'GET' && key) {
    const object = await env.MEDIA.get(`media/${key}`);
    if (!object) throw new HttpError(404, 'Gambar tidak ditemukan.');
    return sendFile(object, { 'Cache-Control': 'public, max-age=31536000, immutable', ETag: object.httpEtag });
  }
  if (request.method === 'POST' && !key) {
    await requireAdmin(request, env);
    const { buffer, type } = await readFile(request, MAX_IMAGE, ['image/jpeg', 'image/png', 'image/webp']);
    const name = `${crypto.randomUUID()}.${EXTENSIONS[type]}`;
    await env.MEDIA.put(`media/${name}`, buffer, { httpMetadata: { contentType: type } });
    return json({ url: `${new URL(request.url).origin}/media/${name}` }, 201);
  }
  throw new HttpError(405, 'Metode tidak didukung.');
};

const handleRegistrations = async (request, env, id, type) => {
  const { method } = request;

  if (!id) {
    if (method !== 'POST') throw new HttpError(405, 'Metode tidak didukung.');
    await limit(env.START_LIMIT, request);
    const newId = createId();
    return json({ id: newId, token: await createToken(newId, env) }, 201);
  }
  if (!ID_PATTERN.test(id)) throw new HttpError(404, 'Nomor pendaftaran tidak dikenal.');
  const prefix = `registrations/${id}/`;

  if (type === 'resume' && method === 'POST') {
    await limit(env.START_LIMIT, request);
    if ((await getStatus(id, env)) !== 'perbaikan') throw new HttpError(403, 'Berkas pendaftaran ini sedang tidak bisa diubah.');
    return json({ id, token: await createToken(id, env) });
  }

  if (type) {
    if (!DOCUMENT_TYPES.includes(type)) throw new HttpError(404, 'Jenis berkas tidak dikenal.');
    if (method === 'PUT') {
      await limit(env.UPLOAD_LIMIT, request);
      await requireUploadToken(request, id, env);
      // Setelah formulir dikirim, berkas terkunci sampai admin meminta perbaikan
      const status = await getStatus(id, env);
      if (status !== null && status !== 'perbaikan') throw new HttpError(403, 'Pendaftaran sudah dikirim, berkas tidak bisa diubah.');
      const { buffer, type: contentType } = await readFile(request, MAX_DOCUMENT, Object.keys(EXTENSIONS));
      await env.BERKAS.put(prefix + type, buffer, { httpMetadata: { contentType } });
      return json({ type, size: buffer.byteLength, contentType }, 201);
    }
    if (method === 'GET') {
      await requireAdmin(request, env);
      const object = await env.BERKAS.get(prefix + type);
      if (!object) throw new HttpError(404, 'Berkas tidak ditemukan.');
      return sendFile(object, { 'Cache-Control': 'private, no-store' });
    }
    throw new HttpError(405, 'Metode tidak didukung.');
  }

  await requireAdmin(request, env);
  const { objects } = await env.BERKAS.list({ prefix, include: ['httpMetadata'] });
  if (method === 'GET') {
    return json({
      files: objects.map((object) => ({
        type: object.key.slice(prefix.length),
        size: object.size,
        contentType: object.httpMetadata?.contentType,
        uploadedAt: object.uploaded
      }))
    });
  }
  if (method === 'DELETE') {
    if (objects.length) await env.BERKAS.delete(objects.map((object) => object.key));
    return json({ deleted: objects.length });
  }
  throw new HttpError(405, 'Metode tidak didukung.');
};

const route = async (request, env) => {
  const [area, first, second, extra] = new URL(request.url).pathname.split('/').filter(Boolean);
  if (area === 'media' && !second) return handleMedia(request, env, first);
  if (area === 'registrations' && !extra) return handleRegistrations(request, env, first, second);
  throw new HttpError(404, 'Alamat tidak ditemukan.');
};

const corsHeaders = (request, env) => {
  const origin = request.headers.get('Origin');
  return {
    Vary: 'Origin',
    ...(env.ALLOWED_ORIGINS.split(',').includes(origin) && {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE',
      'Access-Control-Allow-Headers': 'Authorization, Content-Type',
      'Access-Control-Max-Age': '86400'
    })
  };
};

export default {
  async fetch(request, env) {
    const cors = corsHeaders(request, env);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });

    let response;
    try {
      response = await route(request, env);
    } catch (error) {
      const known = error instanceof HttpError;
      if (!known) console.error(JSON.stringify({ message: 'permintaan gagal', method: request.method, error: String(error) }));
      response = json({ error: known ? error.message : 'Server sedang bermasalah. Coba lagi.' }, known ? error.status : 500);
    }
    for (const [name, value] of Object.entries(cors)) response.headers.set(name, value);
    return response;
  },

  // Buang berkas milik formulir yang tidak pernah dikirim (berumur 2 sampai 9 hari).
  async scheduled(controller, env) {
    const now = controller.scheduledTime;
    const groups = new Map();
    let cursor;
    do {
      const page = await env.BERKAS.list({ prefix: 'registrations/', cursor });
      for (const object of page.objects) {
        const id = object.key.split('/')[1];
        const group = groups.get(id) || { time: 0, keys: [] };
        group.time = Math.max(group.time, object.uploaded.getTime());
        group.keys.push(object.key);
        groups.set(id, group);
      }
      cursor = page.truncated ? page.cursor : undefined;
    } while (cursor);

    // Dibatasi 40 pemeriksaan per hari supaya tetap di bawah batas permintaan Worker
    const candidates = [...groups]
      .filter(([, group]) => now - group.time > 2 * DAY && now - group.time < 9 * DAY)
      .sort((a, b) => a[1].time - b[1].time)
      .slice(0, 40);

    let removed = 0;
    for (const [id, group] of candidates) {
      if ((await getStatus(id, env)) === null) {
        await env.BERKAS.delete(group.keys);
        removed += 1;
      }
    }
    console.log(JSON.stringify({ message: 'pembersihan berkas', checked: candidates.length, removed }));
  }
};
