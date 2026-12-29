import { Ajakan, Hero, JudulBagian, Muncul } from '../components/Bagian';
import { GambarBenda, PohonTumbuh, type JenisBenda } from '../components/BendaArt';
import { NgajiDiBawahPohon } from '../components/PemandanganArt';

const karakter = [
  { nama: 'Morality', isi: ['Aqidah Salimah', 'Ibadah Shalihah'] },
  { nama: 'Intellectuality', isi: ['Syumuliyyatul Fahm (Pemahaman yang Menyeluruh)', 'Wasatiyyatul Fikr (Pemikiran yang Moderat)'] },
  { nama: 'Responsibility', isi: ['Mandiri Ekonomi', "Nafi'un Lighoirihi (Bermanfaat bagi Sesama)"] }
];

const perjalanan = [
  { nama: 'Pendirian', isi: "Yayasan Global Cahaya Nubuwwah Insani (GCNI) didirikan untuk mencetak generasi Qur'ani yang berakhlak mulia, cerdas, dan berjiwa entrepreneur." },
  { nama: 'Program Tahfidz', isi: "Tahfidz Al-Qur'an menjadi program unggulan, dengan target hafalan 30 juz, metode yang terstruktur, dan bimbingan ustadz berpengalaman." },
  { nama: 'SMP dan SMA', isi: 'Jenjang formal dibuka dengan menggabungkan kurikulum nasional, kurikulum Cambridge, dan pendidikan Islam.' },
  { nama: 'Islamic Entrepreneurship', isi: 'Pondok berjalan dengan lima program unggulan: Tahfidz, Courtesy, Entrepreneurship, International Program, dan Language Development Center.' },
  { nama: 'Masa Kini', isi: 'Fasilitas, program, dan mutu belajar terus dikembangkan supaya santri membawa manfaat bagi umat dan bangsa.' }
];

const nilai: { jenis: JenisBenda; title: string; text: string }[] = [
  { jenis: 'quran', title: "Qur'ani", text: "Al-Qur'an menjadi pedoman utama dalam kehidupan dan pendidikan." },
  { jenis: 'salim', title: 'Akhlak Mulia', text: 'Karakter dibentuk sesuai ajaran Rasulullah SAW.' },
  { jenis: 'inovatif', title: 'Inovatif', text: 'Cara belajar dikembangkan mengikuti perkembangan zaman.' },
  { jenis: 'mitra', title: 'Kemitraan', text: 'Bekerja sama dengan berbagai pihak untuk kemajuan bersama.' }
];

const kurikulum: typeof nilai = [
  { jenis: 'nasional', title: 'Kurikulum Nasional', text: 'Standar pendidikan Indonesia yang komprehensif.' },
  { jenis: 'cambridge', title: 'Standar Cambridge', text: 'Kurikulum internasional untuk daya saing global.' },
  { jenis: 'kitab', title: 'Pendidikan Islam', text: 'Nilai-nilai luhur Islam sebagai fondasi.' }
];

const caraBelajar: typeof nilai = [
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

const Kartu = ({ items, kolom }: { items: typeof nilai; kolom: string }) => (
  <div className={`grid grid-cols-1 gap-6 sm:grid-cols-2 ${kolom}`}>
    {items.map((item) => (
      <div key={item.jenis} className="overflow-hidden rounded-xl bg-white shadow-lg">
        <GambarBenda jenis={item.jenis} />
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
    <Hero title="Tentang GCNI" text="Pondok pesantren di Purwakarta">
      <NgajiDiBawahPohon />
    </Hero>

    <section className="bg-white py-16">
      <Muncul className="container mx-auto max-w-5xl px-4">
        <JudulBagian title="Visi" text="Terbentuknya santripreneur berjiwa leader dengan 3 karakter" />
        <div className="grid divide-y divide-gray-200 border-y border-gray-200 md:grid-cols-3 md:divide-x md:divide-y-0">
          {karakter.map((item) => (
            <div key={item.nama} className="py-6 md:px-6">
              <h3 className="mb-2 text-xl font-bold text-teal-700">{item.nama}</h3>
              <ul className="space-y-1 text-gray-700">
                {item.isi.map((isi) => <li key={isi}>{isi}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Muncul>
      <Muncul className="container mx-auto mt-14 max-w-3xl px-4 text-center">
        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">Misi</h2>
        <p className="mt-4 text-lg leading-relaxed text-gray-700">
          Menyelenggarakan proses pendidikan Islami yang komprehensif, universal, informatif, dan kontributif berbasis <strong>Islamic Entrepreneurship</strong> untuk kemajuan bangsa Indonesia dan umat Islam dunia.
        </p>
      </Muncul>
    </section>

    <section className="bg-gray-50 py-16">
      <div className="container mx-auto max-w-3xl px-4">
        <JudulBagian title="Perjalanan GCNI" text="Seperti pohon, pondok ini tumbuh pelan-pelan" />
        <ol className="space-y-8">
          {perjalanan.map((item, i) => (
            <li key={item.nama}>
              <Muncul className="flex items-center gap-5 md:gap-8">
                <div className="w-24 shrink-0 md:w-32"><PohonTumbuh tahap={i + 1} /></div>
                <div>
                  <h3 className="mb-1 text-xl font-bold text-gray-900">{item.nama}</h3>
                  <p className="text-gray-600">{item.isi}</p>
                </div>
              </Muncul>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className="bg-white py-16">
      <Muncul className="container mx-auto max-w-6xl px-4">
        <JudulBagian title="Nilai yang Kami Pegang" />
        <Kartu items={nilai} kolom="lg:grid-cols-4" />
      </Muncul>
    </section>

    <section className="bg-gray-50 py-16">
      <Muncul className="container mx-auto max-w-6xl px-4">
        <JudulBagian title="Blended Curriculum" text="Tiga kurikulum yang dipelajari bersama" />
        <Kartu items={kurikulum} kolom="lg:grid-cols-3" />
        <p className="mx-auto mt-8 max-w-3xl text-center text-gray-700">
          Hasilnya, lulusan yang berdaya saing global, berkarakter mulia, dan siap menghadapi masa depan.
        </p>
      </Muncul>
    </section>

    <section className="bg-white py-16">
      <Muncul className="container mx-auto max-w-6xl px-4">
        <JudulBagian title="Cara Santri Belajar" />
        <Kartu items={caraBelajar} kolom="lg:grid-cols-4" />
        <div className="mt-12 grid gap-8 border-t border-gray-200 pt-10 md:grid-cols-3">
          {penjelasan.map((item) => (
            <div key={item.judul}>
              <h3 className="mb-3 text-lg font-bold text-gray-900">{item.judul}</h3>
              <ul className="list-disc space-y-1.5 pl-5 text-gray-700 marker:text-teal-600">
                {item.isi.map((isi) => <li key={isi}>{isi}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Muncul>
    </section>

    <Ajakan
      title="Tumbuh Bersama GCNI"
      links={[{ label: 'Lihat Program', href: '/program' }, { label: 'Bantu dengan Donasi', href: '/donasi' }]}
    />
  </div>
);

export default Tentang;
