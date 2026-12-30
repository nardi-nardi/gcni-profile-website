# Rencana GCNI Hub

Satu tempat online untuk orang tua, santri, ustadz, dan security GCNI. Tujuannya dua: orang tua tenang karena bisa melihat keadaan anaknya, dan urusan harian pondok selesai dalam beberapa ketukan.

Alamat: `/hub`. Satu proyek dengan situs utama dan `/admin`.

## Perubahan tampilan, 30 Desember 2026

Bagian ini menggantikan uraian tampilan di bawah kalau berbeda. Data dan tahap izin tidak berubah.

- Polanya seperti aplikasi HP biasa: menu di bawah, daftar baris yang bisa diketuk, panah kembali, dan satu tombol utama per layar.
- Form dibuka lewat tombol dan ditanyakan satu per satu (`/hub/izin/baru`, `/hub/santri/baru`). Tombol kembali di HP mundur satu langkah.
- Tidak ada tokoh kartun. Grafiknya berupa bidang hijau berpola bintang, lingkaran halaqah, cincin 30 juz, dan jalur perjalanan izin.
- Foto memakai foto akun Google. Santri menyimpan `foto` di datanya sendiri saat masuk, jadi hanya terlihat oleh yang boleh membuka data santri itu. Yang belum pernah masuk tampil sebagai huruf depan namanya.
- Aturan untuk `foto` sudah ditulis di `firestore.rules` tetapi belum diuji di emulator dan belum dipasang.

## Pembayaran, nilai, dan rapor, 30 Desember 2026

- **Pembayaran** (`santri/{id}/tagihan/{judul}`): admin membuat tagihan untuk semua, satu kelas, atau satu santri. Orang tua transfer sendiri lalu menekan "Saya sudah bayar" dan mengisi nama pengirim. Admin mencocokkan dengan mutasi bank, lalu menandai lunas atau belum masuk. Hub tidak memproses uang. Id-nya dari judul, jadi santri tidak ditagih dua kali untuk hal yang sama.
- Rekening ada di `pengaturan/rekening`, diisi admin, dan dibaca akun yang sudah masuk. Santri, ustadz, dan security tidak melihat tagihan.
- **Nilai** (`santri/{id}/nilai/{id}`): ustadz dan guru mengisi satu kelas sekaligus. Admin menentukan kelas dan pelajaran tiap guru (`pegawai.kelas`, `pegawai.mapel`), jadi guru tidak memilih dari semua pelajaran. Guru hanya membuka data santri dan nilai di kelas yang diajarnya, tanpa izin, catatan, kehadiran, hafalan, rapor, dan tagihan. Guru hanya bisa menghapus nilai yang diisinya sendiri. Semester mengikuti tanggal: Juli sampai Desember semester 1, Januari sampai Juni semester 2.
- **Rapor** (`santri/{id}/rapor/{semester}`): rata-rata biasa tiap pelajaran, ditambah hafalan, kehadiran, adab, dan pesan ustadz. Isinya disalin saat terbit. Bisa dicetak atau disimpan sebagai PDF.
- Aturan dan indeksnya sudah ditulis tetapi belum diuji di emulator dan belum dipasang.

## 1. Batas versi pertama

| Masuk versi pertama | Menyusul |
|---|---|
| Izin bertahap dengan indikator | Notifikasi ke HP saat hub tertutup |
| Kabar anak untuk orang tua | Klinik dan obat |
| Setoran dan kehadiran | Ringkasan pimpinan |
| Hafalan 30 juz | Foto kegiatan |
| Akun dan peran | Uang saku |
| | Jadwal dan chat |

Fitur baru hanya masuk versi pertama kalau tanpa fitur itu orang tua atau ustadz tetap harus bertanya lewat WhatsApp.

## 2. Peran

