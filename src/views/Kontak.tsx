'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { createMessage } from '../services/messageService';
import { GambarKontak, GerbangPesantren, JadwalJam, type JenisGambarKontak } from '../components/KontakArt';
import contactData, { getGoogleMapsLink, getWhatsAppLink, isValidEmail } from '../data/contactData';

const sosial = [
  { nama: 'Instagram', ...contactData.social.instagram },
  { nama: 'YouTube', ...contactData.social.youtube },
  { nama: 'TikTok', ...contactData.social.tiktok },
];

const plusCode = contactData.coordinates.plusCode.split(',')[0];

const Kontak = () => {
  const [formData, setFormData] = useState({
    nama: '',
    email: '',
    telepon: '',
    subjek: '',
    pesan: ''
  });
  const [message, setMessage] = useState({ text: '', type: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Animation variants
  const variants = {
    fadeUp: {
      hidden: { opacity: 0, y: 50 },
      visible: { opacity: 1, y: 0 }
    },
    fadeRight: {
      hidden: { opacity: 0, x: -50 },
      visible: { opacity: 1, x: 0 }
    },
    fadeLeft: {
      hidden: { opacity: 0, x: 50 },
      visible: { opacity: 1, x: 0 }
    },
    zoomIn: {
      hidden: { opacity: 0, scale: 0.8 },
      visible: { opacity: 1, scale: 1 }
    }
  };

  const transition = { duration: 0.6, ease: "easeOut" as const };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const showMessage = (text: string, type: 'success' | 'error') => {
    setMessage({ text, type });
    
    setTimeout(() => {
      const messageDiv = document.getElementById('form-message');
      if (messageDiv) {
        messageDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);

    setTimeout(() => {
      setMessage({ text: '', type: '' });
    }, 10000);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.nama || !formData.email || !formData.subjek || !formData.pesan) {
      showMessage('Mohon isi semua field yang wajib diisi.', 'error');
      return;
    }

    if (!isValidEmail(formData.email)) {
      showMessage('Mohon masukkan email yang valid.', 'error');
      return;
    }

    setIsSubmitting(true);

    try {
      // Kirim pesan ke Firebase
      const result = await createMessage({
        name: formData.nama,
        email: formData.email,
        phone: formData.telepon || '-',
        subject: formData.subjek,
        message: formData.pesan
      });

      if (result.success) {
        showMessage('Terima kasih! Pesan Anda telah terkirim. Kami akan segera menghubungi Anda.', 'success');
        
        // Reset form
        setFormData({
          nama: '',
          email: '',
          telepon: '',
          subjek: '',
          pesan: ''
        });
      } else {
        showMessage('Maaf, terjadi kesalahan: ' + result.message, 'error');
      }

    } catch (error) {
      console.error('Error submitting form:', error);
      showMessage('Maaf, terjadi kesalahan. Silakan coba lagi atau hubungi kami melalui WhatsApp.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-28 md:pt-32 bg-linear-to-b from-teal-800 to-teal-600 text-white overflow-hidden">
        <div className="relative container mx-auto px-4 text-center">
          <motion.h1 
            className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 wrap-break-word"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={variants.fadeUp}
            transition={transition}
          >
            Hubungi Kami
          </motion.h1>
          <motion.p 
            className="text-lg sm:text-xl md:text-2xl text-teal-100 max-w-3xl mx-auto px-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={variants.fadeUp}
            transition={{ ...transition, delay: 0.2 }}
          >
            Kami siap membantu Anda dengan informasi lengkap tentang program dan layanan GCNI
          </motion.p>
        </div>
        <GerbangPesantren className="block w-full h-52 md:h-80 mt-8" />
      </section>

      {/* Contact Form & Info - Column Layout */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-12">
              {/* Contact Form */}
              <motion.div 
                className="bg-gray-50 rounded-2xl p-8"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={variants.fadeUp}
                transition={transition}
              >
                <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Kirim Pesan</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="nama" className="block text-sm font-medium text-gray-700 mb-2">
                        Nama Lengkap *
                      </label>
                      <input
                        type="text"
                        id="nama"
                        name="nama"
                        value={formData.nama}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-600 focus:outline-hidden transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-600 focus:outline-hidden transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="telepon" className="block text-sm font-medium text-gray-700 mb-2">
                        No. Telepon
                      </label>
                      <input
                        type="tel"
                        id="telepon"
                        name="telepon"
                        value={formData.telepon}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-600 focus:outline-hidden transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="subjek" className="block text-sm font-medium text-gray-700 mb-2">
                        Subjek *
                      </label>
                      <select
                        id="subjek"
                        name="subjek"
                        value={formData.subjek}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-600 focus:outline-hidden transition-colors"
                      >
                        {contactData.formSubjects.map((subject, index) => (
                          <option key={index} value={subject.value}>
                            {subject.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="pesan" className="block text-sm font-medium text-gray-700 mb-2">
                      Pesan *
                    </label>
                    <textarea
                      id="pesan"
                      name="pesan"
                      rows={6}
                      value={formData.pesan}
                      onChange={handleInputChange}
                      required
                      placeholder="Tuliskan pesan Anda di sini..."
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-600 focus:outline-hidden transition-colors resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-teal-600 hover:bg-teal-700 disabled:bg-gray-400 text-white py-4 px-8 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg disabled:transform-none disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
                  </button>
                </form>

                {/* Success/Error Messages */}
                {message.text && (
                  <div id="form-message" className="mt-4">
                    <div className={`p-4 rounded-xl border ${
                      message.type === 'success' 
                        ? 'bg-green-100 text-green-800 border-green-200' 
                        : 'bg-red-100 text-red-800 border-red-200'
                    }`}>
                      <span>{message.text}</span>
                    </div>
                  </div>
                )}
              </motion.div>

            </div>
          </div>

          {/* Contact Information */}
          <motion.div
            className="mx-auto mt-20 max-w-6xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            variants={variants.fadeUp}
            transition={transition}
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Informasi Kontak</h2>
              <p className="text-gray-600 text-lg">
                Jangan ragu untuk menghubungi kami melalui berbagai cara berikut ini. 
                Tim kami siap melayani Anda dengan sepenuh hati.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="overflow-hidden rounded-xl bg-white shadow-lg">
                <GambarKontak jenis="alamat" />
                <div className="p-5">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Alamat</h3>
                  <p className="text-sm text-gray-600">{contactData.address.street}, {contactData.address.district}</p>
                  <p className="text-sm text-gray-600">{contactData.address.regency}, {contactData.address.province} {contactData.address.postalCode}</p>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl bg-white shadow-lg">
                <GambarKontak jenis="telepon" />
                <div className="p-5">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Telepon</h3>
                  <a href={`tel:${contactData.phone}`} className="font-semibold text-teal-700 hover:underline">{contactData.whatsappFormatted}</a>
                  <p className="text-sm text-gray-600 mt-1">Pada jam kerja, Senin sampai Sabtu</p>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl bg-white shadow-lg">
                <GambarKontak jenis="whatsapp" />
                <div className="p-5">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">WhatsApp</h3>
                  <p className="text-sm text-gray-600">{contactData.whatsappFormatted}</p>
                  <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block font-semibold text-teal-700 hover:underline">
                    Chat Sekarang
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl bg-white shadow-lg">
                <GambarKontak jenis="email" />
                <div className="p-5">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Email</h3>
                  {[...new Set([contactData.email, contactData.emailRegistration])].map((email) => (
                    <a key={email} href={`mailto:${email}`} className="block font-semibold text-teal-700 hover:underline">{email}</a>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-x-10 gap-y-3 border-t border-gray-200 pt-6 md:flex-row md:justify-center">
              <h3 className="font-bold text-gray-900">Ikuti Kami</h3>
              {sosial.map((akun) => (
                <a key={akun.nama} href={akun.url} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-teal-700">
                  {akun.nama} <span className="font-semibold text-teal-700">{akun.username}</span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Access & Transportation */}
      <motion.section 
        className="py-20 bg-gray-50"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 'some' }}
        variants={variants.fadeUp}
        transition={transition}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Akses & Transportasi
              </h2>
              <p className="text-xl text-gray-600">Lokasi strategis dengan berbagai akses transportasi</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {contactData.access.map((item) => (
                <div key={item.id} className="overflow-hidden rounded-xl bg-white shadow-lg">
                  <GambarKontak jenis={item.type as JenisGambarKontak} />
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{item.title}</h3>
                    <p className="font-semibold text-gray-700 mb-1">{item.description}</p>
                    <p className="text-sm text-gray-600">{item.detail}</p>
                    {item.time && <p className="text-sm text-gray-600">{item.time}</p>}
                    {item.link && (
                      <a href={item.link} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-teal-700 hover:underline">
                        Buka di Google Maps
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Map Note */}
            <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-600 p-6 rounded-lg">
              <div className="flex items-start">
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Tips Perjalanan:</h4>
                  <ul className="text-gray-700 space-y-1 text-sm">
                    {contactData.travelTips.map((tip, index) => (
                      <li key={index}>• {tip}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Office Hours */}
      <motion.section 
        className="py-20 bg-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={variants.fadeUp}
        transition={transition}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Jam Operasional</h2>
              <p className="text-xl text-gray-600">Kunjungi kami pada jam kerja atau hubungi untuk membuat janji</p>
            </div>

            <div className="rounded-xl bg-white p-6 shadow-lg md:p-8">
              <JadwalJam
                baris={[
                  { label: 'Senin - Jumat', jam: contactData.operatingHours.weekdays },
                  { label: 'Sabtu', jam: contactData.operatingHours.saturday },
                  { label: 'Minggu', jam: contactData.operatingHours.sunday },
                  { label: 'Konsultasi', jam: contactData.operatingHours.consultation, warna: 'bg-[#f2b632]' },
                  { label: 'WhatsApp', jam: contactData.operatingHours.whatsapp24x7, warna: 'bg-[#f2b632]' },
                ]}
              />
            </div>
          </div>
        </div>
      </motion.section>

      {/* Map Section */}
      <motion.section 
        className="py-20 bg-gray-50"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={variants.fadeUp}
        transition={transition}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Lokasi Kami</h2>
              <p className="text-xl text-gray-600">Temukan kami di lokasi yang strategis dan mudah dijangkau</p>
            </div>

            {/* Google Maps Embed */}
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                src={contactData.coordinates.googleMapsEmbedUrl}
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Yayasan GCNI di Google Maps"
              ></iframe>
            </div>

            {/* Quick Links */}
            <div className="mt-8 text-center">
              <a
                href={getGoogleMapsLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Buka di Google Maps
              </a>
              <p className="text-sm text-gray-600 mt-4">
                Plus Code: <span className="font-mono bg-gray-100 px-3 py-1 rounded-sm">{plusCode}</span>
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        className="py-20 bg-teal-600 text-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={variants.fadeUp}
        transition={transition}
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Siap Bergabung dengan GCNI?
          </h2>
          <p className="text-xl text-teal-100 mb-8 max-w-3xl mx-auto">
            Jangan ragu untuk menghubungi kami. Tim profesional kami siap membantu mewujudkan impian pendidikan Islam terbaik untuk putra-putri Anda.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Chat WhatsApp
            </a>
            <a
              href={`tel:${contactData.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center justify-center bg-white text-teal-600 px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Telepon Sekarang
            </a>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default Kontak;
