'use client';

import { useState, type ReactNode } from 'react';
import { LoadError } from '../../components/admin/ui';
import { useHub } from '../../hub/HubContext';
import { Baris, Daftar, Foto, Kosong, Memuat } from '../../hub/bagian';
import { Grade, KetPredikat, warnaPredikat } from '../../hub/gambar/Grade';
import { Panel } from '../../hub/gambar/Grafik';
import { hariIni, periodeDari, periodeSebelum, predikat, rataMapel, rataSemua, rentangPredikat, tulisKelas, tulisPeriode, type Predikat } from '../../hub/types';
import { PilihKelas, PilihPeriode, useRingkas, type Ringkas } from './RingkasNilai';

const Kartu = ({ judul, className = '', children }: { judul: string; className?: string; children: ReactNode }) => (
  <section className={`rounded-md border border-gray-200 bg-white p-4 lg:p-6 ${className}`}>
    <h2 className="mb-4 font-semibold">{judul}</h2>
    {children}
  </section>
);

const Batang = ({ label, isi, persen, warna = 'bg-brand' }: { label: ReactNode; isi: ReactNode; persen: number; warna?: string }) => (
  <li className="flex items-center gap-3">
    <span className="w-24 shrink-0 wrap-break-word text-ket lg:w-32">{label}</span>
    <div aria-hidden="true" className="h-3 flex-1 overflow-hidden rounded-full bg-gray-100"><div className={`h-full rounded-r ${warna}`} style={{ width: `${persen}%` }} /></div>
    <strong className="w-8 shrink-0 text-right tabular-nums">{isi}</strong>
  </li>
);

const Angka = ({ label, isi }: { label: string; isi: string | number }) => (
  <div className="flex min-w-0 flex-col-reverse justify-end rounded-md border border-gray-200 bg-white p-2 text-center wrap-break-word lg:p-4">
    <dt className="text-ket text-gray-600">{label}</dt>
    <dd className="text-judul tabular-nums">{isi}</dd>
  </div>
);

const rataPeriode = (data: Ringkas, id: string, periode: string) => (data[id]?.nilai ?? []).filter((item) => periodeDari(item.tanggal) === periode);

