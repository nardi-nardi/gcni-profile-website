'use client';

import { useEffect, useState, type ComponentProps, type FormEvent, type ReactNode } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Empty, inputClass } from '../components/admin/ui';
import { useHub } from './HubContext';
import { Panel } from './gambar/Grafik';
import { Ikon, type NamaIkon } from './gambar/Ikon';
import { izinTerlambat, labelNilai, lewatTempo, type Izin, type Setoran, type Tagihan } from './types';

const fokus = 'focus:outline-hidden focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2';

/* Tombol */

const gayaTombol = {
  utama: 'bg-brand text-white hover:bg-brand-dark active:bg-brand-dark',
  biasa: 'border border-gray-300 bg-white text-gray-800 hover:bg-gray-50 active:bg-gray-100',
  bahaya: 'bg-red-700 text-white hover:bg-red-800 active:bg-red-800'
};

export const tombolClass = (gaya: keyof typeof gayaTombol = 'utama') =>
  `flex min-h-13 w-full items-center justify-center gap-2 rounded-sm px-4 text-center font-semibold disabled:opacity-40 ${fokus} ${gayaTombol[gaya]}`;

export const Tombol = ({ gaya, className = '', type = 'button', ...props }: ComponentProps<'button'> & { gaya?: keyof typeof gayaTombol }) => (
  <button type={type} className={`${tombolClass(gaya)} ${className}`} {...props} />
);

/* Kerangka satu layar */

// Berapa kali berpindah halaman di dalam hub. Kalau baru dibuka, panah kembali menuju halaman induknya.
let pindah = 0;
export const catatPindah = () => { pindah += 1; };

interface LayarProps {
  judul: string;
  /** Halaman induk. Kosong untuk halaman yang ada di menu. */
  kembali?: string;
  /** Dipakai layar bertahap untuk mundur satu langkah. */
  onKembali?: () => void;
  /** Tindakan utama: di HP menempel di bawah dekat jempol, di layar lebar di kanan judul. */
  utama?: ReactNode;
  /** Tombol formulir, selalu menempel di bawah. */
  bawah?: ReactNode;
  children: ReactNode;
}

const bilah = 'print:hidden sticky z-20 border-t border-gray-200 bg-white/95 backdrop-blur-sm';
const dasar = 'bottom-0 pb-[env(safe-area-inset-bottom)]';

export const Layar = ({ judul, kembali, onKembali, utama, bawah, children }: LayarProps) => {
  const router = useRouter();
  const mundur = onKembali ?? (() => (pindah > 1 ? router.back() : router.replace(kembali ?? '/hub')));

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <header className="print:hidden sticky top-0 z-30 border-b border-gray-200 bg-white">
        <div className={`mx-auto flex min-h-16 max-w-6xl items-center gap-2 pr-4 lg:min-h-20 lg:px-10 ${kembali ? 'pl-1' : 'pl-4'}`}>
          {kembali ? (
            <button type="button" onClick={mundur} aria-label="Kembali" className={`flex size-12 shrink-0 items-center justify-center rounded-full text-gray-800 hover:bg-gray-100 active:bg-gray-100 lg:-ml-3 ${fokus}`}>
              <Ikon nama="panah" className="size-6 rotate-180" />
            </button>
          ) : (
            <img src="/gcni-logo.png" alt="" className="mr-1 size-9 rounded-full lg:hidden" />
          )}
          <h1 className="min-w-0 flex-1 truncate text-xl font-bold text-gray-900 lg:text-judul">{judul}</h1>
          {utama && <div className="hidden shrink-0 gap-3 *:w-auto! *:px-6! lg:flex">{utama}</div>}
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-6 lg:space-y-8 lg:px-10 lg:py-8 print:p-0">{children}</main>
      {utama && <div className={`${bilah} lg:hidden ${kembali ? dasar : 'bottom-[calc(4rem+env(safe-area-inset-bottom))]'}`}><div className="flex gap-2 px-4 py-3">{utama}</div></div>}
      {bawah && <div className={`${bilah} ${dasar}`}><div className="mx-auto flex max-w-6xl gap-2 px-4 py-3 lg:justify-end lg:px-10 lg:py-4 lg:*:w-56!">{bawah}</div></div>}
    </div>
  );
};

/** Dua kolom di layar lebar. Di HP urutannya: utama, samping, lalu lanjutan. */
export const Kolom = ({ utama, samping, lanjutan }: { utama: ReactNode; samping: ReactNode; lanjutan?: ReactNode }) => (
  <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-8">
    <div className="min-w-0 space-y-6 lg:space-y-8">{utama}</div>
    <div className="min-w-0 space-y-6 lg:row-span-2 lg:space-y-8">{samping}</div>
    {lanjutan && <div className="min-w-0 space-y-6 lg:space-y-8">{lanjutan}</div>}
  </div>
);

