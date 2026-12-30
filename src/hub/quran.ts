const DAFTAR =
  'Al-Fatihah 7|Al-Baqarah 286|Ali Imran 200|An-Nisa 176|Al-Maidah 120|Al-Anam 165|Al-Araf 206|Al-Anfal 75|At-Taubah 129|Yunus 109|Hud 123|Yusuf 111|Ar-Rad 43|Ibrahim 52|Al-Hijr 99|An-Nahl 128|Al-Isra 111|Al-Kahf 110|Maryam 98|Taha 135|Al-Anbiya 112|Al-Hajj 78|Al-Muminun 118|An-Nur 64|Al-Furqan 77|Asy-Syuara 227|An-Naml 93|Al-Qasas 88|Al-Ankabut 69|Ar-Rum 60|Luqman 34|As-Sajdah 30|Al-Ahzab 73|Saba 54|Fatir 45|Yasin 83|As-Saffat 182|Sad 88|Az-Zumar 75|Gafir 85|Fussilat 54|Asy-Syura 53|Az-Zukhruf 89|Ad-Dukhan 59|Al-Jasiyah 37|Al-Ahqaf 35|Muhammad 38|Al-Fath 29|Al-Hujurat 18|Qaf 45|Az-Zariyat 60|At-Tur 49|An-Najm 62|Al-Qamar 55|Ar-Rahman 78|Al-Waqiah 96|Al-Hadid 29|Al-Mujadalah 22|Al-Hasyr 24|Al-Mumtahanah 13|As-Saff 14|Al-Jumuah 11|Al-Munafiqun 11|At-Tagabun 18|At-Talaq 12|At-Tahrim 12|Al-Mulk 30|Al-Qalam 52|Al-Haqqah 52|Al-Maarij 44|Nuh 28|Al-Jinn 28|Al-Muzzammil 20|Al-Muddassir 56|Al-Qiyamah 40|Al-Insan 31|Al-Mursalat 50|An-Naba 40|An-Naziat 46|Abasa 42|At-Takwir 29|Al-Infitar 19|Al-Mutaffifin 36|Al-Insyiqaq 25|Al-Buruj 22|At-Tariq 17|Al-Ala 19|Al-Gasyiyah 26|Al-Fajr 30|Al-Balad 20|Asy-Syams 15|Al-Lail 21|Ad-Duha 11|Asy-Syarh 8|At-Tin 8|Al-Alaq 19|Al-Qadr 5|Al-Bayyinah 8|Az-Zalzalah 8|Al-Adiyat 11|Al-Qariah 11|At-Takasur 8|Al-Asr 3|Al-Humazah 9|Al-Fil 5|Quraisy 4|Al-Maun 7|Al-Kausar 3|Al-Kafirun 6|An-Nasr 3|Al-Lahab 5|Al-Ikhlas 4|Al-Falaq 5|An-Nas 6';

/** Urutan sesuai mushaf, jadi surat ke-1 ada di indeks 0. */
export const surat = DAFTAR.split('|').map((item) => {
  const batas = item.lastIndexOf(' ');
  return { nama: item.slice(0, batas), ayat: Number(item.slice(batas + 1)) };
});

// Surat dan ayat pertama tiap juz
const AWAL_JUZ = [
  [1, 1], [2, 142], [2, 253], [3, 93], [4, 24], [4, 148], [5, 82], [6, 111], [7, 88], [8, 41],
  [9, 93], [11, 6], [12, 53], [15, 1], [17, 1], [18, 75], [21, 1], [23, 1], [25, 21], [27, 56],
  [29, 46], [33, 31], [36, 28], [39, 32], [41, 47], [46, 1], [51, 31], [58, 1], [67, 1], [78, 1]
];

const sebelum = surat.reduce<number[]>((hasil, item) => [...hasil, hasil[hasil.length - 1] + item.ayat], [0]);

/** Nomor ayat dihitung dari awal mushaf, mulai dari 0. */
const nomor = (noSurat: number, ayat: number) => sebelum[noSurat - 1] + ayat - 1;

export const JUMLAH_AYAT = sebelum[114];
const batasJuz = [...AWAL_JUZ.map(([s, a]) => nomor(s, a)), JUMLAH_AYAT];

export interface Bacaan {
  surat: number;
  dari: number;
  sampai: number;
}

export const tulisBacaan = ({ surat: no, dari, sampai }: Bacaan) =>
  `${surat[no - 1]?.nama ?? 'Surat'} ${dari === sampai ? dari : `${dari}–${sampai}`}`;

/** Bagian tiap juz yang sudah dihafal, 0 sampai 1. Ayat yang disetor dua kali dihitung sekali. */
export const hitungJuz = (juzAwal: number[], bacaan: Bacaan[]) => {
  const hafal = new Uint8Array(JUMLAH_AYAT);
  juzAwal.forEach((juz) => hafal.fill(1, batasJuz[juz - 1], batasJuz[juz]));
  bacaan.forEach((b) => hafal.fill(1, nomor(b.surat, b.dari), nomor(b.surat, b.sampai) + 1));
  return AWAL_JUZ.map((_, i) => {
    const isi = hafal.subarray(batasJuz[i], batasJuz[i + 1]);
    return isi.reduce((jumlah, ayat) => jumlah + ayat, 0) / isi.length;
  });
};

/** Surat pertama dan terakhir dalam satu juz. */
export const isiJuz = (juz: number) => {
  const cari = (ayat: number) => surat[sebelum.findLastIndex((awal) => awal <= ayat)].nama;
  const [awal, akhir] = [cari(batasJuz[juz - 1]), cari(batasJuz[juz] - 1)];
  return awal === akhir ? awal : `${awal} – ${akhir}`;
};

/** Bacaan berikutnya setelah setoran terakhir, sepanjang setoran itu, untuk mengisi formulir. */
export const lanjutan = (terakhir?: Bacaan & { nilai: string }): Bacaan => {
  if (!terakhir) return { surat: 78, dari: 1, sampai: 5 };
  const { surat: no, dari, sampai, nilai } = terakhir;
  if (nilai === 'ulang') return { surat: no, dari, sampai };
  const habis = sampai >= surat[no - 1].ayat;
  const berikut = habis ? (no % 114) + 1 : no;
  const mulai = habis ? 1 : sampai + 1;
  return { surat: berikut, dari: mulai, sampai: Math.min(mulai + sampai - dari, surat[berikut - 1].ayat) };
};

/** Hafalan yang dihitung hanya setoran baru yang tidak perlu diulang. */
export const juzSantri = ({ juzAwal }: { juzAwal: number[] }, setoran: (Bacaan & { jenis: string; nilai: string })[]) =>
  hitungJuz(juzAwal, setoran.filter((item) => item.jenis === 'baru' && item.nilai !== 'ulang'));

export const jumlahJuz = (...data: Parameters<typeof juzSantri>) =>
  juzSantri(...data).reduce((jumlah, item) => jumlah + item, 0).toLocaleString('id-ID', { maximumFractionDigits: 1 });
