import Link from 'next/link';
import contactData, { getWhatsAppLink } from '../data/contactData';

const { address, social, operatingHours } = contactData;

const halaman = [
  { label: 'Tentang Kami', href: '/tentang' },
  { label: 'Program', href: '/program' },
  { label: 'Usaha', href: '/usaha' },
  { label: 'Pendaftaran', href: '/pendaftaran' },
  { label: 'Berita', href: '/berita' },
  { label: 'Galeri', href: '/gallery' },
  { label: 'Tanya Jawab', href: '/faq' },
  { label: 'Kontak', href: '/kontak' },
  { label: 'Donasi', href: '/donasi' },
  { label: 'GCNI Hub', href: '/hub' }
];

const mediaSosial = [
  { label: 'Instagram', href: social.instagram.url },
  { label: 'YouTube', href: social.youtube.url },
  { label: 'TikTok', href: social.tiktok.url }
];

const tautan = 'inline-block py-1 transition-colors hover:text-white hover:underline';

const Footer = () => (
  <footer className="bg-[#123b33] py-14 text-emerald-50">
    <div className="container mx-auto px-4">
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1.2fr_1.2fr_1fr]">
        <div>
          <div className="mb-4 flex items-center">
            <img src="/gcni-logo.png" alt="" className="mr-3 size-12 rounded-full" />
            <div>
              <p className="text-xl font-bold text-white">GCNI</p>
              <p className="text-sm">Global Cahaya Nubuwwah Insani</p>
            </div>
          </div>
          <p>Pondok pesantren yang mendidik generasi Qur'ani berakhlak mulia dan berjiwa entrepreneur.</p>
        </div>

        <div>
          <h2 className="mb-3 text-lg font-semibold text-white">Halaman</h2>
          <ul className="grid grid-cols-2 gap-x-4">
            {halaman.map(({ label, href }) => <li key={href}><Link href={href} className={tautan}>{label}</Link></li>)}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-lg font-semibold text-white">Kontak</h2>
          <p>{address.street}, {address.district}</p>
          <p className="mb-2">{address.regency}, {address.province} {address.postalCode}</p>
          <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className={tautan}>WhatsApp {contactData.whatsappFormatted}</a>
          <a href={`mailto:${contactData.email}`} className={tautan}>{contactData.email}</a>
          <p className="mt-2">Senin - Jumat: {operatingHours.weekdays}</p>
          <p>Sabtu: {operatingHours.saturday}</p>
        </div>

        <div>
          <h2 className="mb-3 text-lg font-semibold text-white">Media Sosial</h2>
          <ul>
            {mediaSosial.map(({ label, href }) => (
              <li key={label}><a href={href} target="_blank" rel="noopener noreferrer" className={tautan}>{label}</a></li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-10 border-t border-white/20 pt-6 text-center text-sm">
        &copy; {new Date().getFullYear()} GCNI, Islamic Entrepreneurship Boarding School
      </p>
    </div>
  </footer>
);

export default Footer;
