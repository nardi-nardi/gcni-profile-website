import { Ikon } from './gambar/Ikon';
import { izinTerlambat, tulisWaktu, type Izin } from './types';

type Keadaan = 'lewat' | 'kini' | 'nanti' | 'merah';

const gaya: Record<Keadaan, string> = {
  lewat: 'bg-brand text-white',
  kini: 'border-4 border-brand bg-white',
  nanti: 'border-2 border-gray-300 bg-white',
  merah: 'bg-red-700 text-white'
};

const langkah = (izin: Izin): { label: string; keadaan: Keadaan; waktu?: number }[] => {
  const { tahap, jejak, dibuat } = izin;
  const awal = { label: 'Diajukan', keadaan: 'lewat' as const, waktu: dibuat };
  const ustadz = { label: 'Disetujui ustadz', keadaan: 'lewat' as const, waktu: jejak.ustadz?.waktu };
  if (tahap === 'ditolak') {
    return [awal, ...(jejak.ustadz ? [ustadz] : []), { label: jejak.ustadz ? 'Ditolak di gerbang' : 'Ditolak ustadz', keadaan: 'merah', waktu: jejak.ditolak?.waktu }];
  }
  return [
    awal,
    jejak.ustadz ? ustadz : { label: 'Menunggu ustadz', keadaan: 'kini' },
    jejak.keluar ? { label: 'Keluar pondok', keadaan: 'lewat', waktu: jejak.keluar.waktu } : { label: 'Keluar pondok', keadaan: tahap === 'security' ? 'kini' : 'nanti' },
    jejak.kembali ? { label: 'Kembali ke pondok', keadaan: 'lewat', waktu: jejak.kembali.waktu }
      : izinTerlambat(izin) ? { label: 'Belum kembali', keadaan: 'merah' }
      : { label: 'Kembali ke pondok', keadaan: tahap === 'keluar' ? 'kini' : 'nanti' }
  ];
};

/** Sampai di mana sebuah izin, disusun ke bawah seperti melacak paket. */
const LangkahIzin = ({ izin }: { izin: Izin }) => {
  const semua = langkah(izin);
  return (
    <ol className="rounded-md border border-gray-200 bg-white p-5">
      {semua.map(({ label, keadaan, waktu }, i) => (
        <li key={label} aria-current={keadaan === 'kini' ? 'step' : undefined} className="relative flex gap-4 pb-6 last:pb-0">
          {i < semua.length - 1 && <span aria-hidden="true" className={`absolute bottom-0 left-3.5 top-7 w-0.5 -translate-x-1/2 ${semua[i + 1].keadaan === 'nanti' ? 'bg-gray-200' : 'bg-brand'}`} />}
          <span className={`flex size-7 shrink-0 items-center justify-center rounded-full ${gaya[keadaan]}`}>
            {(keadaan === 'lewat' || keadaan === 'merah') && <Ikon nama={keadaan === 'lewat' ? 'centang' : 'silang'} className="size-4" />}
          </span>
          <span className={`flex-1 pt-0.5 ${keadaan === 'nanti' ? 'text-gray-500' : 'font-semibold'}`}>{label}</span>
          {waktu && <span className="pt-0.5 text-[15px] text-gray-600">{tulisWaktu(waktu)}</span>}
        </li>
      ))}
    </ol>
  );
};

export default LangkahIzin;