/** Kerangka abu-abu dengan bentuk mirip halamannya. */
export const Memuat = () => (
  <div role="status">
    <span className="sr-only">Memuat data…</span>
    <Kolom utama={<div className="hub-rangka h-56 lg:h-80" />} samping={<><div className="hub-rangka h-16" /><div className="hub-rangka h-16" /><div className="hub-rangka h-16" /></>} />
  </div>
);

/** Halaman yang datanya tidak ada atau bukan untuk peran ini. */
export const TidakAda = ({ judul }: { judul: string }) => <Layar judul="GCNI Hub" kembali="/hub"><Empty title={judul} /></Layar>;

/* Daftar: seluruh barisnya bisa diketuk */

const kotakan = 'gap-4 md:grid md:grid-cols-2 xl:grid-cols-3 max-md:divide-y max-md:divide-gray-200 max-md:rounded-md max-md:border max-md:border-gray-200 max-md:bg-white md:*:overflow-hidden md:*:rounded-md md:*:border md:*:border-gray-200 md:*:bg-white';

/** `kotak` membuat tiap baris jadi kartu sendiri di layar lebar, untuk daftar yang panjang. */
export const Daftar = ({ judul, kotak, children }: { judul?: string; kotak?: boolean; children: ReactNode }) => (
  <section>
    {judul && <h2 className="mb-2 px-1 text-ket font-semibold text-gray-600">{judul}</h2>}
    <ul className={`hub-urut ${kotak ? `${kotakan} max-md:overflow-hidden` : 'divide-y divide-gray-200 overflow-hidden rounded-md border border-gray-200 bg-white'}`}>{children}</ul>
  </section>
);

interface BarisProps {
  judul: string;
  ket?: ReactNode;
  depan?: ReactNode;
  ikon?: NamaIkon;
  kanan?: ReactNode;
  href?: string;
  onClick?: () => void;
  bahaya?: boolean;
  disabled?: boolean;
}

export const Baris = ({ judul, ket, depan, ikon, kanan, href, onClick, bahaya, disabled }: BarisProps) => {
  const isi = (
    <>
      {depan ?? (ikon && <Ikon nama={ikon} className={`size-6 ${bahaya ? 'text-red-700' : 'text-brand'}`} />)}
      <span className="min-w-0 flex-1">
        <span className={`block wrap-break-word font-semibold ${bahaya ? 'text-red-700' : 'text-gray-900'}`}>{judul}</span>
        {ket && <span className="block wrap-break-word text-ket text-gray-600">{ket}</span>}
      </span>
      {kanan}
      {(href || onClick) && !bahaya && <Ikon nama="lanjut" className="size-5 text-gray-400" />}
    </>
  );
  const gaya = 'flex min-h-16 h-full w-full items-center gap-3 px-4 py-3 text-left';
  const ketuk = 'hover:bg-gray-50 active:bg-gray-100 focus:outline-hidden focus-visible:bg-brand-tint';

  return (
    <li>
      {href ? <Link href={href} className={`${gaya} ${ketuk}`}>{isi}</Link>
        : onClick ? <button type="button" disabled={disabled} onClick={onClick} className={`${gaya} ${ketuk} disabled:opacity-50`}>{isi}</button>
        : <div className={gaya}>{isi}</div>}
    </li>
  );
};

export const Kosong = ({ children }: { children: ReactNode }) => <p className="py-10 text-center text-gray-600">{children}</p>;

/* Tanda kecil */

/* Arti warna: hijau beres, kuning ditunggu, biru sekadar info, merah perlu perhatian, abu selesai. */
const warna = {
  hijau: 'bg-sukses-lembut text-sukses-teks', kuning: 'bg-tunggu-lembut text-tunggu-teks', biru: 'bg-info-lembut text-info-teks',
  merah: 'bg-bahaya-lembut text-bahaya-teks', abu: 'bg-gray-100 text-gray-700'
};
export type Nada = keyof typeof warna;

export const Tanda = ({ nada, children }: { nada: Nada; children: ReactNode }) => (
  <span className={`inline-flex shrink-0 items-center rounded-full px-3 py-1 text-sm font-semibold whitespace-nowrap ${warna[nada]}`}>{children}</span>
);

export const Bulat = ({ ikon, nada }: { ikon: NamaIkon; nada: Nada }) => (
  <span className={`flex size-10 shrink-0 items-center justify-center rounded-full ${warna[nada]}`}><Ikon nama={ikon} className="size-5" /></span>
);

