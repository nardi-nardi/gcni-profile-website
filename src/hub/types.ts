export type Peran = 'admin' | 'ustadz' | 'guru' | 'security' | 'wali' | 'santri';
export type PeranPegawai = 'ustadz' | 'guru' | 'security' | 'admin';

/** Isian data santri, diatur admin. */
export interface DataSantri {
  nama: string;
  putri: boolean;
  kelas: string;
  halaqah: string;
  /** Email Google yang boleh membuka data santri ini. */
  ustadz: string[];
  wali: string[];
  akun: string;
  /** Juz yang sudah dihafal sebelum memakai hub. */
  juzAwal: number[];
  izinOrtu: boolean;
  /** Foto akun Google santri, disimpan saat santri itu masuk ke hub. */
  foto?: string;
}

export interface Santri extends DataSantri {
  id: string;
  /** Hubungan pengguna yang sedang login dengan santri ini. */
  peran: Peran;
}

export interface Pegawai {
  email: string;
  nama: string;
  peran: PeranPegawai[];
  /** Kelas yang diajar, hanya untuk guru. */
  kelas?: string[];
  /** Pelajaran yang diajar, hanya untuk guru. */
  mapel?: string[];
}

interface Catat {
  id: string;
  /** YYYY-MM-DD */
  tanggal: string;
  /** Email pencatat. */
  oleh: string;
  /** Waktu dicatat, dalam milidetik. */
  dibuat: number;
}

export interface Setoran extends Catat {
  jenis: 'baru' | 'murojaah';
  surat: number;
  dari: number;
  sampai: number;
  nilai: 'lancar' | 'cukup' | 'ulang';
  catatan: string;
}

export interface Absensi extends Catat {
  status: 'hadir' | 'izin' | 'sakit' | 'alpa';
}

export interface Catatan extends Catat {
  jenis: 'prestasi' | 'pelanggaran' | 'kesehatan';
  isi: string;
  dibagikan: boolean;
}

/** Siapa yang sedang ditunggu, atau hasil akhirnya. */
export type TahapIzin = 'ustadz' | 'security' | 'keluar' | 'kembali' | 'ditolak' | 'batal';
export type KunciJejak = 'ustadz' | 'keluar' | 'kembali' | 'ditolak' | 'batal';

export interface DataIzin {
  jenis: 'pulang' | 'keluar';
  /** Hari berangkat. */
  tanggal: string;
  kembali: string;
  alasan: string;
  penjemput: string;
}

export interface Izin extends DataIzin, Catat {
  santriId: string;
  // Salinan dari data santri, supaya security tidak perlu membuka data santri
  nama: string;
  kelas: string;
  putri: boolean;
  tahap: TahapIzin;
  alasanTolak: string;
  jejak: Partial<Record<KunciJejak, { oleh: string; waktu: number }>>;
}

/** Satu nilai pelajaran. Semesternya mengikuti tanggal. */
export interface Nilai extends Catat {
  mapel: string;
  jenis: 'tugas' | 'ulangan' | 'uts' | 'uas';
  /** 0 sampai 100. */
  angka: number;
}

/** Rapor yang sudah diterbitkan. Isinya disalin, jadi tidak ikut berubah kalau nilainya bertambah. */
export interface Rapor extends Catat {
  /** Sama dengan id-nya, contoh 2026-1. */
  periode: string;
  kelas: string;
  mapel: { nama: string; angka: number }[];
  juz: string;
  hadir: Record<Absensi['status'], number>;
  adab: 'sangat' | 'baik' | 'cukup' | 'bimbing';
  pesan: string;
}

export interface Rekaman {
  setoran: Setoran;
  absensi: Absensi;
  catatan: Catatan;
  nilai: Nilai;
  rapor: Rapor;
}

interface Cap {
  oleh: string;
  waktu: number;
}

export interface DataTagihan {
  judul: string;
  /** Rupiah, tanpa sen. */
  jumlah: number;
  /** Batas bayar, YYYY-MM-DD. */
  tempo: string;
}

