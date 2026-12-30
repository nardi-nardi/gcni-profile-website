import { Ikon, type NamaIkon } from './gambar/Ikon';
import { Sosok } from './gambar/Sosok';
import { izinTerlambat, tulisWaktu, type Izin } from './types';

type Keadaan = 'lewat' | 'kini' | 'nanti' | 'tolak' | 'telat';

const gaya: Record<Keadaan, string> = {
  lewat: 'bg-brand text-white',
  kini: 'hub-denyut bg-[#f2b632] text-gray-900',
  nanti: 'border-2 border-gray-300 bg-white text-gray-500',
  tolak: 'bg-red-700 text-white',
  telat: 'hub-denyut bg-red-700 text-white'
};
const arti: Record<Keadaan, string> = { lewat: 'selesai', kini: 'ditunggu', nanti: 'belum', tolak: 'ditolak', telat: 'terlambat' };

const langkah = (izin: Izin): { ikon: NamaIkon; label: string; keadaan: Keadaan; waktu?: number }[] => {
  const { tahap, jejak, dibuat } = izin;
  const ditolak = jejak.ditolak?.waktu;
  return [
    { ikon: 'surat', label: 'Ajukan', keadaan: 'lewat', waktu: dibuat },
    {
      ikon: 'ustadz', label: 'Ustadz', waktu: jejak.ustadz?.waktu ?? ditolak,
      keadaan: jejak.ustadz ? 'lewat' : tahap === 'ustadz' ? 'kini' : tahap === 'ditolak' ? 'tolak' : 'nanti'
    },
    {
      ikon: 'gerbang', label: 'Security', waktu: jejak.keluar?.waktu ?? (jejak.ustadz && ditolak),
      keadaan: jejak.keluar ? 'lewat' : tahap === 'security' ? 'kini' : tahap === 'ditolak' && jejak.ustadz ? 'tolak' : 'nanti'
    },
    {
      ikon: 'pondok', label: 'Kembali', waktu: jejak.kembali?.waktu,
      keadaan: jejak.kembali ? 'lewat' : izinTerlambat(izin) ? 'telat' : tahap === 'keluar' ? 'kini' : 'nanti'
    }
  ];
};

/** Sampai di mana sebuah izin. Tampil sama untuk semua peran. */
const LangkahIzin = ({ izin }: { izin: Izin }) => {
  const semua = langkah(izin);
  return (
    <ol className="relative grid grid-cols-4">
      {semua.map(({ ikon, label, keadaan, waktu }, i) => (
        <li key={label} className="relative flex flex-col items-center text-center">
          {i > 0 && (
            <span aria-hidden="true" className={`absolute right-1/2 top-[1.375rem] h-1 w-full -translate-y-1/2 ${keadaan === 'nanti' ? 'bg-gray-200' : keadaan === 'tolak' || keadaan === 'telat' ? 'bg-red-200' : 'bg-teal-200'}`} />
          )}
          <span key={keadaan} className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-full ${gaya[keadaan]}`}>
            <Ikon nama={keadaan === 'tolak' ? 'silang' : keadaan === 'telat' ? 'jam' : ikon} />
          </span>
          <span className="mt-1.5 text-[13px] font-semibold">{label}<span className="sr-only">, {arti[keadaan]}</span></span>
          <span className="min-h-4 text-xs text-gray-600">{waktu ? tulisWaktu(waktu) : keadaan === 'telat' ? 'Terlambat' : ''}</span>
        </li>
      ))}
      {izin.tahap === 'keluar' && (
        <li aria-hidden="true" className="absolute left-3/4 top-0 z-10 -translate-x-1/2">
          <Sosok id={izin.santriId} putri={izin.putri} className="h-9 w-9" />
        </li>
      )}
    </ol>
  );
};

export default LangkahIzin;