export const nadaNilai = { lancar: 'hijau', cukup: 'kuning', ulang: 'merah' } as const;
export const nadaAbsen = { hadir: 'hijau', izin: 'biru', sakit: 'kuning', alpa: 'merah' } as const;
export const TandaNilai = ({ nilai }: { nilai: Setoran['nilai'] }) => <Tanda nada={nadaNilai[nilai]}>{labelNilai[nilai]}</Tanda>;

export const TandaTagihan = ({ tagihan }: { tagihan: Tagihan }) => {
  const [nada, teks]: [Nada, string] =
    tagihan.status === 'lunas' ? ['hijau', 'Lunas']
    : tagihan.status === 'periksa' ? ['biru', 'Dicek']
    : tagihan.status === 'gagal' ? ['merah', 'Belum masuk']
    : lewatTempo(tagihan) ? ['merah', 'Terlambat']
    : ['kuning', 'Belum bayar'];
  return <Tanda nada={nada}>{teks}</Tanda>;
};

export const TandaIzin = ({ izin }: { izin: Izin }) => {
  const [nada, teks]: [Nada, string] =
    izin.tahap === 'ustadz' ? ['kuning', 'Menunggu']
    : izin.tahap === 'security' ? ['hijau', 'Disetujui']
    : izin.tahap === 'keluar' ? (izinTerlambat(izin) ? ['merah', 'Terlambat'] : ['biru', 'Di luar'])
    : izin.tahap === 'kembali' ? ['abu', 'Selesai']
    : izin.tahap === 'ditolak' ? ['merah', 'Ditolak']
    : ['abu', 'Dibatalkan'];
  return <Tanda nada={nada}>{teks}</Tanda>;
};

const WARNA = ['bg-emerald-700', 'bg-sky-700', 'bg-amber-700', 'bg-rose-700', 'bg-indigo-700', 'bg-teal-700', 'bg-orange-700', 'bg-violet-700'];
const ukuran = { kecil: 'size-11', besar: 'size-20 text-2xl', penuh: 'aspect-square w-full text-lg' };

/** Foto akun Google. Kalau belum ada, huruf depan namanya. */
export const Foto = ({ nama, foto, besar = 'kecil', className = '' }: { nama: string; foto?: string; besar?: keyof typeof ukuran; className?: string }) => {
  const [rusak, setRusak] = useState<string | null>(null);
  const gaya = `shrink-0 rounded-full ${ukuran[besar]} ${className}`;
  if (foto && foto !== rusak) return <img src={foto} alt="" referrerPolicy="no-referrer" onError={() => setRusak(foto)} className={`${gaya} bg-white object-cover`} />;
  const huruf = nama.trim().split(/\s+/).slice(0, 2).map((kata) => kata[0]?.toUpperCase()).join('');
  const warnaNama = WARNA[[...nama].reduce((jumlah, h) => (jumlah * 31 + h.charCodeAt(0)) >>> 0, 7) % WARNA.length];
  return <span aria-hidden="true" className={`flex items-center justify-center font-bold text-white ${gaya} ${warnaNama}`}>{huruf}</span>;
};

/** Foto santri menurut id-nya. Security tidak menerima data santri, jadi hanya melihat huruf depan. */
export const FotoSantri = ({ id, ...lain }: { id: string } & Omit<ComponentProps<typeof Foto>, 'foto'>) => (
  <Foto {...lain} foto={useHub().santri.find((item) => item.id === id)?.foto} />
);

/* Pilihan */

/** Pilihan satu dari beberapa dalam satu deret. */
export const Pilihan = <T extends string>({ label, items, nilai, onPilih, disabled }: {
  label: string;
  items: Record<T, string>;
  nilai?: T;
  onPilih: (nilai: T) => void;
  disabled?: boolean;
}) => (
  <div role="group" aria-label={label} className="grid auto-cols-fr grid-flow-col gap-2">
    {(Object.keys(items) as T[]).map((key) => (
      <button
        key={key}
        type="button"
        disabled={disabled}
        aria-pressed={nilai === key}
        onClick={() => onPilih(key)}
        className={`min-h-13 rounded-sm border px-1 font-semibold disabled:opacity-60 ${fokus} ${nilai === key ? 'border-brand bg-brand text-white' : 'border-gray-300 bg-white text-gray-800 hover:bg-gray-50 active:bg-gray-100'}`}
      >
        {items[key]}
      </button>
    ))}
  </div>
);

interface PilihBarisProps<T extends string> {
  items: { nilai: T; judul: string; ket?: string; depan?: ReactNode }[];
  dipilih?: T | null;
  onPilih: (nilai: T) => void;
  children?: ReactNode;
}

