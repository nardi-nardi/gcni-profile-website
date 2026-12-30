'use client';

import { useCallback, useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Field, LoadError, inputClass } from '../../components/admin/ui';
import { useAdminUI } from '../../components/admin/useAdminUI';
import { useHub } from '../../hub/HubContext';
import {
  Baris, Daftar, Foto, Kolom, Kosong, Layar, Memuat, PilihAtauTulis, PilihBaris, Tahap, TandaTagihan, TidakAda, Tombol, tombolClass, useLangkah
} from '../../hub/bagian';
import { Panel } from '../../hub/gambar/Grafik';
import { Ikon } from '../../hub/gambar/Ikon';
import { useAksi, usePantau } from '../../hub/hooks';
import {
  geserHari, hariIni, lewatTempo, perluDibayar, tanggalDari, tulisKelas, tulisLengkap, tulisRupiah, tulisTanggal, type Rekening, type Santri, type Tagihan
} from '../../hub/types';

const total = (tagihan: Tagihan[]) => tagihan.reduce((jumlah, item) => jumlah + item.jumlah, 0);
/** Angka jutaan dikecilkan di HP supaya tetap satu baris. */
const ukuranUang = (jumlah: number) => (jumlah < 1e6 ? 'text-angka' : 'text-3xl font-bold sm:text-angka');
const alamatTagihan = (item: Tagihan) => `/hub/bayar/${item.santriId}/${item.id}`;

const BarisTagihan = ({ tagihan, santri }: { tagihan: Tagihan; santri?: Santri }) => (
  <Baris
    href={alamatTagihan(tagihan)}
    depan={santri && <Foto nama={santri.nama} foto={santri.foto} />}
    judul={santri ? santri.nama : tagihan.judul}
    ket={`${santri ? `${tagihan.judul}, ` : ''}${tulisRupiah(tagihan.jumlah)}`}
    kanan={<TandaTagihan tagihan={tagihan} />}
  />
);

const useRekening = () => {
  const { store } = useHub();
  const [rekening, setRekening] = useState<Rekening | null | undefined>();
  const [gagal, setGagal] = useState(false);
  const muat = useCallback(async () => {
    setGagal(false);
    try {
      setRekening(await store.ambilRekening());
    } catch (error) {
      console.error('Rekening gagal dimuat:', error);
      setGagal(true);
    }
  }, [store]);
  useEffect(() => { muat(); }, [muat]);
  return { rekening, gagal, ulang: muat };
};

/* Orang tua */

const BayarWali = () => {
  const { santri, tagihan, tagihanGagal, muatUlang } = useHub();
  if (tagihanGagal) return <Layar judul="Pembayaran"><LoadError onRetry={muatUlang} /></Layar>;
  if (!tagihan) return <Layar judul="Pembayaran"><Memuat /></Layar>;
  const kurang = tagihan.filter(perluDibayar);
  const dicek = tagihan.filter((item) => item.status === 'periksa');
  const lunas = tagihan.filter((item) => item.status === 'lunas').reverse();
  const milik = (item: Tagihan) => (santri.length > 1 ? santri.find(({ id }) => id === item.santriId) : undefined);
  const daftar = (judul: string, isi: Tagihan[]) =>
    isi.length > 0 && <Daftar judul={judul}>{isi.map((item) => <BarisTagihan key={`${item.santriId}-${item.id}`} tagihan={item} santri={milik(item)} />)}</Daftar>;

  return (
    <Layar judul="Pembayaran">
      <Kolom
        utama={
          <>
            <Panel className="p-6 lg:p-8">
              <p className="text-emerald-100">{kurang.length > 0 ? 'Perlu dibayar' : 'Tidak ada yang perlu dibayar'}</p>
              {kurang.length > 0 ? <p className={`mt-1 ${ukuranUang(total(kurang))}`}>{tulisRupiah(total(kurang))}</p> : <Ikon nama="hadir" className="mt-3 size-14 text-tunggu" />}
            </Panel>
            {daftar('Tagihan', kurang)}
            {daftar('Sedang dicek sekolah', dicek)}
          </>
        }
        samping={daftar('Sudah lunas', lunas)}
      />
    </Layar>
  );
};

