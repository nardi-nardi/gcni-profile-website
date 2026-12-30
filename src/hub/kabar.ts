import type { NamaIkon } from './gambar/Ikon';
import { tulisBacaan } from './quran';
import { hariIni, labelAbsensi, labelCatatan, labelJenisNilai, labelNilai, tanggalDari, tulisPeriode, type Absensi, type Catatan, type Izin, type KunciJejak, type Nilai, type Rapor, type Setoran } from './types';

export type Keadaan = 'belum' | 'keluar' | Absensi['status'];

export interface Kabar {
  id: string;
  tanggal: string;
  waktu: number;
  ikon: NamaIkon;
  judul: string;
  isi?: string;
  nada: 'hijau' | 'kuning' | 'biru' | 'merah';
}

const nadaNilai = { lancar: 'hijau', cukup: 'kuning', ulang: 'merah' } as const;
const kabarIzin: Record<Exclude<KunciJejak, 'batal'>, Pick<Kabar, 'ikon' | 'judul' | 'nada'>> = {
  ustadz: { ikon: 'ustadz', judul: 'Izin disetujui', nada: 'hijau' },
  keluar: { ikon: 'gerbang', judul: 'Keluar gerbang', nada: 'biru' },
  kembali: { ikon: 'pondok', judul: 'Kembali ke pondok', nada: 'hijau' },
  ditolak: { ikon: 'silang', judul: 'Izin ditolak', nada: 'merah' }
};

/** Gabungkan semua catatan menjadi satu garis waktu, terbaru di atas. */
export const susunKabar = (setoran: Setoran[], absensi: Absensi[], catatan: Catatan[], izin: Izin[], nilai: Nilai[], rapor: Rapor[]): Kabar[] =>
  [
    ...setoran.map((item): Kabar => ({
      id: item.id, tanggal: item.tanggal, waktu: item.dibuat, ikon: item.jenis, judul: tulisBacaan(item),
      isi: [labelNilai[item.nilai], item.catatan].filter(Boolean).join('. '), nada: nadaNilai[item.nilai]
    })),
    ...absensi.map((item): Kabar => ({
      id: `absen-${item.id}`, tanggal: item.tanggal, waktu: item.dibuat, ikon: item.status, judul: labelAbsensi[item.status],
      nada: item.status === 'hadir' ? 'hijau' : item.status === 'alpa' ? 'merah' : item.status === 'izin' ? 'biru' : 'kuning'
    })),
    ...catatan.map((item): Kabar => ({
      id: `catatan-${item.id}`, tanggal: item.tanggal, waktu: item.dibuat, ikon: item.jenis, judul: labelCatatan[item.jenis], isi: item.isi,
      nada: item.jenis === 'prestasi' ? 'hijau' : item.jenis === 'pelanggaran' ? 'merah' : 'kuning'
    })),
    ...nilai.map((item): Kabar => ({
      id: `nilai-${item.id}`, tanggal: item.tanggal, waktu: item.dibuat, ikon: 'nilai', judul: `${item.mapel}: ${item.angka}`, isi: labelJenisNilai[item.jenis], nada: 'biru'
    })),
    ...rapor.map((item): Kabar => ({ id: `rapor-${item.id}`, tanggal: item.tanggal, waktu: item.dibuat, ikon: 'rapor', judul: 'Rapor terbit', isi: tulisPeriode(item.periode), nada: 'hijau' })),
    ...izin.flatMap((item) =>
      (Object.keys(kabarIzin) as (keyof typeof kabarIzin)[]).flatMap((kunci): Kabar[] => {
        const waktu = item.jejak[kunci]?.waktu;
        if (!waktu) return [];
        return [{ ...kabarIzin[kunci], id: `${item.id}-${kunci}`, tanggal: tanggalDari(waktu), waktu, isi: kunci === 'ditolak' ? item.alasanTolak : undefined }];
      })
    )
  ].sort((a, b) => b.waktu - a.waktu);

/** Keadaan anak menurut catatan terakhir, beserta waktu pencatatannya. */
export const keadaanAnak = (absensi: Absensi[], izin: Izin[]): { keadaan: Keadaan; label: string; waktu?: number } => {
  const diLuar = izin.find((item) => item.tahap === 'keluar');
  if (diLuar) return { keadaan: 'keluar', label: 'Di luar pondok', waktu: diLuar.jejak.keluar?.waktu };
  const absen = absensi.find((item) => item.tanggal === hariIni());
  if (!absen) return { keadaan: 'belum', label: 'Belum dicatat' };
  return { keadaan: absen.status, label: labelAbsensi[absen.status], waktu: absen.dibuat };
};
