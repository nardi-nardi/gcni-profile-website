import Link from 'next/link';
import { Hero, Muncul, tombolUtama } from '../components/Bagian';
import { caraIkut, daftarUsaha } from '../data/usahaData';

const Usaha = () => (
  <div className="min-h-screen">
    <Hero title="Usaha GCNI" text="Usaha syariah untuk mendukung pendidikan santri" foto="/foto/usaha.jpg" posisi="center 60%" />

    <section className="bg-white py-16">
      <div className="container mx-auto max-w-6xl space-y-14 px-4 md:space-y-20">
        {daftarUsaha.map(({ id, nama, tempat, text, foto, alt, tombol }) => (
          <article key={id} id={id} className="scroll-mt-28">
            <Muncul className="grid items-center gap-6 md:grid-cols-2 md:gap-12">
              <img src={foto} alt={alt} loading="lazy" className="h-60 w-full rounded-xl bg-[#e3f1ea] object-cover shadow-lg md:h-80" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">{nama}</h2>
                <p className="mt-1 font-semibold text-emerald-700">{tempat}</p>
                <p className="mt-4 text-lg text-gray-600">{text}</p>
                <a href={tombol.href} target="_blank" rel="noopener noreferrer" className={`${tombolUtama} mt-6 w-full sm:w-auto`}>{tombol.label}</a>
              </div>
            </Muncul>
          </article>
        ))}
      </div>
    </section>

    <section className="bg-[#0b6b50] py-16 text-white">
      <div className="container mx-auto max-w-6xl px-4">
        <h2 className="text-3xl font-bold md:text-4xl">Mau ikut?</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
          {caraIkut.map(({ judul, text, label, href }) => {
            const className = 'mt-4 inline-flex min-h-11 items-center font-semibold text-yellow-300 underline underline-offset-4 hover:text-yellow-200';
            return (
              <div key={judul} className="flex flex-col items-start border-t border-white/30 pt-5">
                <h3 className="text-2xl font-bold">{judul}</h3>
                <p className="mt-2 grow text-lg text-emerald-50">{text}</p>
                {href.startsWith('/') ? <Link href={href} className={className}>{label}</Link> : <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{label}</a>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  </div>
);

export default Usaha;
