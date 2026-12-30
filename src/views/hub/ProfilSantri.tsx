'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LoadError } from '../../components/admin/ui';
import { useAdminUI } from '../../components/admin/useAdminUI';
import { useHub } from '../../hub/HubContext';
import { Baris, Daftar, Foto, Kolom, Layar, Memuat, Pilihan, TandaIzin, TidakAda, tombolClass } from '../../hub/bagian';
import { Panel } from '../../hub/gambar/Grafik';
import { useAksi, useRekaman } from '../../hub/hooks';
import { jumlahJuz } from '../../hub/quran';
import { bisaMencatat, hariIni, izinAktif, labelAbsensi, labelJenisIzin, namaPendek, tulisKelas, type Santri } from '../../hub/types';

const Profil = ({ santri }: { santri: Santri }) => {
  const { store, izin, peran, muatUlang } = useHub();
  const { confirm } = useAdminUI();
  const { sibuk, jalankan } = useAksi();
  const router = useRouter();
  const setoran = useRekaman('setoran', santri, null);
  const absensi = useRekaman('absensi', santri, 40);
  if (setoran.gagal || absensi.gagal) return <LoadError onRetry={() => { setoran.ulang(); absensi.ulang(); }} />;
  if (!setoran.data || !absensi.data) return <Memuat />;

  const alamat = `/hub/santri/${santri.id}`;
  const berjalan = (izin ?? []).find((item) => item.santriId === santri.id && izinAktif(item));
  const bulan = hariIni().slice(0, 7);

  const hapus = async () => {
    const yakin = await confirm({
      title: `Hapus ${santri.nama}?`,
      body: 'Semua setoran, kehadiran, izin, catatan, nilai, rapor, dan tagihannya ikut terhapus dan tidak bisa dikembalikan.',
      action: 'Hapus',
      danger: true
    });
    if (!yakin || !(await jalankan(`${santri.nama} dihapus.`, () => store.hapusSantri(santri.id)))) return;
    router.replace('/hub');
    await muatUlang();
  };

  return (
    <Kolom
      utama={<>
      <Panel className="flex items-center gap-4 p-5 lg:p-8">
        <Foto nama={santri.nama} foto={santri.foto} besar="besar" className="ring-4 ring-white/40 lg:size-28!" />
        <div className="min-w-0">
          <h2 className="wrap-break-word text-judul">{santri.nama}</h2>
          <p className="text-emerald-100">{tulisKelas(santri.kelas)}, {santri.halaqah}</p>
        </div>
      </Panel>

      <section>
        <h3 className="mb-2 px-1 text-ket font-semibold text-gray-600">Hari ini</h3>
        <Pilihan
          label="Kehadiran hari ini"
          items={labelAbsensi}
          nilai={absensi.data.find((item) => item.tanggal === hariIni())?.status}
          disabled={sibuk}
          onPilih={(status) => jalankan(`${namaPendek(santri.nama)}: ${labelAbsensi[status]}`, () => store.tambah('absensi', santri.id, { tanggal: hariIni(), status }))}
        />
      </section>
      </>}
      samping={<>
      <Daftar>
        {berjalan && <Baris href={`/hub/izin/${berjalan.id}`} ikon="surat" judul={`Izin ${labelJenisIzin[berjalan.jenis].toLowerCase()}`} kanan={<TandaIzin izin={berjalan} />} />}
        <Baris href={`${alamat}/hafalan`} ikon="baru" judul="Hafalan" kanan={<span className="text-gray-700">{jumlahJuz(santri, setoran.data)} juz</span>} />
        <Baris href={`${alamat}/kehadiran`} ikon="kalender" judul="Kehadiran" kanan={<span className="text-gray-700">{absensi.data.filter((item) => item.status === 'hadir' && item.tanggal.startsWith(bulan)).length} hari</span>} />
        <Baris href={`${alamat}/catatan`} ikon="pensil" judul="Catatan" />
        <Baris href={`${alamat}/nilai`} ikon="nilai" judul="Nilai" />
        <Baris href={`${alamat}/rapor`} ikon="rapor" judul="Rapor" />
        {peran === 'admin' && <Baris href={`${alamat}/bayar`} ikon="bayar" judul="Pembayaran" />}
      </Daftar>

      {peran === 'admin' && (
        <Daftar>
          <Baris href={`${alamat}/ubah`} ikon="santri" judul="Ubah data" />
          <Baris onClick={hapus} disabled={sibuk} ikon="hapus" judul="Hapus santri" bahaya />
        </Daftar>
      )}
      </>}
    />
  );
};

const ProfilSantri = ({ id }: { id: string }) => {
  const { santri: semua, peran } = useHub();
  const santri = semua.find((item) => item.id === id);
  if (!santri || !bisaMencatat(peran)) return <TidakAda judul="Santri tidak ditemukan" />;
  return <Layar judul="Santri" kembali="/hub" utama={<Link href={`/hub/santri/${id}/setoran`} className={tombolClass()}>Catat setoran</Link>}><Profil key={santri.id} santri={santri} /></Layar>;
};

export default ProfilSantri;