| Peran | Pertanyaan utamanya | Isi halaman utama | Tindakan |
|---|---|---|---|
| Orang tua | Anak saya bagaimana? | Gambar keadaan anak, izin berjalan, kabar terbaru | Ajukan dan batalkan izin |
| Santri | Hafalan saya sampai mana? | Pohon 30 juz, izin berjalan | Melihat saja |
| Ustadz | Siapa yang belum? | Lingkaran halaqah, izin yang menunggu | Setoran, hadir, catatan, setujui izin |
| Security | Siapa yang keluar dan masuk? | Gerbang: akan keluar, di luar, terlambat | Izinkan keluar, tandai kembali |
| Admin | Data sudah benar? | Santri dan akun | Tambah, ubah, hapus, atur peran, bantu semua tahap izin |

- Satu akun boleh punya beberapa peran. Kalau lebih dari satu, ada tombol ganti peran di sidebar.
- Tata usaha memakai peran admin dulu.
- Security hanya melihat nama, kelas, dan izin. Hafalan, kesehatan, dan catatan tidak terbuka untuk security.

## 3. Alur izin

```
 Ajukan  ───>  Ustadz  ───>  Security  ───>  Kembali
orang tua      setuju        keluar gerbang   masuk gerbang
```

| Tahap (`tahap`) | Artinya | Yang bertindak | Berikutnya |
|---|---|---|---|
| `ustadz` | Menunggu ustadz | Ustadz santri itu | `security` atau `ditolak` |
| `security` | Disetujui, menunggu di gerbang | Security | `keluar` atau `ditolak` |
| `keluar` | Santri di luar pondok | Security | `kembali` |
| `kembali` | Selesai | - | - |
| `ditolak` | Selesai, wajib ada alasan | - | - |
| `batal` | Dibatalkan orang tua | Orang tua, hanya saat `ustadz` | - |

Aturan:
- Persetujuan security dilakukan saat santri benar-benar di gerbang. Satu ketukan itu sekaligus mencatat jam keluar.
- Tahap tidak bisa dilompati. Admin bisa mewakili setiap tahap, dan namanya ikut tercatat.
- Setiap langkah menyimpan siapa dan jam berapa. Jamnya dari server.
- Izin pulang wajib mengisi nama penjemput. Izin keluar sebentar tidak wajib.
- Lewat tanggal kembali saat masih `keluar` berarti **terlambat**. Ini dihitung dari tanggal, tidak disimpan.
- Satu santri hanya punya satu izin aktif. Diperiksa di aplikasi sebelum mengajukan.

### Indikator tahap

Empat bulatan bergambar yang dihubungkan garis, sama persis untuk semua peran:

| Keadaan bulatan | Tampilan |
|---|---|
| Sudah lewat | Hijau penuh, centang kecil |
| Sekarang | Lebih besar, berdenyut pelan |
| Belum | Garis tepi abu-abu |
| Ditolak | Merah, silang |
| Terlambat | Bulatan terakhir merah, jam kecil |

Gambarnya: surat, peci ustadz, gerbang, rumah pondok. Di bawah bulatan yang sudah lewat hanya ada jamnya. Saat tahap `keluar`, sosok santri kecil tampak di garis antara gerbang dan pondok.

Tombol tindakan muncul hanya untuk orang yang sedang ditunggu.

## 4. Desain

**Ide utama: pondok kecil yang hidup.** Setiap peran melihat sudut lain dari pondok yang sama, dan gambarnya berubah sesuai data.

| Peran | Gambar utama | Yang berubah |
|---|---|---|
| Orang tua | Pondok dan anaknya | Anak duduk mengaji (hadir), berbaring (sakit), di jalan (izin keluar) |
| Santri | Pohon dengan 30 daun | Satu daun satu juz, menghijau sesuai hafalan |
| Ustadz | Lingkaran halaqah dari atas | Santri berwarna kalau sudah hadir, bertanda kalau sudah setoran |
| Security | Gerbang | Jumlah santri di dalam dan di luar pagar |
| Admin | Tanpa gambar besar | Daftar yang cepat dicari |