export interface Tagihan extends DataTagihan {
  id: string;
  santriId: string;
  /** `periksa` menunggu admin mencocokkan uangnya, `gagal` uangnya tidak ditemukan. */
  status: 'belum' | 'periksa' | 'gagal' | 'lunas';
  bayar?: Cap & { pengirim: string };
  lunas?: Cap;
  oleh: string;
  dibuat: number;
}

export interface Rekening {
  bank: string;
  nomor: string;
  atasNama: string;
}

export type Jenis = keyof Rekaman;
export type Isian<K extends Jenis> = Omit<Rekaman[K], 'id' | 'oleh' | 'dibuat'>;

export const labelPeran: Record<Peran, string> = { admin: 'Admin', ustadz: 'Ustadz', guru: 'Guru', security: 'Security', wali: 'Orang tua', santri: 'Santri' };
export const labelNilai = { lancar: 'Lancar', cukup: 'Cukup', ulang: 'Ulangi' };
export const labelSetoran = { baru: 'Baru', murojaah: 'Murojaah' };
export const labelAbsensi = { hadir: 'Hadir', izin: 'Izin', sakit: 'Sakit', alpa: 'Alpa' };
export const labelJenisIzin = { pulang: 'Pulang', keluar: 'Keluar' };
export const labelCatatan = { prestasi: 'Prestasi', pelanggaran: 'Pelanggaran', kesehatan: 'Kesehatan' };

export const labelJenisNilai = { tugas: 'Tugas', ulangan: 'Ulangan', uts: 'Tengah semester', uas: 'Akhir semester' };
export const labelAdab = { sangat: 'Sangat baik', baik: 'Baik', cukup: 'Cukup', bimbing: 'Perlu dibimbing' };
export const daftarMapel = [
  'Al-Qur\'an', 'Fiqih', 'Tafsir', 'Hadits', 'Bahasa Arab', 'Bahasa Indonesia', 'Bahasa Inggris', 'Matematika', 'IPA', 'IPS', 'PPKn', 'Informatika', 'Entrepreneur'
];

/** Id tetap untuk catatan yang hanya boleh satu, jadi menyimpan ulang menimpa yang lama. */
export const idTetap = (data: object) =>
  'periode' in data ? String(data.periode) : 'status' in data && 'tanggal' in data ? String(data.tanggal) : null;

/** Semester 1 Juli sampai Desember, semester 2 Januari sampai Juni. */
export const periodeDari = (tanggal: string) => {
  const [tahun, bulan] = tanggal.split('-').map(Number);
  return bulan >= 7 ? `${tahun}-1` : `${tahun - 1}-2`;
};
export const periodeSebelum = (periode: string) => {
  const [tahun, semester] = periode.split('-').map(Number);
  return semester === 2 ? `${tahun}-1` : `${tahun - 1}-2`;
};
export const tulisPeriode = (periode: string) => {
  const [tahun, semester] = periode.split('-').map(Number);
  return `Semester ${semester}, ${tahun}/${tahun + 1}`;
};

const rata = (angka: number[]) => Math.round(angka.reduce((jumlah, item) => jumlah + item, 0) / angka.length);
/** Rata-rata tiap pelajaran, urut nama. */
export const rataMapel = (nilai: Nilai[]) =>
  [...new Set(nilai.map((item) => item.mapel))]
    .map((nama) => ({ nama, angka: rata(nilai.filter((item) => item.mapel === nama).map((item) => item.angka)) }))
    .sort((a, b) => a.nama.localeCompare(b.nama, 'id'));
export const rataSemua = (mapel: { angka: number }[]) => (mapel.length > 0 ? rata(mapel.map((item) => item.angka)) : null);

