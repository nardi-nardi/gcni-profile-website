# GCNI - Global Cahya Nubuwwah Inshani

Situs resmi Pondok Pesantren GCNI di Purwakarta, lengkap dengan pendaftaran santri online dan halaman admin.

## Teknologi

- [Next.js](https://nextjs.org/) (App Router) dan TypeScript
- [Tailwind CSS](https://tailwindcss.com/) 4 dan [Motion](https://motion.dev/)
- Firebase: Firestore untuk data, Google login untuk admin
- Cloudflare R2 untuk gambar dan berkas pendaftar, lewat Worker di `workers/gcni`
- Vercel untuk hosting

## Menjalankan di komputer

Butuh Node.js 22 atau lebih baru.

```sh
npm install
npm run dev -- -p 5173
```

Buka http://localhost:5173. Port 5173 dipakai karena hanya alamat itu yang diizinkan Worker saat upload dari komputer.

| Perintah | Kegunaan |
| --- | --- |
| `npm run dev` | Menjalankan situs untuk pengembangan |
| `npm run build` | Membuat versi produksi, sekaligus memeriksa tipe |
| `npm run start` | Menjalankan hasil build |
| `npm run typecheck` | Memeriksa tipe saja |

## Susunan folder

| Folder | Isi |
| --- | --- |
| `src/app` | Alamat halaman, judul, sitemap, dan robots |
| `src/views` | Isi tiap halaman |
| `src/components` | Bagian yang dipakai bersama |
| `src/services` | Baca dan simpan data. `serverData.ts` untuk server, `dataStore.ts` untuk browser |
| `src/data` | Teks dan data tetap |
| `workers/gcni` | Worker penyimpanan file |

Saat pindah ke domain sendiri, ganti `SITE_URL` di `src/data/site.ts` dan tambahkan domainnya ke `ALLOWED_ORIGINS` di `workers/gcni/wrangler.jsonc`, serta ke daftar domain login di Firebase.
