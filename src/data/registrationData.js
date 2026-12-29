// Berkas pendaftaran. Kunci (key) harus sama dengan DOCUMENT_TYPES di workers/gcni/src/index.js
export const documents = [
  { key: 'foto', label: 'Pas foto', hint: 'Foto terbaru dengan latar merah.', required: true },
  { key: 'akta', label: 'Akta kelahiran', hint: 'Seluruh halaman terlihat jelas.', required: true },
  { key: 'kk', label: 'Kartu Keluarga', hint: 'KK terbaru yang memuat nama calon santri.', required: true },
  { key: 'ktp_ortu', label: 'KTP orang tua atau wali', hint: 'KTP ayah dan ibu boleh digabung dalam satu foto atau PDF.', required: true },
  { key: 'ijazah', label: 'Ijazah atau SKL', hint: 'Boleh menyusul kalau belum terbit.' },
  { key: 'rapor', label: 'Rapor terakhir', hint: 'Halaman nilai semester terakhir.' },
  { key: 'surat_sehat', label: 'Surat keterangan sehat', hint: 'Dari dokter atau puskesmas. Boleh menyusul.' },
  { key: 'surat_pindah', label: 'Surat pindah sekolah', hint: 'Hanya untuk santri pindahan.', transferOnly: true },
  { key: 'pendukung', label: 'Berkas beasiswa', hint: 'Sertifikat prestasi, sertifikat tahfidz, KIP, atau SKTM.' },
  { key: 'bukti_bayar', label: 'Bukti pembayaran', hint: 'Foto atau tangkapan layar bukti transfer.' }
];

export const documentLabel = (key) => documents.find((item) => item.key === key)?.label || key;

export const isTransfer = (kelas) => Boolean(kelas) && kelas !== '7' && kelas !== '10';

/** Berkas yang diminta. Bukti pembayaran wajib kalau rekening sudah diisi admin. */
export const documentsFor = ({ kelas, needsPayment }) =>
  documents
    .filter((item) => !item.transferOnly || isTransfer(kelas))
    .map((item) => (item.key === 'bukti_bayar' ? { ...item, required: Boolean(needsPayment) } : item));

export const classOptions = { SMP: ['7', '8', '9'], SMA: ['10', '11', '12'] };

export const quranOptions = ['Belum lancar', 'Lancar', 'Lancar dengan tajwid'];

export const statuses = {
  baru: {
    label: 'Menunggu pemeriksaan',
    text: 'Pendaftaran sudah kami terima. Berkas diperiksa dalam 1 sampai 3 hari kerja.'
  },
  perbaikan: {
    label: 'Berkas perlu diperbaiki',
    text: 'Ada berkas yang perlu dikirim ulang. Baca catatan panitia, lalu upload berkasnya di bawah.'
  },
  dikirim_ulang: {
    label: 'Perbaikan sudah dikirim',
    text: 'Berkas perbaikan sudah kami terima dan akan diperiksa kembali.'
  },
  diverifikasi: {
    label: 'Berkas lengkap, menunggu tes',
    text: 'Berkas sudah lengkap. Tahap berikutnya tes akademik, tes baca Al-Qur’an, dan wawancara. Jadwalnya dikabarkan lewat WhatsApp.'
  },
  diterima: {
    label: 'Diterima',
    text: 'Alhamdulillah, calon santri diterima. Silakan lanjutkan dengan daftar ulang.'
  },
  daftar_ulang: {
    label: 'Daftar ulang selesai',
    text: 'Daftar ulang sudah selesai. Sampai bertemu di masa orientasi santri baru.'
  },
  ditolak: {
    label: 'Belum diterima',
    text: 'Mohon maaf, calon santri belum bisa kami terima. Terima kasih sudah mendaftar.'
  }
};

export const statusLabel = (status) => statuses[status]?.label || status;

/** Pilihan status untuk admin. "dikirim_ulang" hanya diisi oleh pendaftar. */
export const adminStatuses = Object.keys(statuses).filter((key) => key !== 'dikirim_ulang');

export const needsReview = (status) => status === 'baru' || status === 'dikirim_ulang';

/** Pendaftaran mulai Juli dihitung untuk tahun ajaran berikutnya. */
export const defaultAcademicYear = (date = new Date()) => {
  const start = date.getFullYear() + (date.getMonth() >= 6 ? 1 : 0);
  return `${start}/${start + 1}`;
};

/** 0812..., +62 812..., atau 812... menjadi 62812... Hasil null kalau bukan nomor yang sah. */
export const normalizePhone = (value = '') => {
  const digits = value.replace(/\D/g, '').replace(/^0+/, '').replace(/^(?=8)/, '62');
  return /^62\d{8,13}$/.test(digits) ? digits : null;
};

export const registrationIdPattern = /^GCNI-\d{2}-[2-9A-HJ-NP-Z]{5}-[2-9A-HJ-NP-Z]{5}$/;