const formatRupiah = new Intl.NumberFormat('id-ID');
export const tulisRupiah = (jumlah: number) => `Rp\u00a0${formatRupiah.format(jumlah)}`;
export const perluDibayar = ({ status }: Tagihan) => status === 'belum' || status === 'gagal';
export const lewatTempo = (tagihan: Tagihan) => perluDibayar(tagihan) && tagihan.tempo < hariIni();

export type Predikat = 'A' | 'B' | 'C' | 'D';
export const rentangPredikat: Record<Predikat, string> = { A: '90–100', B: '80–89', C: '70–79', D: 'di bawah 70' };
export const predikat = (angka: number): Predikat => (angka >= 90 ? 'A' : angka >= 80 ? 'B' : angka >= 70 ? 'C' : 'D');

export const bisaMencatat = (peran: Peran) => peran === 'admin' || peran === 'ustadz';
/** Guru hanya mengisi nilai, tidak membuka catatan santri lainnya. */
export const bisaMenilai = (peran: Peran) => bisaMencatat(peran) || peran === 'guru';
export const semuaKelas = ['7', '8', '9', '10', '11', '12'];

/** Langkah izin yang ditandai saat berpindah ke tahap ini. */
export const jejakTahap: Record<Exclude<TahapIzin, 'ustadz'>, KunciJejak> = {
  security: 'ustadz', keluar: 'keluar', kembali: 'kembali', ditolak: 'ditolak', batal: 'batal'
};

export const izinAktif = ({ tahap }: Izin) => tahap === 'ustadz' || tahap === 'security' || tahap === 'keluar';
export const izinTerlambat = ({ tahap, kembali }: Izin) => tahap === 'keluar' && kembali < hariIni();
/** Izin ini sedang menunggu tindakan dari peran tersebut. */
export const izinMenunggu = ({ tahap }: Izin, peran: Peran) =>
  peran === 'ustadz' ? tahap === 'ustadz' : peran === 'security' ? tahap === 'security' : peran === 'admin' && izinAktifTahap(tahap);
const izinAktifTahap = (tahap: TahapIzin) => tahap === 'ustadz' || tahap === 'security';

const formatTanggal = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' });
const formatJam = new Intl.DateTimeFormat('id-ID', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit' });

/** Tanggal di Purwakarta, YYYY-MM-DD. */
export const tanggalDari = (waktu: number) => formatTanggal.format(waktu);
export const hariIni = () => tanggalDari(Date.now());
export const geserHari = (tanggal: string, hari: number) => new Date(Date.parse(tanggal) + hari * 864e5).toISOString().slice(0, 10);

const tulis = (tanggal: string, opsi: Intl.DateTimeFormatOptions) => new Date(`${tanggal}T00:00`).toLocaleDateString('id-ID', opsi);
export const tulisTanggal = (tanggal: string) => tulis(tanggal, { day: 'numeric', month: 'short' });
export const tulisHari = (tanggal: string) => tulis(tanggal, { weekday: 'short' });
export const tulisLengkap = (tanggal: string) => tulis(tanggal, { weekday: 'long', day: 'numeric', month: 'long' });
export const tulisJam = (waktu: number) => formatJam.format(waktu);
/** Jam kalau hari ini, tanggal kalau hari lain. */
export const tulisWaktu = (waktu: number) => (tanggalDari(waktu) === hariIni() ? tulisJam(waktu) : tulisTanggal(tanggalDari(waktu)));

export const tulisKelas = (kelas: string) => `${kelas} ${Number(kelas) < 10 ? 'SMP' : 'SMA'}`;

const DEPAN_UMUM = /^(muhammad|muhamad|mohammad|mohamad|muh\.?|moh\.?|m\.?|abdul|siti|nur|ahmad)$/i;
/** Nama panggilan untuk tempat sempit. Nama depan yang umum ditambah kata berikutnya. */
export const namaPendek = (nama: string) => {
  const kata = nama.trim().split(/\s+/);
  return DEPAN_UMUM.test(kata[0]) ? kata.slice(0, 2).join(' ') : kata[0];
};

export const emailSah = (email: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
