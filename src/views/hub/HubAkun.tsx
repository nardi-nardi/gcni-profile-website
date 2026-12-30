'use client';

import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Button, Empty, Field, LoadError, Loading, Page, PageHeader, inputClass } from '../../components/admin/ui';
import { useAdminUI } from '../../components/admin/useAdminUI';
import { useHub } from '../../hub/HubContext';
import { Ikon, type NamaIkon } from '../../hub/gambar/Ikon';
import { useAksi } from '../../hub/hooks';
import { emailSah, labelPeran, type Pegawai, type PeranPegawai } from '../../hub/types';

const peranPegawai: { peran: PeranPegawai; ikon: NamaIkon }[] = [
  { peran: 'ustadz', ikon: 'ustadz' },
  { peran: 'security', ikon: 'gerbang' },
  { peran: 'admin', ikon: 'akun' }
];

const PilihPeran = ({ nilai, disabled, onUbah }: { nilai: PeranPegawai[]; disabled?: boolean; onUbah: (peran: PeranPegawai[]) => void }) => (
  <div role="group" aria-label="Peran" className="grid grid-cols-3 gap-2">
    {peranPegawai.map(({ peran, ikon }) => {
      const dipilih = nilai.includes(peran);
      return (
        <button
          key={peran}
          type="button"
          disabled={disabled}
          aria-pressed={dipilih}
          onClick={() => onUbah(dipilih ? nilai.filter((item) => item !== peran) : [...nilai, peran])}
          className={`flex min-h-16 flex-col items-center justify-center gap-1 rounded-sm text-[13px] font-semibold disabled:opacity-60 ${dipilih ? 'bg-brand text-white' : 'bg-gray-100 text-gray-600 hover:text-gray-900'}`}
        >
          <Ikon nama={ikon} />{labelPeran[peran]}
        </button>
      );
    })}
  </div>
);

const Akun = () => {
  const { store } = useHub();
  const { confirm, notify } = useAdminUI();
  const { sibuk, jalankan } = useAksi();
  const [pegawai, setPegawai] = useState<Pegawai[] | null>(null);
  const [gagal, setGagal] = useState(false);
  const [baru, setBaru] = useState<Pegawai | null>(null);

  const muat = useCallback(async () => {
    setGagal(false);
    try {
      setPegawai(await store.ambilPegawai());
    } catch (error) {
      console.error('Pegawai gagal dimuat:', error);
      setGagal(true);
    }
  }, [store]);
  useEffect(() => { muat(); }, [muat]);

  const simpan = async (data: Pegawai) => {
    const berhasil = await jalankan(`${data.nama} tersimpan.`, () => store.simpanPegawai(data));
    if (berhasil) await muat();
    return berhasil;
  };

  const tambah = async (e: FormEvent) => {
    e.preventDefault();
    if (!baru) return;
    const data = { ...baru, nama: baru.nama.trim(), email: baru.email.trim().toLowerCase() };
    if (!emailSah(data.email)) return notify('Periksa penulisan email.', true);
    if (pegawai?.some((item) => item.email === data.email)) return notify('Email ini sudah terdaftar.', true);
    if (await simpan(data)) setBaru(null);
  };

  const ubahPeran = (item: Pegawai, peran: PeranPegawai[]) => {
    if (peran.length === 0) return notify('Pilih minimal satu peran, atau hapus akunnya.', true);
    simpan({ ...item, peran });
  };

  const hapus = async (item: Pegawai) => {
    if (!(await confirm({ title: `Hapus ${item.nama}?`, body: 'Akun ini langsung kehilangan akses pegawai.', action: 'Hapus', danger: true }))) return;
    if (await jalankan(`${item.nama} dihapus.`, () => store.hapusPegawai(item.email))) await muat();
  };

  return (
    <Page>
      <PageHeader title="Akun pegawai">
        {!baru && <Button variant="primary" onClick={() => setBaru({ nama: '', email: '', peran: ['ustadz'] })} className="gap-2"><Ikon nama="tambah" className="h-5 w-5" />Pegawai</Button>}
      </PageHeader>
      {baru && (
        <form onSubmit={tambah} className="hub-kartu hub-masuk mb-6 space-y-5 p-4 sm:p-6">
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Nama" htmlFor="pegawai-nama"><input id="pegawai-nama" maxLength={100} value={baru.nama} onChange={(e) => setBaru({ ...baru, nama: e.target.value })} className={inputClass} /></Field>
            <Field label="Email Google" htmlFor="pegawai-email"><input id="pegawai-email" type="email" maxLength={200} value={baru.email} onChange={(e) => setBaru({ ...baru, email: e.target.value })} className={inputClass} /></Field>
          </div>
          <PilihPeran nilai={baru.peran} onUbah={(peran) => setBaru({ ...baru, peran })} />
          <div className="flex justify-center gap-3 *:w-32">
            <Button onClick={() => setBaru(null)} disabled={sibuk}>Batal</Button>
            <Button type="submit" variant="primary" disabled={sibuk || !baru.nama.trim() || !baru.email.trim() || baru.peran.length === 0}>Simpan</Button>
          </div>
        </form>
      )}
      {gagal ? <LoadError onRetry={muat} /> : !pegawai ? <Loading /> : pegawai.length === 0 ? <p className="py-10 text-center text-gray-600">Belum ada pegawai</p> : (
        <ul className="grid gap-5 md:grid-cols-2">
          {pegawai.map((item) => (
            <li key={item.email} className="hub-kartu min-w-0 space-y-4 p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="wrap-break-word font-bold">{item.nama}</p>
                  <p className="truncate text-sm text-gray-600" title={item.email}>{item.email}</p>
                </div>
                <Button variant="danger" aria-label={`Hapus ${item.nama}`} disabled={sibuk} onClick={() => hapus(item)} className="min-h-11 px-2.5!"><Ikon nama="hapus" className="h-5 w-5" /></Button>
              </div>
              <PilihPeran nilai={item.peran} disabled={sibuk} onUbah={(peran) => ubahPeran(item, peran)} />
            </li>
          ))}
        </ul>
      )}
    </Page>
  );
};

const HubAkun = () => (useHub().peran === 'admin' ? <Akun /> : <Page><Empty title="Hanya untuk admin" /></Page>);

export default HubAkun;
