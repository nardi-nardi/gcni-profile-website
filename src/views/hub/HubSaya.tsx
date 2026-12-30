'use client';

import { useRouter } from 'next/navigation';
import { useAdminUI } from '../../components/admin/useAdminUI';
import { usePintu } from '../../hub/HubContext';
import { Baris, Daftar, Foto, Kolom, Layar, PilihBaris } from '../../hub/bagian';
import { Panel } from '../../hub/gambar/Grafik';
import { labelPeran, type Peran } from '../../hub/types';

const HubSaya = () => {
  const { keadaan, gantiPeran, keluar } = usePintu();
  const { confirm, notify } = useAdminUI();
  const router = useRouter();
  if (keadaan.tahap !== 'siap' || !keadaan.peran) return null;
  const { store, peran, daftarPeran } = keadaan;

  const tanyaKeluar = async () => {
    if (!(await confirm({ title: 'Keluar dari GCNI Hub?', action: 'Keluar' }))) return;
    if (await keluar()) router.replace('/hub');
    else notify('Belum bisa keluar. Coba lagi.', true);
  };

  return (
    <Layar judul="Akun">
      <Kolom
        utama={<Panel className="flex flex-col items-center gap-1 p-6 text-center lg:py-16">
        <Foto nama={store.email} foto={store.foto} besar="besar" className="mb-2 ring-4 ring-white/40" />
        <p className="max-w-full wrap-break-word text-subjudul">{store.email}</p>
        <p className="text-emerald-100">{labelPeran[peran]}</p>
      </Panel>}
        samping={<>
      {daftarPeran.length > 1 && (
        <section>
          <h2 className="mb-2 px-1 text-ket font-semibold text-gray-600">Masuk sebagai</h2>
          <PilihBaris<Peran>
            items={daftarPeran.map((item) => ({ nilai: item, judul: labelPeran[item] }))}
            dipilih={peran}
            onPilih={(baru) => { gantiPeran(baru); router.push('/hub'); }}
          />
        </section>
      )}
      <Daftar>
        {(peran === 'wali' || peran === 'admin') && <Baris href="/hub/daftar" ikon="tambah" judul="Daftarkan santri baru" />}
        <Baris href="/kontak" ikon="surat" judul="Hubungi sekolah" />
        <Baris href="/" ikon="situs" judul="Situs GCNI" />
        <Baris onClick={tanyaKeluar} ikon="keluarAkun" judul="Keluar" bahaya />
      </Daftar>
        </>}
      />
    </Layar>
  );
};

export default HubSaya;