export const AnalitikNilai = () => {
  const { santri: semuaSantri } = useHub();
  const { data, gagal, ulang } = useRingkas(semuaSantri);
  const [pilihan, setPilihan] = useState('');
  const [periode, setPeriode] = useState(() => periodeDari(hariIni()));
  if (gagal) return <LoadError onRetry={ulang} />;
  if (!data) return <Memuat />;

  const daftarKelas = [...new Set(semuaSantri.map((orang) => orang.kelas))].sort((a, b) => Number(a) - Number(b));
  const santri = daftarKelas.includes(pilihan) ? semuaSantri.filter((orang) => orang.kelas === pilihan) : semuaSantri;

  const rataSantri = (kapan: string) => santri.flatMap((orang) => {
    const angka = rataSemua(rataMapel(rataPeriode(data, orang.id, kapan)));
    return angka === null ? [] : [{ orang, angka }];
  });
  const dinilai = rataSantri(periode);
  const semua = santri.flatMap((orang) => rataPeriode(data, orang.id, periode));
  const rata = rataSemua(dinilai);
  const lalu = rataSemua(rataSantri(periodeSebelum(periode)));
  const selisih = rata !== null && lalu !== null ? rata - lalu : null;
  const sebaran = (Object.keys(rentangPredikat) as Predikat[]).map((huruf) => ({ huruf, jumlah: dinilai.filter(({ angka }) => predikat(angka) === huruf).length }));
  const terbanyak = Math.max(1, ...sebaran.map(({ jumlah }) => jumlah));
  const mapel = rataMapel(semua).sort((a, b) => b.angka - a.angka);
  const kelas = [...new Set(dinilai.map(({ orang }) => orang.kelas))].sort((a, b) => Number(a) - Number(b))
    .map((nama) => ({ nama, angka: rataSemua(dinilai.filter(({ orang }) => orang.kelas === nama)) ?? 0 }));
  const urut = [...dinilai].sort((a, b) => b.angka - a.angka || a.orang.nama.localeCompare(b.orang.nama, 'id'));
  const perlu = urut.filter(({ angka }) => predikat(angka) === 'D').reverse();
  const tuntas = dinilai.length > 0 ? Math.round(((dinilai.length - perlu.length) / dinilai.length) * 100) : 0;

  const daftar = (judul: string, isi: typeof urut) => (
    <Daftar judul={judul}>
      {isi.map(({ orang, angka }) => (
        <Baris key={orang.id} href={`/hub/santri/${orang.id}/nilai`} depan={<Foto nama={orang.nama} foto={orang.foto} />} judul={orang.nama} ket={`Kelas ${tulisKelas(orang.kelas)}, rata-rata ${angka}`} kanan={<Grade angka={angka} />} />
      ))}
    </Daftar>
  );

  return (
    <>
      <div className="flex gap-2 lg:max-w-md">
        {daftarKelas.length > 1 && <PilihKelas kelas={daftarKelas} nilai={pilihan} semua onPilih={setPilihan} />}
        <PilihPeriode nilai={periode} onPilih={setPeriode} />
      </div>
      {rata === null ? <Kosong>Belum ada nilai</Kosong> : (
        <div className="space-y-6 lg:space-y-8">
          <Panel className="flex items-center justify-between gap-4 p-6 lg:p-8">
            <div className="min-w-0">
              <p className="text-emerald-100">Rata-rata, {tulisPeriode(periode)}</p>
              <strong className="block text-angka tabular-nums">{rata}</strong>
              {selisih !== null && <p className="text-emerald-100">{selisih === 0 ? 'Sama dengan' : `${selisih > 0 ? '▲ Naik' : '▼ Turun'} ${Math.abs(selisih)} dari`} semester sebelumnya</p>}
            </div>
            <Grade angka={rata} besar="besar" />
          </Panel>
          <dl className="grid grid-cols-3 gap-2 lg:gap-4">
            <Angka label="Dinilai" isi={`${dinilai.length}/${santri.length}`} />
            <Angka label="Tuntas" isi={`${tuntas}%`} />
            <Angka label="Di bawah 70" isi={perlu.length} />
          </dl>
          <div className="grid gap-6 lg:grid-cols-2 lg:items-start lg:gap-8">
            <Kartu judul="Jumlah santri per predikat">
              <ul className="space-y-3">
                {sebaran.map(({ huruf, jumlah }) => <Batang key={huruf} label={<><strong>{huruf}</strong> {rentangPredikat[huruf]}</>} isi={jumlah} persen={(jumlah / terbanyak) * 100} warna={warnaPredikat[huruf].split(' ')[0]} />)}
              </ul>
            </Kartu>
            <Kartu judul="Rata-rata per pelajaran">
              <ul className="space-y-3">{mapel.map(({ nama, angka }) => <Batang key={nama} label={nama} isi={angka} persen={angka} />)}</ul>
            </Kartu>
            {kelas.length > 1 && (
              <Kartu judul="Rata-rata per kelas" className="lg:col-span-2">
                <ul className="space-y-3">{kelas.map(({ nama, angka }) => <Batang key={nama} label={`Kelas ${tulisKelas(nama)}`} isi={angka} persen={angka} />)}</ul>
              </Kartu>
            )}
          </div>
          <div className={`grid gap-6 lg:items-start lg:gap-8 ${perlu.length > 0 ? 'lg:grid-cols-2' : ''}`}>
            {daftar('Nilai tertinggi', urut.slice(0, 5))}
            {perlu.length > 0 && daftar('Perlu bimbingan', perlu)}
          </div>
          <KetPredikat />
        </div>
      )}
    </>
  );
};