/* Admin */

const SEKALI_TAMPIL = 20;

const BayarAdmin = () => {
  const { santri, tagihan, tagihanGagal, muatUlang } = useHub();
  const [tampil, setTampil] = useState(SEKALI_TAMPIL);
  const utama = <Link href="/hub/bayar/baru" className={tombolClass()}>Buat tagihan</Link>;
  if (tagihanGagal) return <Layar judul="Pembayaran"><LoadError onRetry={muatUlang} /></Layar>;
  if (!tagihan) return <Layar judul="Pembayaran"><Memuat /></Layar>;
  const dicek = tagihan.filter((item) => item.status === 'periksa');
  const kurang = tagihan.filter(perluDibayar);
  const baris = (item: Tagihan) => <BarisTagihan key={`${item.santriId}-${item.id}`} tagihan={item} santri={santri.find(({ id }) => id === item.santriId)} />;

  return (
    <Layar judul="Pembayaran" utama={utama}>
      <Kolom
        utama={
          <>
            <Panel className="grid grid-cols-[1fr_auto] items-end gap-4 p-6 lg:p-8">
              <div>
                <p className="text-emerald-100">Belum dibayar</p>
                <p className="mt-1 text-judul xl:text-4xl xl:font-bold">{tulisRupiah(total(kurang))}</p>
              </div>
              <div className="text-right">
                <p className="text-emerald-100">Terlambat</p>
                <p className="mt-1 text-judul xl:text-4xl xl:font-bold">{kurang.filter(lewatTempo).length}</p>
              </div>
            </Panel>
            {dicek.length > 0 && <Daftar judul="Perlu dicek">{dicek.map(baris)}</Daftar>}
            {dicek.length === 0 && kurang.length === 0 && <Kosong>Semua sudah lunas</Kosong>}
          </>
        }
        samping={
          <>
            <Daftar><Baris href="/hub/bayar/rekening" ikon="bayar" judul="Rekening sekolah" /></Daftar>
            {kurang.length > 0 && <Daftar judul="Belum lunas">{kurang.slice(0, tampil).map(baris)}</Daftar>}
            {kurang.length > tampil && <Tombol gaya="biasa" onClick={() => setTampil(tampil + SEKALI_TAMPIL)}>Lihat lagi</Tombol>}
          </>
        }
      />
    </Layar>
  );
};

const Pembayaran = () => {
  const { peran } = useHub();
  if (peran === 'wali') return <BayarWali />;
  if (peran === 'admin') return <BayarAdmin />;
  return <TidakAda judul="Halaman ini untuk orang tua dan admin" />;
};

/* Semua tagihan satu santri, termasuk yang lunas */

const useTagihanSantri = (santri: Santri) => {
  const { store } = useHub();
  return usePantau<Tagihan[]>(useCallback((ok, gagal) => store.pantauTagihan([santri], ok, gagal), [store, santri]));
};

const IsiBayarSantri = ({ santri }: { santri: Santri }) => {
  const { data, gagal, ulang } = useTagihanSantri(santri);
  if (gagal) return <LoadError onRetry={ulang} />;
  if (!data) return <Memuat />;
  if (data.length === 0) return <Kosong>Belum ada tagihan</Kosong>;
  return <Daftar judul={santri.nama}>{[...data].reverse().map((item) => <BarisTagihan key={item.id} tagihan={item} />)}</Daftar>;
};

export const BayarSantri = ({ id }: { id: string }) => {
  const { santri: semua, peran } = useHub();
  const santri = semua.find((item) => item.id === id);
  if (!santri || peran !== 'admin') return <TidakAda judul="Santri tidak ditemukan" />;
  return (
    <Layar judul="Pembayaran" kembali={`/hub/santri/${id}`} utama={<Link href={`/hub/bayar/baru?santri=${id}`} className={tombolClass()}>Buat tagihan</Link>}>
      <IsiBayarSantri santri={santri} />
    </Layar>
  );
};

