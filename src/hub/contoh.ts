import { urutNama, type HubStore } from './store';
import {
  geserHari, hariIni, jejakTahap, labelPeran, type DataSantri, type Izin, type Jenis, type Pegawai, type Peran, type Rekaman, type Santri
} from './types';

// Data karangan untuk mencoba hub di komputer sendiri. Tersimpan di browser, tidak pernah ke server.
// Semua tab memakai data yang sama, jadi izin bisa dicoba dari beberapa peran sekaligus.
const KUNCI = 'hub-contoh-3';

type Isi = { santri: Record<string, DataSantri>; pegawai: Pegawai[]; izin: Izin[] } & { [K in Jenis]: Record<string, Rekaman[K][]> };

const akun: Record<Peran, string> = {
  admin: 'admin@contoh.id', ustadz: 'ustadz@contoh.id', security: 'security@contoh.id', wali: 'wali@contoh.id', santri: 'santri@contoh.id'
};

const mundur = (hari: number) => geserHari(hariIni(), -hari);
const jam = (hari: number, pukul: string) => Date.parse(`${mundur(hari)}T${pukul}:00+07:00`);

const buat = (): Isi => {
  const isi: Isi = {
    santri: {}, setoran: {}, absensi: {}, catatan: {}, izin: [],
    pegawai: [
      { email: akun.ustadz, nama: 'Ustadz Contoh', peran: ['ustadz'] },
      { email: akun.security, nama: 'Security Contoh', peran: ['security'] }
    ]
  };
  ['Akmal', 'Bilal', 'Dzaki', 'Fatih', 'Hasan', 'Ilyas', 'Salman', 'Umar', 'Aisyah', 'Hafsah', 'Maryam', 'Zahra'].forEach((nama, i) => {
    const id = `contoh-${i + 1}`;
    const putri = i >= 8;
    isi.santri[id] = {
      nama: `${nama} Contoh`, putri, kelas: putri ? '10' : '7', halaqah: putri ? 'Halaqah B' : 'Halaqah A',
      ustadz: [akun.ustadz], wali: i === 0 || i === 8 ? [akun.wali] : [], akun: i === 0 ? akun.santri : '',
      juzAwal: i % 3 === 0 ? [28, 29, 30] : i % 2 ? [30] : [29, 30], izinOrtu: true,
      ...(i % 4 === 0 && { foto: `/foto/${['tentang', 'program', 'galeri'][i / 4]}.jpg` })
    };
    const catat = (hari: number, pukul: string) => ({ id: `${id}-${hari}`, tanggal: mundur(hari), oleh: akun.ustadz, dibuat: jam(hari, pukul) });
    isi.setoran[id] = [1, 2, 3, 4, 5].map((hari) => ({
      ...catat(hari, '05:40'),
      jenis: hari === 3 ? 'murojaah' : 'baru',
      surat: hari === 3 ? 78 : 36,
      dari: { 1: 31, 2: 21, 3: 1, 4: 11, 5: 1 }[hari] ?? 1,
      sampai: { 1: 40, 2: 30, 3: 40, 4: 20, 5: 10 }[hari] ?? 10,
      nilai: hari === 4 ? 'cukup' : 'lancar',
      catatan: hari === 4 ? 'Perhatikan panjang mad.' : ''
    }));
    isi.absensi[id] = [0, 1, 2, 3, 4, 5].filter((hari) => hari > 0 || i === 0 || i === 1).map((hari) => ({
      ...catat(hari, '05:05'), id: mundur(hari), status: hari === 3 && i === 0 ? 'sakit' : 'hadir'
    }));
    isi.catatan[id] = [];
  });
  isi.catatan['contoh-1'] = [
    { id: 'a', tanggal: mundur(2), jenis: 'prestasi', isi: 'Juara 2 lomba pidato kecamatan.', dibagikan: true, oleh: akun.ustadz, dibuat: jam(2, '16:20') },
    { id: 'b', tanggal: mundur(3), jenis: 'kesehatan', isi: 'Demam, istirahat di asrama.', dibagikan: true, oleh: akun.ustadz, dibuat: jam(3, '08:15') },
    { id: 'c', tanggal: mundur(8), jenis: 'pelanggaran', isi: 'Terlambat salat Subuh berjemaah.', dibagikan: false, oleh: akun.ustadz, dibuat: jam(8, '05:10') }
  ];
  const izin = (no: number, data: Partial<Izin>): Izin => {
    const { nama, kelas, putri } = isi.santri[`contoh-${no}`];
    return {
      id: `izin-${no}`, santriId: `contoh-${no}`, nama, kelas, putri, jenis: 'pulang', tanggal: hariIni(), kembali: mundur(-2),
      alasan: 'Acara keluarga', penjemput: 'Ayah', tahap: 'ustadz', alasanTolak: '', jejak: {}, oleh: akun.wali, dibuat: jam(1, '19:30'), ...data
    };
  };
  const ustadz = { oleh: akun.ustadz, waktu: jam(1, '20:10') };
  isi.izin = [
    izin(2, {}),
    izin(5, { tahap: 'security', penjemput: 'Ibu', jejak: { ustadz } }),
    izin(4, {
      tahap: 'keluar', jenis: 'keluar', alasan: 'Berobat', tanggal: mundur(2), kembali: mundur(1), dibuat: jam(3, '10:00'),
      jejak: { ustadz: { ...ustadz, waktu: jam(3, '11:00') }, keluar: { oleh: akun.security, waktu: jam(2, '08:05') } }
    }),
    izin(1, {
      tahap: 'kembali', tanggal: mundur(20), kembali: mundur(18), dibuat: jam(21, '09:00'),
      jejak: { ustadz: { ...ustadz, waktu: jam(21, '12:00') }, keluar: { oleh: akun.security, waktu: jam(20, '08:00') }, kembali: { oleh: akun.security, waktu: jam(18, '16:30') } }
    })
  ];
  return isi;
};

