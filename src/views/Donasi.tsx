'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Hero, JudulBagian, Muncul, tombolUtama } from '../components/Bagian';
import { GambarBenda, type JenisBenda } from '../components/BendaArt';
import { getWhatsAppLink } from '../data/contactData';
import donationData, {
  formatCurrency,
  formatNumber,
  validateDonationAmount,
  validateDonorInfo,
  getPaymentMethodById,
  cleanInputNumber,
  formatInputCurrency,
  generateDonationReceipt
} from '../data/donationData';

const gambarBayar: Record<string, JenisBenda> = { bank: 'bank', ewallet: 'dompet', qris: 'qris' };

// Foto gedung (Pexels 10723787) dan kelas (Pexels 35548842) hanya ilustrasi, sisanya foto GCNI.
const penyaluran = [
  { foto: '/foto/donasi-gedung.jpg', alt: 'Pekerja memasang pucuk menara masjid', text: donationData.purposes[0] },
  { foto: '/foto/donasi-kelas.jpg', alt: 'Siswa belajar di ruang kelas', text: donationData.purposes[1] },
  { foto: '/foto/donasi-ngaji.jpg', alt: 'Santri GCNI mengaji melingkar di pendopo', text: donationData.purposes[2] },
  { foto: '/foto/donasi-sosial.jpg', alt: 'Kegiatan menanam pohon di GCNI', text: donationData.purposes[3] }
];

const langkah = ['Nominal', 'Metode', 'Transfer', 'Selesai'];

