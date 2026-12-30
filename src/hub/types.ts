export type Peran = 'admin' | 'ustadz' | 'security' | 'wali' | 'santri';
export type PeranPegawai = 'ustadz' | 'security' | 'admin';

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

export interface Rekaman {
  setoran: Setoran;
  absensi: Absensi;
  catatan: Catatan;
}

export type Jenis = keyof Rekaman;
export type Isian<K extends Jenis> = Omit<Rekaman[K], 'id' | 'oleh' | 'dibuat'>;

export const labelPeran: Record<Peran, string> = { admin: 'Admin', ustadz: 'Ustadz', security: 'Security', wali: 'Orang tua', santri: 'Santri' };
export const labelNilai = { lancar: 'Lancar', cukup: 'Cukup', ulang: 'Ulangi' };
export const labelSetoran = { baru: 'Baru', murojaah: 'Murojaah' };
export const labelAbsensi = { hadir: 'Hadir', izin: 'Izin', sakit: 'Sakit', alpa: 'Alpa' };
export const labelJenisIzin = { pulang: 'Pulang', keluar: 'Keluar' };
export const labelCatatan = { prestasi: 'Prestasi', pelanggaran: 'Pelanggaran', kesehatan: 'Kesehatan' };

export const bisaMencatat = (peran: Peran) => peran === 'admin' || peran === 'ustadz';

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