const muat = (): Isi => {
  const simpanan = localStorage.getItem(KUNCI);
  if (simpanan) return JSON.parse(simpanan);
  const isi = buat();
  localStorage.setItem(KUNCI, JSON.stringify(isi));
  return isi;
};

const pendengar = new Set<() => void>();
const kabari = () => pendengar.forEach((panggil) => panggil());
window.addEventListener('storage', (e) => { if (e.key === KUNCI) kabari(); });

const dengar = (panggil: () => void) => {
  pendengar.add(panggil);
  queueMicrotask(() => { if (pendengar.has(panggil)) panggil(); });
  return () => { pendengar.delete(panggil); };
};

const ubah = async (aksi: (isi: Isi) => void) => {
  const isi = muat();
  aksi(isi);
  localStorage.setItem(KUNCI, JSON.stringify(isi));
  kabari();
};

export const bukaContoh = (peran: Peran): HubStore => {
  const email = akun[peran];
  return {
    email,
    foto: '/gcni-logo.png',
    masuk: async () => ({
      daftarPeran: Object.keys(labelPeran) as Peran[],
      santri: Object.entries(muat().santri)
        .filter(([, item]) =>
          peran === 'admin' || (peran === 'ustadz' && item.ustadz.includes(email)) || (peran === 'wali' && item.wali.includes(email)) || (peran === 'santri' && item.akun === email)
        )
        .map(([id, item]): Santri => ({ ...item, id, peran }))
        .sort(urutNama)
    }),
    pantau: <K extends Jenis>(jenis: K, santri: Santri, batas: number | null, ok: (data: Rekaman[K][]) => void) =>
      dengar(() => {
        let hasil = (muat()[jenis] as Record<string, Rekaman[K][]>)[santri.id] ?? [];
        if (jenis === 'catatan' && (peran === 'wali' || peran === 'santri')) {
          hasil = hasil.filter((item) => 'dibagikan' in item && item.dibagikan && (peran === 'wali' || item.jenis === 'prestasi'));
        }
        ok([...hasil].sort((a, b) => b.dibuat - a.dibuat).slice(0, batas ?? undefined));
      }),
    pantauIzin: (_, santri, ok) =>
      dengar(() => {
        const milik = new Set(santri.map((item) => item.id));
        const boleh = (item: Izin) =>
          peran === 'admin' || (peran === 'security' ? item.tahap === 'security' || item.tahap === 'keluar' : milik.has(item.santriId));
        ok(muat().izin.filter(boleh).sort((a, b) => b.dibuat - a.dibuat));
      }),
    tambah: (jenis, santriId, data) =>
      ubah((isi) => {
        const daftar = isi[jenis] as Record<string, { id: string }[]>;
        const id = jenis === 'absensi' ? data.tanggal : crypto.randomUUID();
        const baru = { ...data, id, oleh: email, dibuat: Date.now() };
        daftar[santriId] = [baru, ...(daftar[santriId] ?? []).filter((item) => item.id !== id)];
      }),
    hapus: (jenis, santriId, id) =>
      ubah((isi) => {
        const daftar = isi[jenis] as Record<string, { id: string }[]>;
        daftar[santriId] = daftar[santriId].filter((item) => item.id !== id);
      }),
    ajukanIzin: ({ id, nama, kelas, putri }, data) =>
      ubah((isi) => {
        isi.izin.push({ ...data, id: crypto.randomUUID(), santriId: id, nama, kelas, putri, tahap: 'ustadz', alasanTolak: '', jejak: {}, oleh: email, dibuat: Date.now() });
      }),
    majukanIzin: (izin, tahap, alasanTolak = '') =>
      ubah((isi) => {
        isi.izin = isi.izin.map((item) =>
          item.id === izin.id ? { ...item, tahap, alasanTolak, jejak: { ...item.jejak, [jejakTahap[tahap]]: { oleh: email, waktu: Date.now() } } } : item
        );
      }),
    simpanSantri: (id, data) => ubah((isi) => { isi.santri[id ?? crypto.randomUUID()] = data; }),
    hapusSantri: (id) =>
      ubah((isi) => {
        delete isi.santri[id];
        isi.izin = isi.izin.filter((item) => item.santriId !== id);
      }),
    ambilPegawai: async () => muat().pegawai.sort(urutNama),
    simpanPegawai: (data) => ubah((isi) => { isi.pegawai = [...isi.pegawai.filter((item) => item.email !== data.email), data]; }),
    hapusPegawai: (alamat) => ubah((isi) => { isi.pegawai = isi.pegawai.filter((item) => item.email !== alamat); })
  };
};
