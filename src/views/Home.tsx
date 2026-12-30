import Link from 'next/link';
import { Ajakan, JudulBagian, Muncul, tombolKuning, tombolPutih, tombolUtama } from '../components/Bagian';
import { GambarKeunggulan, type JenisKeunggulan } from '../components/KeunggulanArt';
import NewsSection from '../components/NewsSection';
import { TanggaKelas } from '../components/PendaftaranArt';
import PosterSlideshow from '../components/PosterSlideshow';
import VideoGallery from '../components/VideoGallery';
import { programs } from '../data/programData';
import type { News, Poster, Video } from '../types';

/** Data dari server supaya isinya langsung tampil. */
interface Props {
  news?: News[];
  videos?: Video[];
  posters?: Poster[];
}

const keunggulan: { jenis: JenisKeunggulan; title: string; text: string }[] = [
  { jenis: 'quran', title: 'Tahfidz Terpadu', text: "Hafalan Al-Qur'an yang terstruktur dan dibimbing para ahli." },
  { jenis: 'kurikulum', title: 'Blended Curriculum', text: 'Kurikulum nasional, kurikulum internasional, dan pendidikan Islam jadi satu.' },
  { jenis: 'adab', title: 'Karakter dan Adab', text: 'Santun, etika, dan kepemimpinan dilatih dalam keseharian santri.' },
  { jenis: 'usaha', title: 'Jiwa Kewirausahaan', text: 'Kreativitas dan kemandirian diasah lewat proyek nyata sejak dini.' }
];

const jenjang = [
  {
    nama: 'SMP',
    motto: 'Membentuk Generasi Berkarakter dan Berprestasi',
    fokus: 'Fokus pada dasar akademis yang kokoh, pengembangan minat dan bakat, serta pembentukan karakter Islami yang kuat.',
    isi: ['Kurikulum Nasional (Merdeka)', 'Kurikulum Cambridge', 'Islamic Pointview', 'Diniyyah Kurikulum Timur Tengah', 'Program pengembangan kepribadian']
  },
  {
    nama: 'SMA',
    motto: 'Melangkah Menuju Masa Depan Gemilang',
    fokus: 'Fokus pada akademik intensif, persiapan masuk perguruan tinggi terbaik, dan pengembangan life skills global.',
    isi: ['Kurikulum Nasional', 'Kurikulum Cambridge', 'Islamic Pointview', 'Diniyyah Kurikulum Timur Tengah']
  }
];

const Home = ({ news, videos, posters }: Props) => (
  <div className="min-h-screen">
    <section data-hero className="relative flex min-h-[34rem] items-center justify-center bg-emerald-900 bg-[url(/hero.jpg)] bg-cover bg-center text-center text-white md:min-h-screen">
      <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/40 to-black/40" />
      <div className="relative px-4 pt-20">
        <h1 className="text-4xl font-bold text-balance md:text-6xl">Pondok Pesantren GCNI</h1>
        <p className="mt-4 text-lg text-balance md:text-2xl">Tempat belajar Al-Qur'an, ilmu, dan wirausaha</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/pendaftaran" className={tombolKuning}>Daftar Santri</Link>
          <Link href="/tentang" className={tombolPutih}>Kenali Kami</Link>
        </div>
      </div>
    </section>

    <section className="bg-white py-16">
      <div className="container mx-auto px-4">
        <JudulBagian title="Pengumuman dan Acara" text="Tekan gambar untuk melihat ukuran penuh" />
        <PosterSlideshow posters={posters} />
      </div>
    </section>

    <section className="bg-gray-50 py-16">
      <Muncul className="container mx-auto max-w-6xl px-4">
        <JudulBagian title="Mengapa Memilih GCNI?" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {keunggulan.map((item) => (
            <div key={item.jenis} className="rounded-xl bg-white px-6 pt-8 pb-7 text-center shadow-sm">
              <GambarKeunggulan jenis={item.jenis} />
              <div className="mt-6">
                <h3 className="mb-2 text-lg font-bold text-gray-900">{item.title}</h3>
                <p className="text-balance text-gray-600">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </Muncul>
    </section>

    <section className="bg-white py-16">
      <Muncul className="container mx-auto max-w-6xl px-4">
        <JudulBagian title="Program Unggulan" text="Lima program untuk bekal santri" />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((program, i) => (
            <Link
              key={program.id}
              href={`/program#${program.id}`}
              className={`group relative block h-64 overflow-hidden rounded-xl bg-emerald-800 shadow-lg ${i === 0 ? 'md:col-span-2' : ''}`}
            >
              <img src={program.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 to-transparent p-5 pt-16 text-white">
                <h3 className="text-xl font-bold">{program.title}</h3>
                <p className="text-gray-100">{program.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/program" className={tombolUtama}>Lihat Semua Program</Link>
        </div>
      </Muncul>
    </section>

    <VideoGallery videos={videos} />

    <NewsSection news={news} />

    <section className="bg-gray-50 py-16">
      <Muncul className="container mx-auto max-w-5xl px-4">
        <JudulBagian title="Jenjang Pendidikan" text="Enam tahun belajar di pondok, dari kelas 7 sampai 12" />
        <div className="overflow-hidden rounded-xl bg-white shadow-lg">
          <div className="bg-[#e3f1ea] px-6 pt-8">
            <div className="mx-auto max-w-2xl"><TanggaKelas /></div>
          </div>
          <div className="grid divide-y divide-gray-200 md:grid-cols-2 md:divide-x md:divide-y-0">
            {jenjang.map((item) => (
              <div key={item.nama} className="p-6 md:p-8">
                <h3 className="text-2xl font-bold text-gray-900">{item.nama}</h3>
                <p className="mb-3 font-semibold text-emerald-700">{item.motto}</p>
                <p className="mb-4 text-gray-600">{item.fokus}</p>
                <ul className="list-disc space-y-1 pl-5 text-gray-700 marker:text-emerald-700">
                  {item.isi.map((isi) => <li key={isi}>{isi}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Muncul>
    </section>

    <Ajakan
      title="Mari Bergabung Bersama Kami"
      links={[{ label: 'Daftar Santri Baru', href: '/pendaftaran' }, { label: 'Hubungi Kami', href: '/kontak' }]}
    />
  </div>
);

export default Home;