Aturan tampilan:
- **Gambar dulu, lalu satu kata.** Setiap ikon tetap punya label satu kata, karena ikon saja sering salah dimengerti, terutama oleh orang tua yang baru pertama membuka.
- Tanpa kalimat penjelas di layar. Kalimat hanya untuk pesan gagal, konfirmasi hapus, dan halaman login.
- Arti tidak boleh hanya dari warna. Selalu ditemani bentuk: centang, silang, jam.
- Satu tombol utama per layar.
- Gambar keadaan anak menampilkan jam pencatatannya, karena ini catatan terakhir ustadz, bukan pantauan langsung.
- Tombol minimal 44 piksel. Semua gambar punya teks untuk pembaca layar.
- Gerakan hanya saat data berubah, dan mati kalau pengguna mematikan animasi.
- Warna susu, kartu lembut, sidebar kiri, dan kolom simetris yang sekarang dipertahankan.

Semua gambar SVG buatan sendiri dengan palet `C` dari `src/components/PendaftaranArt.tsx`. Simpan di `src/hub/gambar/`, jangan bergantung pada gambar situs utama yang masih sering berubah.

Ikon yang dibuat (kotak 24, tebal garis sama): beranda, izin, santri, akun, keluar, surat, peci, gerbang, pondok, hadir, sakit, alpa, pulang, keluar sebentar, hafalan baru, murojaah, lancar, cukup, ulangi, prestasi, pelanggaran, kesehatan, terlambat.

Foto santri tidak dipakai. Setiap santri mendapat sosok kecil dengan warna sarung yang tetap, dihitung dari id-nya.

## 5. Halaman

| Alamat | Orang tua | Santri | Ustadz | Security | Admin |
|---|---|---|---|---|---|
| `/hub` | Kabar anak | Pohon hafalan | Halaqah | Gerbang | Santri |
| `/hub/izin` | Ajukan, riwayat | Riwayat | Perlu dijawab, riwayat | - | Semua |
| `/hub/santri/[id]` | Anaknya | - | Santrinya | - | Semua |
| `/hub/akun` | - | - | - | - | Pegawai dan perannya |

**Kabar anak.** Gambar keadaan, tiga angka (juz, hadir, setoran pekan ini), indikator izin kalau ada, lalu garis waktu kabar. Garis waktu disusun otomatis dari setoran, kehadiran, izin, dan catatan yang dibagikan, jadi ustadz tidak punya pekerjaan tambahan. Kalau anaknya lebih dari satu, ada deretan sosok di atas untuk berpindah.

**Halaqah.** Ketuk santri untuk membuka lembar catat: hadir, lalu setoran. Isian sudah terisi lanjutannya, dan memilih nilai langsung menyimpan. Lebih dari 12 santri berubah jadi barisan supaya tidak berdesakan.

**Gerbang.** Tiga bagian: akan keluar, di luar, terlambat. Tiap kartu berisi sosok, nama, kelas, penjemput, dan satu tombol besar.

## 6. Data

```
pegawai/{email}          nama, peran: ['ustadz' | 'security' | 'admin']
santri/{id}              nama, putri, kelas, halaqah, ustadz, wali, akun, juzAwal, izinOrtu
  setoran/{id}           tanggal, jenis, surat, dari, sampai, nilai, catatan, oleh, dibuat
  absensi/{tanggal}      tanggal, status, oleh, dibuat
  catatan/{id}           tanggal, jenis, isi, dibagikan, oleh, dibuat
  izin/{id}              nama, putri, kelas, jenis, tanggal, kembali, alasan, penjemput,
                         tahap, alasanTolak, oleh, dibuat,
                         jejak: { ustadz, keluar, kembali, ditolak, batal: { oleh, waktu } }
```