/** Satu pilihan per baris. */
export const PilihBaris = <T extends string>({ items, dipilih, onPilih, children }: PilihBarisProps<T>) => (
  <Daftar>
    {items.map(({ nilai, judul, ket, depan }) => (
      <li key={nilai}>
        <button type="button" aria-pressed={dipilih === nilai} onClick={() => onPilih(nilai)} className={`flex min-h-16 w-full items-center gap-3 px-4 py-3 text-left focus:outline-hidden focus-visible:bg-brand-tint ${dipilih === nilai ? 'bg-brand-tint' : 'hover:bg-gray-50 active:bg-gray-100'}`}>
          {depan}
          <span className="min-w-0 flex-1">
            <span className="block wrap-break-word font-semibold">{judul}</span>
            {ket && <span className="block text-ket text-gray-600">{ket}</span>}
          </span>
          <span className={`hub-centang flex size-6 shrink-0 items-center justify-center rounded-full ${dipilih === nilai ? 'bg-brand text-white' : 'border-2 border-gray-300'}`}>
            {dipilih === nilai && <Ikon nama="centang" className="size-4" />}
          </span>
        </button>
      </li>
    ))}
    {children}
  </Daftar>
);

/** Jawaban siap pakai, atau tulis sendiri. */
export const PilihAtauTulis = ({ items, nilai, label, maks, tombol = 'Lanjut', gaya, sibuk, onPilih }: {
  items: string[];
  nilai?: string | null;
  label: string;
  maks: number;
  tombol?: string;
  gaya?: 'utama' | 'bahaya';
  sibuk?: boolean;
  onPilih: (nilai: string) => void;
}) => {
  const sendiri = Boolean(nilai) && !items.includes(nilai!);
  const [menulis, setMenulis] = useState(sendiri);
  const [teks, setTeks] = useState(sendiri ? nilai! : '');

  const kirim = (e: FormEvent) => {
    e.preventDefault();
    if (teks.trim()) onPilih(teks.trim());
  };

  return (
    <div className="space-y-4">
      <PilihBaris
        items={[...items, 'Lainnya'].map((item) => ({ nilai: item, judul: item }))}
        dipilih={menulis ? 'Lainnya' : nilai}
        onPilih={(item) => {
          if (sibuk) return;
          if (item === 'Lainnya') setMenulis(true);
          else {
            setMenulis(false);
            onPilih(item);
          }
        }}
      />
      {menulis && (
        <form onSubmit={kirim} className="hub-masuk space-y-3">
          <input autoFocus aria-label={label} placeholder={label} maxLength={maks} value={teks} onChange={(e) => setTeks(e.target.value)} className={`${inputClass} min-h-13`} />
          <Tombol type="submit" gaya={gaya} disabled={sibuk || !teks.trim()}>{tombol}</Tombol>
        </form>
      )}
    </div>
  );
};

/* Layar bertahap */

/**
 * Langkah disimpan di alamat, jadi tombol kembali di HP mundur satu langkah.
 * `batas` adalah langkah terjauh yang isinya sudah siap dibuka.
 */
export const useLangkah = (batas: number) => {
  const langkah = Math.min(Math.max(Number(useSearchParams().get('langkah')) || 1, 1), batas);
  useEffect(() => { window.scrollTo(0, 0); }, [langkah]);
  return {
    langkah,
    lanjut: () => window.history.pushState(null, '', `?langkah=${langkah + 1}`),
    mundur: langkah > 1 ? () => window.history.back() : undefined
  };
};

/** Satu pertanyaan per layar. Di layar lebar pertanyaannya di kiri, jawabannya di kanan. */
export const Tahap = ({ langkah, jumlah, tanya, children }: { langkah: number; jumlah: number; tanya: string; children: ReactNode }) => {
  const garis = (isi: string, kosong: string) => (
    <div role="img" aria-label={`Langkah ${langkah} dari ${jumlah}`} className="flex gap-1.5">
      {Array.from({ length: jumlah }, (_, i) => <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${i < langkah ? isi : kosong}`} />)}
    </div>
  );
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] lg:items-start lg:gap-8">
      <div className="lg:hidden">
        {garis('bg-brand', 'bg-gray-200')}
        <h2 className="mt-6 text-judul text-gray-900">{tanya}</h2>
      </div>
      <Panel className="hidden min-h-80 flex-col p-8 lg:flex">
        {garis('bg-tunggu', 'bg-white/25')}
        {jumlah > 1 && <p className="mt-auto text-angka text-tunggu">{langkah}</p>}
        <h2 className={`text-judul ${jumlah > 1 ? 'mt-4' : 'mt-auto'}`}>{tanya}</h2>
      </Panel>
      <div key={langkah} className="hub-geser min-w-0 space-y-4">{children}</div>
    </div>
  );
};
