import Link from 'next/link';
import { Ajakan, Hero, Muncul } from '../components/Bagian';
import { LimaProgram, TokohProgram } from '../components/PemandanganArt';
import { programs } from '../data/programData';

const Program = () => (
  <div className="min-h-screen">
    <Hero title="Program Pondok">
      <LimaProgram />
    </Hero>

    <section className="bg-linear-to-b from-[#e4f3ea] to-white to-30% py-16">
      <div className="container mx-auto max-w-6xl space-y-14 px-4 md:space-y-20">
        {programs.map((program, i) => (
          <article key={program.id} id={program.id} className="scroll-mt-28">
            <Muncul className="grid items-center gap-6 md:grid-cols-2 md:gap-12">
              <div className="relative pb-3">
                <div className={`relative rounded-md bg-white p-2.5 shadow-lg md:p-3 ${i % 2 ? 'rotate-1' : '-rotate-1'}`}>
                  <span aria-hidden="true" className="absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 -rotate-2 bg-[#f2b632]/85" />
                  <img src={program.image} alt={`Kegiatan ${program.title}`} loading="lazy" className="h-56 w-full rounded-sm bg-[#e3f1ea] object-cover md:h-80" />
                </div>
                <TokohProgram id={program.id} className="absolute -right-2 -bottom-3 h-32 drop-shadow-md md:-right-6 md:h-48" />
              </div>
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
      title="Siap Mondok di GCNI?"
      links={[{ label: 'Daftar Santri Baru', href: '/pendaftaran' }, { label: 'Hubungi Kami', href: '/kontak' }]}
    />
  </div>
);

export default Program;