const Donasi = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedAmount, setSelectedAmount] = useState(0);
  const [customAmount, setCustomAmount] = useState('');
  const [selectedPayment, setSelectedPayment] = useState('');
  const [donorInfo, setDonorInfo] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [receipt, setReceipt] = useState<ReturnType<typeof generateDonationReceipt> | null>(null);

  const isiRef = useRef<HTMLDivElement>(null);
  const langkahLama = useRef(currentStep);

  useEffect(() => {
    if (langkahLama.current === currentStep) return;
    langkahLama.current = currentStep;
    isiRef.current?.scrollIntoView();
  }, [currentStep]);

  // Handle amount button click
  const handleAmountClick = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount(formatNumber(amount));
  };

  // Handle custom amount input
  const handleCustomAmountChange = (e: ChangeEvent<HTMLInputElement>) => {
    const formatted = formatInputCurrency(e.target.value);
    setCustomAmount(formatted);
    const amount = cleanInputNumber(e.target.value);
    setSelectedAmount(amount);
  };

  // Handle payment method selection
  const handlePaymentMethodClick = (methodId: string) => {
    setSelectedPayment(methodId);
  };

  // Handle donor info change
  const handleDonorInfoChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setDonorInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Navigate to next step
  const handleNextStep = () => {
    if (currentStep === 1) {
      const validation = validateDonationAmount(selectedAmount);
      if (!validation.valid) {
        alert(validation.message);
        return;
      }
      setCurrentStep(2);
    } else if (currentStep === 2) {
      const validation = validateDonorInfo(donorInfo);
      if (!validation.valid) {
        const errorMessages = Object.values(validation.errors).join('\n');
        alert(errorMessages);
        return;
      }
      if (!selectedPayment) {
        alert('Mohon pilih metode pembayaran');
        return;
      }
      setCurrentStep(3);
    } else if (currentStep === 3) {
      // Generate receipt
      const newReceipt = generateDonationReceipt({
        ...donorInfo,
        amount: selectedAmount,
        paymentMethod: selectedPayment
      });
      setReceipt(newReceipt);
      setCurrentStep(4);
    }
  };

  // Navigate to previous step
  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Render payment instructions
  const renderPaymentInstructions = () => {
    const method = getPaymentMethodById(selectedPayment);
    if (!method) return null;

    if (method.id === 'bank') {
      return (
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6 text-center">Transfer Bank</h3>
          <div className="space-y-4 md:space-y-6">
            {method.accounts?.map((account, index) => (
              <div key={index} className="border rounded-xl p-4 md:p-6">
                <h4 className="font-semibold text-base md:text-lg mb-2 md:mb-3">{account.bank}</h4>
                <p className="text-sm md:text-base text-gray-600 mb-1">
                  No. Rekening: <span className="font-mono font-bold text-base md:text-lg break-all">{account.accountNumber}</span>
                </p>
                <p className="text-sm md:text-base text-gray-600">
                  Atas Nama: <span className="font-bold">{account.accountName}</span>
                </p>
              </div>
            ))}
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 md:p-4">
              <p className="text-yellow-800 text-center text-sm md:text-base">
                Total Transfer: <span className="font-bold text-lg md:text-xl">{formatCurrency(selectedAmount)}</span>
              </p>
            </div>
          </div>
        </div>
      );
    } else if (method.id === 'ewallet') {
      return (
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6 text-center">E-Wallet</h3>
          <GambarBenda jenis="dompet" className="mx-auto mb-4 w-56 rounded-lg" />
          <p className="mb-5 text-center text-gray-700">
            Nomor e-wallet kami berikan lewat{' '}
            <a href={getWhatsAppLink('Assalamu\'alaikum, saya ingin donasi lewat e-wallet')} target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-700 underline">WhatsApp</a>
          </p>
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 md:p-4">
            <p className="text-yellow-800 text-center text-sm md:text-base">
              Total Transfer: <span className="font-bold text-lg md:text-xl">{formatCurrency(selectedAmount)}</span>
            </p>
          </div>
        </div>
      );
    } else if (method.id === 'qris') {
      return (
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6 text-center">QRIS</h3>
          <div className="text-center">
            <GambarBenda jenis="qris" className="mx-auto mb-4 w-56 rounded-lg" />
            <p className="mb-5 text-gray-700">
              Kode QRIS kami kirim lewat{' '}
              <a href={getWhatsAppLink('Assalamu\'alaikum, saya ingin donasi lewat QRIS')} target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-700 underline">WhatsApp</a>
            </p>
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 md:p-4">
              <p className="text-yellow-800 text-sm md:text-base">
                Total Pembayaran: <span className="font-bold text-lg md:text-xl">{formatCurrency(selectedAmount)}</span>
              </p>
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <Hero title="Donasi" text="Bantu pendidikan santri GCNI" foto="/foto/donasi.jpg" posisi="center 75%" />

      {/* Progress Indicator */}
      <div ref={isiRef} className="scroll-mt-20" />
      <ol className="sticky top-20 z-40 flex h-16 items-center justify-center gap-3 border-b border-gray-200 bg-white px-2 shadow-md sm:gap-8">
        {langkah.map((nama, i) => (
          <li key={nama} aria-current={currentStep === i + 1 ? 'step' : undefined} className={`flex items-center gap-1.5 text-xs font-semibold sm:text-base ${currentStep === i + 1 ? 'text-emerald-800' : 'text-gray-600'}`}>
            <span className={`flex size-7 items-center justify-center rounded-full text-sm ${currentStep > i ? 'bg-emerald-700 text-white' : 'bg-gray-200 text-gray-700'}`}>{i + 1}</span>
            {nama}
          </li>
        ))}
      </ol>

      {/* Step 1: Choose Amount */}
      {currentStep === 1 && (
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 md:mb-8">Pilih Nominal Donasi</h3>
                
                {/* Predefined Amounts */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 mb-6 md:mb-8">
                  {donationData.amounts.map((item) => (
                    <button
                      key={item.value}
                      onClick={() => handleAmountClick(item.value)}
                      className={`py-3 md:py-4 px-4 md:px-6 rounded-xl font-semibold text-sm md:text-base transition-all duration-300 ${
                        selectedAmount === item.value
                          ? 'bg-emerald-50 border-2 border-emerald-600 text-emerald-700'
                          : 'bg-white border-2 border-gray-200 hover:border-emerald-600 text-gray-700'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                {/* Custom Amount */}
                <div className="mb-6 md:mb-8">
                  <label htmlFor="custom-amount" className="block text-sm font-medium text-gray-700 mb-2 text-left px-1">
                    Atau masukkan nominal lain:
                  </label>
                  <input
                    type="text"
                    id="custom-amount"
                    value={customAmount}
                    onChange={handleCustomAmountChange}
                    placeholder={`Min. ${formatCurrency(donationData.minAmount)}`}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-600 focus:outline-hidden text-center text-base md:text-lg font-semibold"
                  />
                </div>

                <button
                  onClick={handleNextStep}
                  className="w-full bg-emerald-700 hover:bg-emerald-800 text-white py-3 md:py-4 px-6 md:px-8 rounded-xl font-semibold text-sm md:text-base transition-all duration-300"
                >
                  Lanjutkan ke Metode Pembayaran
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Step 2: Payment Method */}
      {currentStep === 2 && (
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 md:mb-8 text-center">Pilih Metode Pembayaran</h3>
                
                <div className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                  {donationData.paymentMethods.map((method) => {
                    return (
                      <button
                        type="button"
                        aria-pressed={selectedPayment === method.id}
                        key={method.id}
                        onClick={() => handlePaymentMethodClick(method.id)}
                        className={`w-full p-4 md:p-6 border-2 rounded-xl transition-all duration-300 text-left ${
                          selectedPayment === method.id
                            ? 'border-emerald-600 bg-emerald-50'
                            : 'border-gray-200 hover:border-emerald-600'
                        }`}
                      >
                        <div className="flex items-center">
                          <GambarBenda jenis={gambarBayar[method.id]} className="mr-4 w-24 shrink-0 rounded-lg" />
                          <div>
                            <h4 className="text-base md:text-lg font-semibold text-gray-900">{method.name}</h4>
                            <p className="text-sm md:text-base text-gray-600">{method.description}</p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Donor Info Form */}
                <form className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={donorInfo.name}
                      onChange={handleDonorInfoChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-600 focus:outline-hidden text-sm md:text-base"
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
                      value={donorInfo.email}
                      onChange={handleDonorInfoChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-600 focus:outline-hidden text-sm md:text-base"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      No. Telepon
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={donorInfo.phone}
                      onChange={handleDonorInfoChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-600 focus:outline-hidden text-sm md:text-base"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Pesan (Opsional)
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={donorInfo.message}
                      onChange={handleDonorInfoChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-600 focus:outline-hidden text-sm md:text-base resize-none"
                    ></textarea>
                  </div>
                </form>

                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
                  <button
                    onClick={handlePrevStep}
                    className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 md:py-4 px-6 md:px-8 rounded-xl font-semibold text-sm md:text-base transition-all duration-300"
                  >
                    Kembali
                  </button>
                  <button
                    onClick={handleNextStep}
                    className="w-full bg-emerald-700 hover:bg-emerald-800 text-white py-3 md:py-4 px-6 md:px-8 rounded-xl font-semibold text-sm md:text-base transition-all duration-300"
                  >
                    Lanjutkan
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Step 3: Payment Instructions */}
      {currentStep === 3 && (
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-6 md:mb-8">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4">Instruksi Pembayaran</h2>
                <p className="text-sm md:text-base text-gray-600">Silakan lakukan pembayaran sesuai instruksi di bawah ini</p>
              </div>

              {renderPaymentInstructions()}

              <div className="mt-6 md:mt-8">
                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
                  <button
                    onClick={handlePrevStep}
                    className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 md:py-4 px-6 md:px-8 rounded-xl font-semibold text-sm md:text-base transition-all duration-300"
                  >
                    Kembali
                  </button>
                  <button
                    onClick={handleNextStep}
                    className="w-full bg-emerald-700 hover:bg-emerald-800 text-white py-3 md:py-4 px-6 md:px-8 rounded-xl font-semibold text-sm md:text-base transition-all duration-300"
                  >
                    Sudah Transfer
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Step 4: Success */}
      {currentStep === 4 && receipt && (
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
                <div className="text-center">
                  <GambarBenda jenis="syukur" className="mx-auto mb-6 w-72 max-w-full rounded-lg" />
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 md:mb-4">Terima Kasih!</h2>
                  <p className="text-base md:text-lg lg:text-xl text-gray-600 mb-6 md:mb-8 px-2">
                    Donasi Anda sebesar <span className="font-bold text-emerald-700">{formatCurrency(selectedAmount)}</span>
                    {' '}sangat berarti bagi pendidikan para santri GCNI.
                  </p>
                  
                  <div className="bg-gray-50 rounded-xl p-4 md:p-6 mb-6 md:mb-8">
                    <h3 className="font-semibold text-base md:text-lg mb-3 md:mb-4">Detail Donasi</h3>
                    <div className="space-y-2 text-left text-sm md:text-base">
                      <p className="wrap-break-word"><span className="font-medium">Nama:</span> {receipt.donorName}</p>
                      <p className="break-all"><span className="font-medium">Email:</span> {receipt.donorEmail}</p>
                      <p><span className="font-medium">Nominal:</span> {formatCurrency(receipt.amount)}</p>
                      <p><span className="font-medium">Metode:</span> {receipt.paymentMethod}</p>
                      <p className="break-all"><span className="font-medium">No. Bukti:</span> <span className="font-mono text-xs md:text-sm">{receipt.receiptNumber}</span></p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
                    <a
                      href={getWhatsAppLink(`Assalamu'alaikum, saya ${receipt.donorName} sudah donasi ${formatCurrency(receipt.amount)} lewat ${receipt.paymentMethod}. No. bukti: ${receipt.receiptNumber}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={tombolUtama}
                    >
                      Kabari Kami lewat WhatsApp
                    </a>
                    <Link href="/" className="inline-flex min-h-12 items-center justify-center px-4 font-semibold text-emerald-700 underline">Kembali ke Beranda</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Impact Section */}
      <section className="bg-white py-16">
        <Muncul className="container mx-auto max-w-6xl px-4">
          <JudulBagian title="Ke Mana Donasi Disalurkan?" />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {penyaluran.map((item) => (
              <div key={item.foto} className="overflow-hidden rounded-xl bg-white shadow-lg">
                <img src={item.foto} alt={item.alt} width={800} height={640} loading="lazy" className="aspect-5/4 w-full object-cover" />
                <h3 className="p-5 text-lg font-bold text-gray-900">{item.text}</h3>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-gray-600">Foto pembangunan dan ruang kelas adalah ilustrasi.</p>
        </Muncul>
      </section>
    </div>
  );
};

export default Donasi;
