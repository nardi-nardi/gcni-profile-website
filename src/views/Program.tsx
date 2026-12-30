import Link from 'next/link';
import { Ajakan, Hero, Muncul } from '../components/Bagian';
import { LimaProgram } from '../components/PemandanganArt';
import { programs } from '../data/programData';

const Program = () => (
  <div className="min-h-screen">
    <Hero title="Program Pondok" latar="from-[#075343] via-[#1b8063] to-[#7fcaa8]">
      <LimaProgram />
    </Hero>

    <section className="bg-linear-to-b from-[#e4f3ea] to-white to-30% py-16">
      <div className="container mx-auto max-w-6xl space-y-14 px-4 md:space-y-20">
        {programs.map((program) => (
          <article key={program.id} id={program.id} className="scroll-mt-28">
            <Muncul className="grid items-center gap-6 md:grid-cols-2 md:gap-12">
              <img src={program.image} alt={`Kegiatan ${program.title}`} loading="lazy" className="h-60 w-full rounded-xl bg-[#e3f1ea] object-cover shadow-lg md:h-80" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">{program.title}</h2>
                <p className="mt-1 font-semibold text-emerald-700">{program.subtitle}</p>
                <p className="mt-4 text-gray-600">{program.description}</p>
                <ul className="mt-5 grid list-disc gap-x-8 gap-y-1.5 pl-5 text-gray-800 marker:text-emerald-600 sm:grid-cols-2">
                  {program.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
                <Link href="/pendaftaran" className="mt-6 inline-block font-semibold text-emerald-700 underline underline-offset-4 hover:text-emerald-900">
                  Daftar jadi santri
                </Link>
              </div>
            </Muncul>
          </article>
        ))}
      </div>
    </section>

    <Ajakan
      latar="bg-[#0b6b50]"
      title="Siap Mondok di GCNI?"
      links={[{ label: 'Daftar Santri Baru', href: '/pendaftaran' }, { label: 'Hubungi Kami', href: '/kontak' }]}
    />
  </div>
);

export default Program;
