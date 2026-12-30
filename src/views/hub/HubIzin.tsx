'use client';

import { useState, type FormEvent } from 'react';
import { Button, Empty, Field, LoadError, Loading, Page, PageHeader, inputClass } from '../../components/admin/ui';
import { useHub } from '../../hub/HubContext';
import KartuIzin from '../../hub/KartuIzin';
import { Cepat, Pilihan } from '../../hub/bagian';
import { Ikon } from '../../hub/gambar/Ikon';
import { Sosok } from '../../hub/gambar/Sosok';
import { useAksi } from '../../hub/hooks';
import { hariIni, izinAktif, izinMenunggu, labelJenisIzin, namaPendek, type DataIzin, type Izin, type Santri } from '../../hub/types';

const ALASAN = ['Acara keluarga', 'Berobat', 'Keperluan'];
const PENJEMPUT = ['Ayah', 'Ibu', 'Kakak'];
const SEKALI_TAMPIL = 10;

const FormIzin = ({ anak }: { anak: Santri[] }) => {
  const { store, santri: semuaAnak } = useHub();
  const { sibuk, jalankan } = useAksi();
  const [santriId, setSantriId] = useState(anak[0].id);
  const [jenis, setJenis] = useState<DataIzin['jenis']>('pulang');
  const [tanggal, setTanggal] = useState(hariIni);
  const [kembali, setKembali] = useState(hariIni);
  const [alasan, setAlasan] = useState('');
  const [penjemput, setPenjemput] = useState('');
  const santri = anak.find((item) => item.id === santriId) ?? anak[0];
  const lengkap = tanggal && kembali >= tanggal && alasan.trim() && (jenis === 'keluar' || penjemput.trim());

  const kirim = async (e: FormEvent) => {
    e.preventDefault();
    await jalankan('Izin terkirim ke ustadz.', () =>
      store.ajukanIzin(santri, { jenis, tanggal, kembali, alasan: alasan.trim(), penjemput: penjemput.trim() })
    );
  };

  return (
    <form onSubmit={kirim} className="hub-kartu hub-masuk mb-8 p-4 sm:p-6">
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="space-y-5">
          {semuaAnak.length > 1 && (
            <div role="group" aria-label="Santri" className="grid auto-cols-fr grid-flow-col gap-2">
              {anak.map((item) => (
                <button key={item.id} type="button" aria-pressed={item.id === santri.id} onClick={() => setSantriId(item.id)} className={`flex min-w-0 flex-col items-center rounded-sm p-2 text-sm font-semibold ${item.id === santri.id ? 'bg-brand-tint text-brand' : 'text-gray-600 hover:bg-gray-100'}`}>
                  <Sosok id={item.id} putri={item.putri} />
                  <span className="w-full truncate text-center">{namaPendek(item.nama)}</span>
                </button>
              ))}
            </div>
          )}
          <Pilihan label="Jenis izin" items={labelJenisIzin} nilai={jenis} onPilih={setJenis} />
          <div className="grid grid-cols-1 gap-4 min-[400px]:grid-cols-2">
            <Field label="Berangkat" htmlFor="izin-mulai">
              <input
                id="izin-mulai"
                type="date"
                required
                min={hariIni()}
                value={tanggal}
                onChange={(e) => {
                  setTanggal(e.target.value);
                  if (kembali < e.target.value) setKembali(e.target.value);
                }}
                className={inputClass}
              />
            </Field>
            <Field label="Kembali" htmlFor="izin-kembali">
              <input id="izin-kembali" type="date" required min={tanggal} value={kembali} onChange={(e) => setKembali(e.target.value)} className={inputClass} />
            </Field>
          </div>
        </div>
        <div className="space-y-5">
          <Field label="Alasan" htmlFor="izin-alasan">
            <div className="space-y-2">
              <Cepat items={ALASAN} nilai={alasan} onPilih={setAlasan} />
              <input id="izin-alasan" maxLength={200} value={alasan} onChange={(e) => setAlasan(e.target.value)} className={inputClass} />
            </div>
          </Field>
          <Field label="Penjemput" optional={jenis === 'keluar'} htmlFor="izin-penjemput">
            <div className="space-y-2">
              <Cepat items={PENJEMPUT} nilai={penjemput} onPilih={setPenjemput} />
              <input id="izin-penjemput" maxLength={100} value={penjemput} onChange={(e) => setPenjemput(e.target.value)} className={inputClass} />
            </div>
          </Field>
        </div>
      </div>
      <Button type="submit" variant="primary" disabled={sibuk || !lengkap} className="mt-6 min-h-13 w-full gap-2 text-base"><Ikon nama="surat" />{sibuk ? 'Mengirim…' : 'Ajukan'}</Button>
    </form>
  );
};

const HubIzin = () => {
  const { santri, peran, izin, izinGagal, muatUlang } = useHub();
  const [tampil, setTampil] = useState(SEKALI_TAMPIL);

  if (peran === 'security') return <Page><Empty title="Buka lewat Gerbang" /></Page>;
  if (izinGagal) return <Page><LoadError onRetry={muatUlang} /></Page>;
  if (!izin) return <Page><Loading /></Page>;

  // Satu santri hanya boleh punya satu izin yang berjalan
  const bebas = peran === 'wali' ? santri.filter((item) => !izin.some((i) => i.santriId === item.id && izinAktif(i))) : [];
  const urutan = (item: Izin) => (izinMenunggu(item, peran) ? 0 : izinAktif(item) ? 1 : 2);
  const berjalan = izin.filter(izinAktif).sort((a, b) => urutan(a) - urutan(b));
  const selesai = izin.filter((item) => !izinAktif(item));

  return (
    <Page>
      <PageHeader title="Izin" />
      {berjalan.length > 0 && <ul className="mb-8 grid gap-5 xl:grid-cols-2">{berjalan.map((item) => <KartuIzin key={item.id} izin={item} />)}</ul>}
      {bebas.length > 0 && <FormIzin key={bebas.map((item) => item.id).join()} anak={bebas} />}
      {selesai.length > 0 && (
        <section>
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold"><Ikon nama="jam" className="h-6 w-6 text-brand" />Riwayat</h2>
          <ul className="grid gap-5 xl:grid-cols-2">{selesai.slice(0, tampil).map((item) => <KartuIzin key={item.id} izin={item} />)}</ul>
          {selesai.length > tampil && <Button className="mx-auto mt-5 flex!" onClick={() => setTampil(tampil + SEKALI_TAMPIL)}>Lagi</Button>}
        </section>
      )}
      {izin.length === 0 && peran !== 'wali' && <p className="py-10 text-center text-gray-600">Belum ada izin</p>}
    </Page>
  );
};

export default HubIzin;