- Menghapus dokumen `pegawai` langsung mencabut aksesnya.
- `nama`, `putri`, dan `kelas` disalin ke izin supaya security tidak perlu membuka data santri. Aturan memastikan salinannya sama dengan data santri.
- Security membaca izin semua santri dengan `collectionGroup('izin')`, hanya tahap `security` dan `keluar`. Perlu indeks di `firestore.indexes.json`.
- Ustadz tetap dibatasi oleh `santri.ustadz`. Orang tua dan santri tetap dari `santri.wali` dan `santri.akun`.
- Admin utama tetap `gcniorg@gmail.com` dan koleksi `admins`. Peran `admin` di `pegawai` hanya berlaku di hub, tidak membuka `/admin`.
- Izin, kehadiran, dan setoran hari ini memakai `onSnapshot`, jadi layar berubah sendiri tanpa dimuat ulang.

## 7. Tahap pengerjaan

Tahap 1 sampai 4 sudah dibuat dan bisa dicoba dengan data contoh lewat `npm run dev`. Tahap 5 belum.

### Tahap 1: Fondasi
- Koleksi `pegawai`, peran ganda, tombol ganti peran, menu per peran
- Halaman Akun untuk admin
- Set ikon dan sosok santri
- Store dengan pembaruan langsung, untuk Firestore dan data contoh

Selesai kalau: masuk sebagai tiap peran menampilkan menu yang tepat, dan membuka alamat milik peran lain ditolak.

### Tahap 2: Izin bertahap
- Data dan aturan tahap izin
- Indikator tahap
- Form ajukan, jawaban ustadz, halaman Gerbang
- Angka kecil di menu untuk yang menunggu

Selesai kalau: satu izin berjalan dari ajukan sampai kembali lewat tiga akun berbeda, indikatornya berubah di ketiga layar tanpa dimuat ulang, dan jalur tolak, batal, serta terlambat tampil benar.

### Tahap 3: Kabar anak
- Gambar pondok dengan tiga keadaan
- Garis waktu kabar
- Berpindah antaranak

Selesai kalau: orang tua tahu keadaan anaknya tanpa menggulir layar HP.

### Tahap 4: Halaqah dan pohon hafalan
- Lingkaran halaqah dengan lembar catat
- Pohon 30 daun untuk santri

Selesai kalau: satu setoran tercatat dalam 3 ketukan bila isian otomatisnya sudah benar.

### Tahap 5: Uji dan rilis
- Tes aturan akses di emulator untuk semua peran, termasuk percobaan melompati tahap izin
- Ukur tampilan dari 320 sampai 1920 piksel
- Coba login Google asli dengan satu akun per peran
- Izin tertulis orang tua sebelum data santri dimasukkan
- Pasang aturan dan indeks, lalu situsnya
- Mulai dari satu halaqah, baru semua santri

Selesai kalau: semua tes lolos dan satu halaqah memakainya untuk kegiatan sebenarnya.

### Setelah versi pertama
1. Notifikasi HP. Perlu pengirim di server, dan di iPhone hub harus dipasang ke layar utama dulu. Sebelum ada, ustadz dan orang tua melihat perubahan saat membuka hub.
2. Klinik, ringkasan pimpinan, foto kegiatan
3. SPP dan uang saku, setelah alur keuangannya jelas

## 8. Yang harus dijaga

- Data anak adalah data pribadi. Kesehatan dan pelanggaran hanya terbuka sesuai peran.
- Aturan Firestore yang menjaga akses, bukan menu yang disembunyikan.
- Aturan tidak dipasang sebelum tesnya lolos.
- Emulator Firestore butuh Java 21 yang belum terpasang di komputer pengembang.

## 9. Keputusan sementara

Dipakai selama sekolah belum menentukan lain:

| Hal | Dipakai dulu |
|---|---|
| Yang menyetujui tahap pertama | Ustadz halaqah santri itu |
| Akun security | Satu akun Google per petugas, supaya jejaknya jelas |
| Orang tua tanpa akun Google | Dibantu admin, belum ada cara masuk lain |
| Santri mengajukan izin sendiri | Tidak, hanya orang tua |
| Batas waktu mengajukan | Tidak ada |