/* Satu tagihan */

const KotakRekening = ({ rekening }: { rekening: Rekening }) => {
  const { notify } = useAdminUI();
  const salin = async () => {
    try {
      await navigator.clipboard.writeText(rekening.nomor.replace(/\D/g, ''));
      notify('Nomor rekening disalin.');
    } catch {
      notify('Belum bisa disalin. Tekan lama nomornya.', true);
    }
  };
  return (
    <section className="rounded-md border border-gray-200 bg-white p-4 lg:p-6">
      <h2 className="text-ket text-gray-600">Transfer ke {rekening.bank}</h2>
      <p className="mt-1 wrap-break-word text-judul tabular-nums">{rekening.nomor}</p>
      <p className="mb-4 mt-1 text-gray-700">{rekening.atasNama}</p>
      <Tombol gaya="biasa" onClick={salin}><Ikon nama="salin" className="size-5" />Salin nomor</Tombol>
    </section>
  );
};

const IsiTagihan = ({ santri, id }: { santri: Santri; id: string }) => {
  const { store, peran } = useHub();
  const { confirm } = useAdminUI();
  const { sibuk, jalankan } = useAksi();
  const router = useRouter();
  const { data, gagal, ulang } = useTagihanSantri(santri);
  const { rekening, gagal: rekeningGagal, ulang: ulangRekening } = useRekening();
  const tagihan = data?.find((item) => item.id === id);
  const induk = '/hub/bayar';
  if (gagal) return <Layar judul="Tagihan" kembali={induk}><LoadError onRetry={ulang} /></Layar>;
  if (!data) return <Layar judul="Tagihan" kembali={induk}><Memuat /></Layar>;
  if (!tagihan) return <TidakAda judul="Tagihan tidak ditemukan" />;

  const admin = peran === 'admin';
  const lunaskan = async () => {
    const yakin = await confirm({ title: 'Tandai lunas?', body: `${santri.nama}, ${tagihan.judul}, ${tulisRupiah(tagihan.jumlah)}. Setelah lunas tidak bisa diubah.`, action: 'Lunas' });
    if (yakin && (await jalankan('Tagihan lunas.', () => store.putuskanTagihan(tagihan, 'lunas')))) router.replace(induk);
  };
  const tolak = async () => {
    const yakin = await confirm({ title: 'Uangnya belum masuk?', body: 'Orang tua akan melihat tagihan ini belum masuk dan bisa melapor lagi.', action: 'Belum masuk' });
    if (yakin && (await jalankan('Orang tua diberi tahu di hub.', () => store.putuskanTagihan(tagihan, 'gagal')))) router.replace(induk);
  };
  const hapus = async () => {
    const yakin = await confirm({ title: `Hapus ${tagihan.judul}?`, body: `Tagihan ${santri.nama} ini tidak bisa dikembalikan.`, action: 'Hapus', danger: true });
    if (yakin && (await jalankan('Tagihan dihapus.', () => store.hapusTagihan(tagihan)))) router.replace(induk);
  };

  const tombol = admin
    ? tagihan.status !== 'lunas' && (
        <>
          {tagihan.status === 'periksa' && <Tombol gaya="biasa" disabled={sibuk} onClick={tolak}>Belum masuk</Tombol>}
          <Tombol disabled={sibuk} onClick={lunaskan}>Tandai lunas</Tombol>
        </>
      )
    : perluDibayar(tagihan) && <Link href={`${alamatTagihan(tagihan)}/lapor`} className={tombolClass()}>Saya sudah bayar</Link>;

  return (
    <Layar judul="Tagihan" kembali={induk} utama={tombol}>
      <Kolom
        utama={
          <Panel className="flex flex-col items-center gap-2 px-6 py-8 text-center lg:py-14">
            <p className="wrap-break-word text-subjudul">{tagihan.judul}</p>
            <p className={`mb-2 ${ukuranUang(tagihan.jumlah)}`}>{tulisRupiah(tagihan.jumlah)}</p>
            <TandaTagihan tagihan={tagihan} />
          </Panel>
        }
        samping={
          <>
            {!admin && perluDibayar(tagihan) && (
              rekeningGagal ? <LoadError onRetry={ulangRekening} />
              : rekening ? <KotakRekening rekening={rekening} />
              : rekening === null && <Daftar><Baris href="/kontak" ikon="surat" judul="Tanya cara bayar" ket="Hubungi sekolah" /></Daftar>
            )}
            <Daftar>
              <Baris depan={<Foto nama={santri.nama} foto={santri.foto} />} judul={santri.nama} ket={tulisKelas(santri.kelas)} />
              <Baris ikon="kalender" judul={tulisLengkap(tagihan.tempo)} ket="Batas bayar" />
              {tagihan.bayar && <Baris ikon="bayar" judul={tagihan.bayar.pengirim} ket={`Pengirim, dilaporkan ${tulisTanggal(tanggalDari(tagihan.bayar.waktu))}`} />}
              {tagihan.lunas && <Baris ikon="hadir" judul={tulisLengkap(tanggalDari(tagihan.lunas.waktu))} ket="Lunas" />}
            </Daftar>
            {admin && tagihan.status !== 'lunas' && <Daftar><Baris onClick={hapus} disabled={sibuk} ikon="hapus" judul="Hapus tagihan" bahaya /></Daftar>}
          </>
        }
      />
    </Layar>
  );
};

