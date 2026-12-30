import type { ReactNode } from 'react';
import { Ajakan, Hero, JudulBagian, Muncul } from '../components/Bagian';
import { GambarBelajar, type JenisBelajar } from '../components/BelajarArt';
import { GambarNilai, type JenisNilai } from '../components/NilaiArt';
import { NgajiDiBawahPohon } from '../components/PemandanganArt';
import { PetaPerjalanan } from '../components/PetaPerjalanan';

const perjalanan = [
  { nama: 'Pendirian', isi: "Yayasan Global Cahaya Nubuwwah Insani (GCNI) didirikan untuk mencetak generasi Qur'ani yang berakhlak mulia, cerdas, dan berjiwa entrepreneur." },
  { nama: 'Program Tahfidz', isi: "Tahfidz Al-Qur'an menjadi program unggulan, dengan target hafalan 30 juz, metode yang terstruktur, dan bimbingan ustadz berpengalaman." },
  { nama: 'SMP dan SMA', isi: 'Jenjang formal dibuka dengan menggabungkan kurikulum nasional, kurikulum Cambridge, dan pendidikan Islam.' },
  { nama: 'Islamic Entrepreneurship', isi: 'Pondok berjalan dengan lima program unggulan: Tahfidz, Courtesy, Entrepreneurship, International Program, dan Language Development Center.' },
  { nama: 'Masa Kini', isi: 'Fasilitas, program, dan mutu belajar terus dikembangkan supaya santri membawa manfaat bagi umat dan bangsa.' }
];

interface Item<J> {
  jenis: J;
  title: string;
  text: string;
}

const nilai: Item<JenisNilai>[] = [
  { jenis: 'quran', title: "Qur'ani", text: "Al-Qur'an menjadi pedoman utama dalam kehidupan dan pendidikan." },
  { jenis: 'salim', title: 'Akhlak Mulia', text: 'Karakter dibentuk sesuai ajaran Rasulullah SAW.' },
  { jenis: 'inovatif', title: 'Inovatif', text: 'Cara belajar dikembangkan mengikuti perkembangan zaman.' },
  { jenis: 'mitra', title: 'Kemitraan', text: 'Bekerja sama dengan berbagai pihak untuk kemajuan bersama.' }
];

const kurikulum: Item<JenisBelajar>[] = [
  { jenis: 'nasional', title: 'Kurikulum Nasional', text: 'Standar pendidikan Indonesia yang komprehensif.' },
  { jenis: 'cambridge', title: 'Standar Cambridge', text: 'Kurikulum internasional untuk daya saing global.' },
  { jenis: 'kitab', title: 'Pendidikan Islam', text: 'Nilai-nilai luhur Islam sebagai fondasi.' }
];

const caraBelajar: Item<JenisBelajar>[] = [
  { jenis: 'selidik', title: 'Inquiry', text: 'Santri mencari tahu sendiri lewat pengamatan.' },
  { jenis: 'proyek', title: 'Project', text: 'Santri belajar sambil membuat karya.' },
  { jenis: 'bersama', title: 'Collaborative', text: 'Santri belajar dan berdiskusi berkelompok.' },
  { jenis: 'renung', title: 'Reflective', text: 'Santri merenungkan apa yang sudah dipelajari.' }
];

const penjelasan = [
  { judul: 'Nilai Islam di setiap pelajaran', isi: ["Pelajaran dikaitkan dengan ayat Al-Qur'an dan Hadits", 'Akhlak dikuatkan dalam setiap kegiatan', 'Adab dipraktikkan dalam kehidupan sehari-hari'] },
  { judul: 'Contohnya di kelas', isi: ["Sains dikaitkan dengan ayat Al-Qur'an", 'Geometri dipelajari lewat seni Islam', 'Bahasa memakai standar Cambridge', 'Penilaian formatif dan portofolio'] },
  { judul: 'Dibantu teknologi', isi: ['LMS (Learning Management System)', 'Media interaktif', 'Kolaborasi digital'] }
];

const Kartu = <J extends string>({ items, kolom, gambar }: { items: Item<J>[]; kolom: string; gambar: (jenis: J) => ReactNode }) => (
  <div className={`grid grid-cols-1 gap-6 sm:grid-cols-2 ${kolom}`}>
    {items.map((item) => (
      <div key={item.jenis} className="overflow-hidden rounded-xl bg-white shadow-lg">
        {gambar(item.jenis)}
        <div className="p-5">
          <h3 className="mb-2 text-lg font-bold text-gray-900">{item.title}</h3>
          <p className="text-gray-600">{item.text}</p>
        </div>
      </div>
    ))}
  </div>
);

