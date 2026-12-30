'use client';

import { useState, type FormEvent } from 'react';
import { Button, CheckField, Empty, LoadError, Loading, Page, inputClass } from '../../components/admin/ui';
import { useAdminUI } from '../../components/admin/useAdminUI';
import FormSetoran from '../../hub/FormSetoran';
import { useHub } from '../../hub/HubContext';
import LangkahIzin from '../../hub/LangkahIzin';
import { Angka, Kotak, Pilihan, Tanda, TandaNilai } from '../../hub/bagian';
import { Ikon } from '../../hub/gambar/Ikon';
import { PohonJuz } from '../../hub/gambar/PohonJuz';
import { Sosok } from '../../hub/gambar/Sosok';
import { useAksi, useRekaman } from '../../hub/hooks';
import { hitungJuz, tulisBacaan } from '../../hub/quran';
import {
  bisaMencatat, hariIni, labelAbsensi, labelCatatan, labelSetoran, tulisKelas, tulisTanggal,
  type Absensi, type Catatan, type Isian, type Jenis, type Santri
} from '../../hub/types';

const SEKALI_TAMPIL = 5;
const nadaCatatan = { prestasi: 'hijau', pelanggaran: 'merah', kesehatan: 'kuning' } as const;

const FormCatatan = ({ sibuk, onSimpan }: { sibuk: boolean; onSimpan: (data: Isian<'catatan'>) => void }) => {
  const [jenis, setJenis] = useState<Catatan['jenis']>('prestasi');
  const [isi, setIsi] = useState('');
  const [dibagikan, setDibagikan] = useState(false);

  const kirim = (e: FormEvent) => {
    e.preventDefault();
    onSimpan({ jenis, isi: isi.trim(), dibagikan, tanggal: hariIni() });
  };

  return (
    <form onSubmit={kirim} className="hub-masuk mb-4 space-y-4 rounded-sm bg-gray-50 p-3 sm:p-4">
      <Pilihan label="Jenis catatan" items={labelCatatan} nilai={jenis} onPilih={setJenis} />
      <textarea aria-label="Isi catatan" placeholder="Tulis catatan" rows={3} maxLength={1000} value={isi} onChange={(e) => setIsi(e.target.value)} className={inputClass} />
      <CheckField
        label="Bagikan ke orang tua"
        hint={jenis === 'prestasi' ? 'Santri juga bisa membacanya.' : 'Santri tidak bisa membacanya.'}
        checked={dibagikan}
        onChange={(e) => setDibagikan(e.target.checked)}
      />
      <Button type="submit" variant="primary" disabled={sibuk || !isi.trim()} className="w-full">Simpan</Button>
    </form>
  );
};

