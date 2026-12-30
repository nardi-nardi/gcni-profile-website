'use client';

import { useState } from 'react';
import { Button, inputClass } from '../components/admin/ui';
import { useAdminUI } from '../components/admin/useAdminUI';
import LangkahIzin from './LangkahIzin';
import { useHub } from './HubContext';
import { Cepat } from './bagian';
import { Ikon } from './gambar/Ikon';
import { Sosok } from './gambar/Sosok';
import { useAksi } from './hooks';
import { labelJenisIzin, tulisKelas, tulisTanggal, type Izin } from './types';

const ALASAN_TOLAK = ['Ada ujian', 'Data kurang', 'Hubungi pondok'];

/** Satu izin dengan tahapnya. Tombol hanya muncul untuk orang yang sedang ditunggu. */
const KartuIzin = ({ izin }: { izin: Izin }) => {
  const { store, peran } = useHub();
  const { confirm } = useAdminUI();
  const { sibuk, jalankan } = useAksi();
  const [menolak, setMenolak] = useState(false);
  const [alasan, setAlasan] = useState('');
  const { tahap } = izin;

  const diUstadz = tahap === 'ustadz' && (peran === 'ustadz' || peran === 'admin');
  const diGerbang = tahap === 'security' && (peran === 'security' || peran === 'admin');
  const diLuar = tahap === 'keluar' && (peran === 'security' || peran === 'admin');

  const batalkan = async () => {
    if (await confirm({ title: 'Batalkan izin ini?', action: 'Batalkan', danger: true })) await jalankan('Izin dibatalkan.', () => store.majukanIzin(izin, 'batal'));
  };

  const tolak = async () => {
    if (await jalankan('Izin ditolak.', () => store.majukanIzin(izin, 'ditolak', alasan.trim()))) setMenolak(false);
  };

  return (
    <li className="hub-kartu hub-masuk flex min-w-0 flex-col gap-4 p-4 sm:p-5">
      <div className="flex items-center gap-3">
        <Sosok id={izin.santriId} putri={izin.putri} className="h-14 w-14" />
        <div className="min-w-0 flex-1">
          <p className="wrap-break-word font-bold leading-snug">{izin.nama}</p>
          <p className="text-sm text-gray-600">{tulisKelas(izin.kelas)}</p>
        </div>
        <span className="flex flex-col items-center text-xs font-semibold text-gray-700"><Ikon nama={izin.jenis} className="h-7 w-7 text-brand" />{labelJenisIzin[izin.jenis]}</span>
      </div>

      <ul className="grid gap-x-4 gap-y-1.5 text-[15px] text-gray-800">
        <li className="flex items-center gap-2">
          <Ikon nama="kalender" className="h-5 w-5 text-gray-500" /><span className="sr-only">Tanggal</span>
          {tulisTanggal(izin.tanggal)}
          {izin.kembali !== izin.tanggal && <><Ikon nama="panah" className="h-4 w-4 text-gray-500" /><span className="sr-only">sampai</span>{tulisTanggal(izin.kembali)}</>}
        </li>
        <li className="flex items-start gap-2"><Ikon nama="surat" className="h-5 w-5 text-gray-500" /><span className="sr-only">Alasan</span><span className="min-w-0 wrap-break-word">{izin.alasan}</span></li>
        {izin.penjemput && <li className="flex items-start gap-2"><Ikon nama="jemput" className="h-5 w-5 text-gray-500" /><span className="sr-only">Penjemput</span><span className="min-w-0 wrap-break-word">{izin.penjemput}</span></li>}
      </ul>

      <div className="mt-auto pt-1">{tahap === 'batal' ? <p className="text-center text-gray-600">Dibatalkan</p> : <LangkahIzin izin={izin} />}</div>
      {izin.alasanTolak && <p className="rounded-sm bg-red-100 px-3 py-2 text-center text-red-900">{izin.alasanTolak}</p>}

      {menolak ? (
        <div className="hub-masuk space-y-3 rounded-sm bg-gray-50 p-3">
          <Cepat items={ALASAN_TOLAK} nilai={alasan} onPilih={setAlasan} />
          <input aria-label="Alasan ditolak" placeholder="Alasan" maxLength={200} value={alasan} onChange={(e) => setAlasan(e.target.value)} className={inputClass} />
          <div className="grid grid-cols-2 gap-2">
            <Button disabled={sibuk} onClick={() => setMenolak(false)}>Batal</Button>
            <Button variant="dangerSolid" disabled={sibuk || !alasan.trim()} onClick={tolak}>Tolak</Button>
          </div>
        </div>
      ) : (
        <>
          {(diUstadz || diGerbang) && (
            <div className="grid grid-cols-2 gap-2">
              <Button disabled={sibuk} onClick={() => setMenolak(true)} className="min-h-12 gap-2"><Ikon nama="silang" className="h-5 w-5" />Tolak</Button>
              {diUstadz ? (
                <Button variant="primary" disabled={sibuk} onClick={() => jalankan('Izin disetujui.', () => store.majukanIzin(izin, 'security'))} className="min-h-12 gap-2"><Ikon nama="centang" className="h-5 w-5" />Setuju</Button>
              ) : (
                <Button variant="primary" disabled={sibuk} onClick={() => jalankan('Santri keluar.', () => store.majukanIzin(izin, 'keluar'))} className="min-h-12 gap-2"><Ikon nama="gerbang" className="h-5 w-5" />Keluar</Button>
              )}
            </div>
          )}
          {diLuar && (
            <Button variant="primary" disabled={sibuk} onClick={() => jalankan('Santri sudah kembali.', () => store.majukanIzin(izin, 'kembali'))} className="min-h-12 gap-2"><Ikon nama="pondok" className="h-5 w-5" />Kembali</Button>
          )}
          {tahap === 'ustadz' && peran === 'wali' && <Button variant="danger" disabled={sibuk} onClick={batalkan}>Batalkan</Button>}
        </>
      )}
    </li>
  );
};

export default KartuIzin;