export const DetailTagihan = ({ santriId, id }: { santriId: string; id: string }) => {
  const { santri: semua, peran } = useHub();
  const santri = semua.find((item) => item.id === santriId);
  if (!santri || (peran !== 'wali' && peran !== 'admin')) return <TidakAda judul="Tagihan tidak ditemukan" />;
  return <IsiTagihan santri={santri} id={id} />;
};

export const LaporBayar = ({ santriId, id }: { santriId: string; id: string }) => {
  const { store, peran, tagihan: semua } = useHub();
  const { sibuk, jalankan } = useAksi();
  const router = useRouter();
  const [pengirim, setPengirim] = useState('');
  const [terkirim, setTerkirim] = useState(false);
  if (!semua) return <Layar judul="Sudah bayar" kembali="/hub/bayar"><Memuat /></Layar>;
  const tagihan = semua.find((item) => item.santriId === santriId && item.id === id);
  if (!tagihan || peran !== 'wali' || (!perluDibayar(tagihan) && !terkirim)) return <TidakAda judul="Tagihan tidak ditemukan" />;

  const kirim = async (e: FormEvent) => {
    e.preventDefault();
    if (!pengirim.trim() || sibuk || terkirim) return;
    setTerkirim(true);
    if (await jalankan('Terkirim. Sekolah akan mengecek.', () => store.laporBayar(tagihan, pengirim.trim()))) router.replace(alamatTagihan(tagihan));
    else setTerkirim(false);
  };

  return (
    <Layar judul="Sudah bayar" kembali={alamatTagihan(tagihan)} bawah={<Tombol type="submit" form="lapor" disabled={sibuk || terkirim || !pengirim.trim()}>Kirim</Tombol>}>
      <Tahap langkah={1} jumlah={1} tanya="Atas nama siapa?">
        <form id="lapor" onSubmit={kirim}>
          <Field label="Nama pengirim" htmlFor="pengirim" hint="Nama pemilik rekening, atau yang membayar di kantor.">
            <input id="pengirim" autoFocus autoComplete="name" maxLength={100} value={pengirim} onChange={(e) => setPengirim(e.target.value)} className={`${inputClass} min-h-13`} />
          </Field>
        </form>
      </Tahap>
    </Layar>
  );
};

/* Buat tagihan */

const namaBulan = (tanggal: string) => new Date(`${tanggal}T00:00`).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
const pertanyaan = ['Untuk siapa?', 'Tagihan apa?', 'Berapa?', 'Batas bayar?', 'Sudah benar?'];