const Profil = ({ santri }: { santri: Santri }) => {
  const { store, izin } = useHub();
  const { confirm } = useAdminUI();
  const { sibuk, jalankan } = useAksi();
  const [form, setForm] = useState<'setoran' | 'catatan' | null>(null);
  const [tampil, setTampil] = useState(SEKALI_TAMPIL);
  const setoran = useRekaman('setoran', santri, null);
  const absensi = useRekaman('absensi', santri, 40);
  const catatan = useRekaman('catatan', santri, 30);

  if (setoran.gagal || absensi.gagal || catatan.gagal) {
    return <LoadError onRetry={() => [setoran, absensi, catatan].forEach((item) => item.ulang())} />;
  }
  if (!setoran.data || !absensi.data || !catatan.data) return <Loading />;

  const juz = hitungJuz(santri.juzAwal, setoran.data.filter((item) => item.jenis === 'baru' && item.nilai !== 'ulang'));
  const bulan = hariIni().slice(0, 7);
  const absenBulan = absensi.data.filter((item) => item.tanggal.startsWith(bulan));
  const izinTerakhir = (izin ?? []).filter((item) => item.santriId === santri.id && item.tahap !== 'batal').slice(0, 2);

  const simpan = async <K extends Jenis>(jenis: K, isi: Isian<K>) => {
    if (await jalankan('Tersimpan.', () => store.tambah(jenis, santri.id, isi))) setForm(null);
  };

  const tombolHapus = (jenis: Jenis, id: string, nama: string) => (
    <Button
      variant="danger"
      aria-label={`Hapus ${nama}`}
      disabled={sibuk}
      className="px-2!"
      onClick={async () => {
        if (!(await confirm({ title: `Hapus ${nama}?`, body: 'Data yang dihapus tidak bisa dikembalikan.', action: 'Hapus', danger: true }))) return;
        await jalankan('Sudah dihapus.', () => store.hapus(jenis, santri.id, id));
      }}
    >
      <Ikon nama="hapus" className="h-5 w-5" />
    </Button>
  );

  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <Kotak judul={`${juz.reduce((jumlah, item) => jumlah + item, 0).toLocaleString('id-ID', { maximumFractionDigits: 1 })} juz`} ikon="baru"><PohonJuz juz={juz} /></Kotak>
      <div className="flex min-w-0 flex-col gap-5">
        <Kotak judul="Bulan ini" ikon="kalender">
          <Angka items={(Object.keys(labelAbsensi) as Absensi['status'][]).map((status) => ({ ikon: status, label: labelAbsensi[status], nilai: absenBulan.filter((item) => item.status === status).length }))} />
        </Kotak>
        <section className="hub-kartu flex-1 p-4 sm:p-6">
          <h2 className="mb-4 flex min-h-10 items-center gap-2 text-lg font-bold"><Ikon nama="surat" className="h-6 w-6 text-brand" />Izin</h2>
          {izinTerakhir.length === 0 && <p className="py-6 text-center text-gray-600">Belum ada izin</p>}
          <div className="space-y-6">{izinTerakhir.map((item) => <LangkahIzin key={item.id} izin={item} />)}</div>
        </section>
      </div>

      <Kotak judul="Setoran" ikon="murojaah" aksi={form !== 'setoran' && <Button variant="primary" onClick={() => setForm('setoran')} className="gap-2"><Ikon nama="tambah" className="h-5 w-5" />Setoran</Button>}>
        {form === 'setoran' && <FormSetoran id="setoran" riwayat={setoran.data} sibuk={sibuk} onSimpan={(isi) => simpan('setoran', isi)} onBatal={() => setForm(null)} />}
        {setoran.data.length === 0 && <p className="py-6 text-center text-gray-600">Belum ada setoran</p>}
        <ul className="divide-y divide-gray-200">
          {setoran.data.slice(0, tampil).map((item) => (
            <li key={item.id} className="flex items-center gap-3 py-3">
              <Ikon nama={item.jenis} className="h-6 w-6 text-brand" />
              <div className="min-w-0 flex-1">
                <p className="wrap-break-word font-semibold">{tulisBacaan(item)}</p>
                <p className="text-sm text-gray-600">{tulisTanggal(item.tanggal)} · {labelSetoran[item.jenis]}</p>
                {item.catatan && <p className="wrap-break-word text-sm text-gray-800">{item.catatan}</p>}
              </div>
              <TandaNilai nilai={item.nilai} />
              {tombolHapus('setoran', item.id, 'setoran ini')}
            </li>
          ))}
        </ul>
        {setoran.data.length > tampil && <Button className="mx-auto mt-3 flex!" onClick={() => setTampil(tampil + SEKALI_TAMPIL)}>Lagi</Button>}
      </Kotak>

      <Kotak judul="Catatan" ikon="pensil" aksi={<Button onClick={() => setForm(form === 'catatan' ? null : 'catatan')} className="gap-2">{form === 'catatan' ? 'Batal' : <><Ikon nama="tambah" className="h-5 w-5" />Catatan</>}</Button>}>
        {form === 'catatan' && <FormCatatan sibuk={sibuk} onSimpan={(isi) => simpan('catatan', isi)} />}
        {catatan.data.length === 0 && <p className="py-6 text-center text-gray-600">Belum ada catatan</p>}
        <ul className="divide-y divide-gray-200">
          {catatan.data.map((item) => (
            <li key={item.id} className="flex items-start gap-3 py-3">
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
                  <Tanda nada={nadaCatatan[item.jenis]}><Ikon nama={item.jenis} className="h-4 w-4" />{labelCatatan[item.jenis]}</Tanda>
                  {tulisTanggal(item.tanggal)}
                  <span className="inline-flex items-center gap-1"><Ikon nama={item.dibagikan ? 'bagikan' : 'rahasia'} className="h-4 w-4" />{item.dibagikan ? 'Dibagikan' : 'Internal'}</span>
                </p>
                <p className="mt-1.5 whitespace-pre-line wrap-break-word">{item.isi}</p>
              </div>
              {tombolHapus('catatan', item.id, 'catatan ini')}
            </li>
          ))}
        </ul>
      </Kotak>
    </div>
  );
};

const ProfilSantri = ({ id }: { id: string }) => {
  const { santri: semua, peran } = useHub();
  const santri = semua.find((item) => item.id === id);
  if (!santri || !bisaMencatat(peran)) return <Page><Empty title="Santri tidak ditemukan" /></Page>;
  return (
    <Page>
      <header className="mb-6 flex items-center gap-4">
        <Sosok id={santri.id} putri={santri.putri} className="h-16 w-16" />
        <div className="min-w-0">
          <h1 className="wrap-break-word text-2xl font-bold">{santri.nama}</h1>
          <p className="text-gray-600">{tulisKelas(santri.kelas)} · {santri.halaqah}</p>
        </div>
      </header>
      <Profil key={santri.id} santri={santri} />
    </Page>
  );
};

export default ProfilSantri;
