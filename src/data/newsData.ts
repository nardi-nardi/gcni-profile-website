const months = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

/** 2027-01-31 menjadi 31 Januari 2027, sama di semua zona waktu. */
export const formatDate = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return `${date.getUTCDate()} ${months[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
};

// Nama kelas ditulis utuh supaya terbaca oleh Tailwind
const teal = { gradient: 'from-teal-400 to-teal-600', badge: 'bg-teal-100 text-teal-800', link: 'text-teal-600 hover:text-teal-700' };

const styles: Record<string, typeof teal> = {
  Pendaftaran: { gradient: 'from-blue-400 to-blue-600', badge: 'bg-blue-100 text-blue-800', link: 'text-blue-600 hover:text-blue-700' },
  Prestasi: { gradient: 'from-green-400 to-green-600', badge: 'bg-green-100 text-green-800', link: 'text-green-600 hover:text-green-700' },
  Kegiatan: teal,
  Program: { gradient: 'from-purple-400 to-purple-600', badge: 'bg-purple-100 text-purple-800', link: 'text-purple-600 hover:text-purple-700' },
  Beasiswa: { gradient: 'from-yellow-400 to-yellow-600', badge: 'bg-yellow-100 text-yellow-800', link: 'text-yellow-600 hover:text-yellow-700' },
  Pengumuman: { gradient: 'from-orange-400 to-orange-600', badge: 'bg-orange-100 text-orange-800', link: 'text-orange-600 hover:text-orange-700' }
};

export const categoryStyle = (category: string) => styles[category] ?? teal;