export const TagihanBaru = () => {
  const awal = useSearchParams().get('santri');
  const { notify } = useAdminUI();
  const { store, santri, peran } = useHub();
  const { sibuk, jalankan } = useAksi();
  const router = useRouter();
  const [untuk, setUntuk] = useState(awal ? `santri:${awal}` : '');
  const [judul, setJudul] = useState('');
  const [jumlah, setJumlah] = useState(0);
  const [tempo, setTempo] = useState(() => geserHari(hariIni(), 10));
  const [selesai, setSelesai] = useState(false);
  const { langkah, lanjut, mundur } = useLangkah(!untuk ? 1 : !judul ? 2 : !jumlah ? 3 : 5);
  if (peran !== 'admin') return <TidakAda judul="Halaman ini untuk admin" />;

  const kelas = [...new Set(santri.map((item) => item.kelas))].sort((a, b) => Number(a) - Number(b));
  const penerima = santri.filter((item) => untuk === 'semua' || untuk === `kelas:${item.kelas}` || untuk === `santri:${item.id}`);
  const [bulanIni, bulanDepan] = [hariIni(), geserHari(`${hariIni().slice(0, 7)}-28`, 5)].map((tanggal) => `SPP ${namaBulan(tanggal)}`);

  const kirim = async () => {
    if (sibuk || selesai) return;
    let dibuat = 0;
    if (!(await jalankan('', async () => { dibuat = await store.buatTagihan(penerima.map((item) => item.id), { judul, jumlah, tempo }); }))) return;
    setSelesai(true);
    notify(dibuat === penerima.length ? `${dibuat} tagihan dibuat.` : `${dibuat} tagihan dibuat. ${penerima.length - dibuat} santri sudah punya.`);
    router.replace('/hub/bayar');
  };

  return (
    <Layar
      judul="Buat tagihan"
      kembali="/hub/bayar"
      onKembali={mundur}
      bawah={
        langkah === 5 ? <Tombol disabled={sibuk || selesai || penerima.length === 0} onClick={kirim}>{sibuk ? 'Membuat…' : `Buat ${penerima.length} tagihan`}</Tombol>
        : (langkah === 3 || langkah === 4) && <Tombol disabled={langkah === 3 ? jumlah <= 0 : !tempo} onClick={lanjut}>Lanjut</Tombol>
      }
    >
      <Tahap langkah={langkah} jumlah={5} tanya={pertanyaan[langkah - 1]}>
        {langkah === 1 && (
          <>
            <PilihBaris
              items={[
                { nilai: 'semua', judul: 'Semua santri', ket: `${santri.length} santri` },
                ...kelas.map((item) => ({ nilai: `kelas:${item}`, judul: `Kelas ${tulisKelas(item)}`, ket: `${santri.filter((orang) => orang.kelas === item).length} santri` }))
              ]}
              dipilih={untuk}
              onPilih={(nilai) => { setUntuk(nilai); lanjut(); }}
            />
            <Field label="Atau satu santri" htmlFor="satu">
              <select id="satu" value={untuk.startsWith('santri:') ? untuk : ''} onChange={(e) => { if (e.target.value) { setUntuk(e.target.value); lanjut(); } }} className={`${inputClass} min-h-13`}>
                <option value="">Pilih nama</option>
                {santri.map((item) => <option key={item.id} value={`santri:${item.id}`}>{item.nama}</option>)}
              </select>
            </Field>
          </>
        )}
        {langkah === 2 && (
          <PilihAtauTulis items={[bulanIni, bulanDepan, 'Daftar ulang', 'Seragam', 'Kegiatan']} nilai={judul} label="Nama tagihan" maks={80} onPilih={(nilai) => { setJudul(nilai); lanjut(); }} />
        )}
        {langkah === 3 && (
          <form onSubmit={(e) => { e.preventDefault(); if (jumlah > 0) lanjut(); }}>
            <Field label="Jumlah per santri" htmlFor="jumlah">
              <div className="flex items-center gap-3 rounded-md border border-gray-300 bg-white px-4 focus-within:border-brand focus-within:ring-1 focus-within:ring-brand">
                <span className="text-judul text-gray-500">Rp</span>
                <input
                  id="jumlah"
                  autoFocus
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="0"
                  value={jumlah ? jumlah.toLocaleString('id-ID') : ''}
                  onChange={(e) => setJumlah(Number(e.target.value.replace(/\D/g, '').slice(0, 9)))}
                  className="min-h-20 w-full min-w-0 bg-transparent text-judul tabular-nums focus:outline-hidden"
                />
              </div>
            </Field>
          </form>
        )}
        {langkah === 4 && (
          <>
            <Field label="Tanggal" htmlFor="tempo">
              <input id="tempo" type="date" min={hariIni()} value={tempo} onChange={(e) => setTempo(e.target.value)} className={`${inputClass} min-h-13`} />
            </Field>
            {tempo && <p aria-live="polite" className="rounded-md bg-brand-tint px-4 py-6 text-center text-judul text-brand">{tulisLengkap(tempo)}</p>}
          </>
        )}
        {langkah === 5 && (
          <Daftar>
            <Baris ikon="akun" judul={untuk === 'semua' ? 'Semua santri' : untuk.startsWith('kelas:') ? `Kelas ${tulisKelas(untuk.slice(6))}` : (penerima[0]?.nama ?? '')} ket={`${penerima.length} santri`} />
            <Baris ikon="surat" judul={judul} ket="Tagihan" />
            <Baris ikon="bayar" judul={tulisRupiah(jumlah)} ket="Per santri" />
            <Baris ikon="kalender" judul={tulisLengkap(tempo)} ket="Batas bayar" />
          </Daftar>
        )}
      </Tahap>
    </Layar>
  );
};