const Tentang = () => (
  <div className="min-h-screen">
    <Hero title="Tentang GCNI" latar="from-[#075343] via-[#1b8063] to-[#7fcaa8]">
      <NgajiDiBawahPohon />
    </Hero>

    <section className="bg-linear-to-b from-[#e4f3ea] to-white pt-12 pb-16 md:pt-16">
      <div className="container mx-auto max-w-5xl space-y-12 px-4 md:space-y-14">
        <div className="grid gap-3 md:grid-cols-[10rem_1fr] md:gap-10">
          <h2 className="text-3xl font-bold text-emerald-800 md:text-4xl">Visi</h2>
          <p className="text-lg leading-relaxed text-gray-700 md:text-xl md:leading-relaxed">
            Terbentuknya santripreneur berjiwa leader dengan tiga karakter. Pertama <strong className="text-gray-900">Morality</strong>, yang tumbuh dari Aqidah Salimah dan Ibadah Shalihah. Kedua <strong className="text-gray-900">Intellectuality</strong>, dengan pemahaman yang menyeluruh (Syumuliyyatul Fahm) dan pemikiran yang moderat (Wasatiyyatul Fikr). Ketiga <strong className="text-gray-900">Responsibility</strong>, yaitu mandiri secara ekonomi dan bermanfaat bagi sesama (Nafi&apos;un Lighoirihi).
          </p>
        </div>
        <div className="grid gap-3 border-t border-emerald-900/10 pt-12 md:grid-cols-[10rem_1fr] md:gap-10 md:pt-14">
          <h2 className="text-3xl font-bold text-emerald-800 md:text-4xl">Misi</h2>
          <p className="text-lg leading-relaxed text-gray-700 md:text-xl md:leading-relaxed">
            Menyelenggarakan proses pendidikan Islami yang komprehensif, universal, informatif, dan kontributif berbasis <strong className="text-gray-900">Islamic Entrepreneurship</strong> untuk kemajuan bangsa Indonesia dan umat Islam dunia.
          </p>
        </div>
      </div>
    </section>

    <section className="overflow-hidden bg-linear-to-b from-white via-[#d5ecdc] via-8% to-[#d5ecdc] pt-10">
      <div className="px-4">
        <JudulBagian title="Perjalanan GCNI" text="Ikuti jalannya, dari titik pertama sampai hari ini" />
        <PetaPerjalanan titik={perjalanan} />
      </div>
    </section>

    <section className="bg-linear-to-b from-[#d5ecdc] to-white to-35% pt-20 pb-16">
      <Muncul className="container mx-auto max-w-6xl px-4">
        <JudulBagian title="Nilai yang Kami Pegang" />
        <Kartu items={nilai} kolom="lg:grid-cols-4" gambar={(jenis) => <GambarNilai jenis={jenis} />} />
      </Muncul>
    </section>

    <section className="bg-[#f1f8f4] py-16">
      <Muncul className="container mx-auto max-w-6xl px-4">
        <JudulBagian title="Blended Curriculum" text="Tiga kurikulum yang dipelajari bersama" />
        <Kartu items={kurikulum} kolom="lg:grid-cols-3" gambar={(jenis) => <GambarBelajar jenis={jenis} />} />
        <p className="mx-auto mt-8 max-w-3xl text-center text-gray-700">
          Hasilnya, lulusan yang berdaya saing global, berkarakter mulia, dan siap menghadapi masa depan.
        </p>
      </Muncul>
    </section>

    <section className="bg-white py-16">
      <Muncul className="container mx-auto max-w-6xl px-4">
        <JudulBagian title="Cara Santri Belajar" />
        <Kartu items={caraBelajar} kolom="lg:grid-cols-4" gambar={(jenis) => <GambarBelajar jenis={jenis} />} />
        <div className="mt-12 grid gap-8 border-t border-gray-200 pt-10 md:grid-cols-3">
          {penjelasan.map((item) => (
            <div key={item.judul}>
              <h3 className="mb-3 text-lg font-bold text-gray-900">{item.judul}</h3>
              <ul className="list-disc space-y-1.5 pl-5 text-gray-700 marker:text-emerald-600">
                {item.isi.map((isi) => <li key={isi}>{isi}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Muncul>
    </section>

    <Ajakan
      latar="bg-[#0b6b50]"
      title="Tumbuh Bersama GCNI"
      links={[{ label: 'Lihat Program', href: '/program' }, { label: 'Bantu dengan Donasi', href: '/donasi' }]}
    />
  </div>
);

export default Tentang;