/* Rekening sekolah */

const FormRekening = ({ awal }: { awal: Rekening | null }) => {
  const { store } = useHub();
  const { sibuk, jalankan } = useAksi();
  const router = useRouter();
  const [isi, setIsi] = useState<Rekening>(awal ?? { bank: '', nomor: '', atasNama: '' });
  const lengkap = Object.values(isi).every((nilai) => nilai.trim());
  const kolom = (kunci: keyof Rekening, label: string, maks: number, angka = false) => (
    <Field label={label} htmlFor={kunci}>
      <input id={kunci} autoComplete="off" inputMode={angka ? 'numeric' : undefined} maxLength={maks} value={isi[kunci]} onChange={(e) => setIsi({ ...isi, [kunci]: e.target.value })} className={`${inputClass} min-h-13`} />
    </Field>
  );
  const simpan = async (e: FormEvent) => {
    e.preventDefault();
    const rapi: Rekening = { bank: isi.bank.trim(), nomor: isi.nomor.trim(), atasNama: isi.atasNama.trim() };
    if (await jalankan('Rekening tersimpan.', () => store.simpanRekening(rapi))) router.replace('/hub/bayar');
  };
  return (
    <Layar judul="Rekening sekolah" kembali="/hub/bayar" bawah={<Tombol type="submit" form="rekening" disabled={sibuk || !lengkap}>Simpan</Tombol>}>
      <form id="rekening" onSubmit={simpan} className="max-w-xl space-y-5">
        {kolom('bank', 'Bank', 60)}
        {kolom('nomor', 'Nomor rekening', 40, true)}
        {kolom('atasNama', 'Atas nama', 100)}
      </form>
    </Layar>
  );
};

export const RekeningSekolah = () => {
  const { peran } = useHub();
  const { rekening, gagal, ulang } = useRekening();
  if (peran !== 'admin') return <TidakAda judul="Halaman ini untuk admin" />;
  if (rekening === undefined) return <Layar judul="Rekening sekolah" kembali="/hub/bayar">{gagal ? <LoadError onRetry={ulang} /> : <Memuat />}</Layar>;
  return <FormRekening awal={rekening} />;
};

export default Pembayaran;
