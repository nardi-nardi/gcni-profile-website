'use client';

import { useEffect, useRef, useState, type ChangeEvent, type ComponentProps, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getWhatsAppLink } from '../data/contactData';
import {
  classOptions, defaultAcademicYear, documentsFor, normalizePhone, quranOptions
} from '../data/registrationData';
import {
  Alert, DocumentList, FormField, PageShell, Panel, fieldClass, primaryButton, secondaryButton
} from '../components/RegistrationForm';
import { useData } from '../services/dataStore';
import { uploadDocument } from '../services/fileService';
import { startRegistration, submitRegistration } from '../services/registrationService';
import type { RegistrationValues, UploadedFile } from '../types';

type FieldName = keyof RegistrationValues;

interface Session {
  id: string;
  token: string;
  startedAt: number;
}

interface Draft {
  step: number;
  values: RegistrationValues;
  files: Record<string, UploadedFile>;
  session: Session | null;
}

const steps = [
  { label: 'Calon santri', heading: 'Data calon santri' },
  { label: 'Orang tua', heading: 'Data orang tua' },
  { label: 'Berkas', heading: 'Upload berkas' },
  { label: 'Periksa', heading: 'Periksa lagi sebelum dikirim' }
];

const emptyValues: RegistrationValues = {
  jenjang: '', kelas: '', namaLengkap: '', jenisKelamin: '', tempatLahir: '', tanggalLahir: '', nisn: '',
  asalSekolah: '', alamat: '', bacaanQuran: '', hafalan: '',
  namaAyah: '', pekerjaanAyah: '', namaIbu: '', pekerjaanIbu: '', namaWali: '', whatsapp: '', email: '', catatan: ''
};

const joined = (...parts: string[]) => parts.filter(Boolean).join(', ');

const summary: [string, number, [string, (values: RegistrationValues) => string][]][] = [
  ['Calon santri', 0, [
    ['Jenjang', (v) => `${v.jenjang} kelas ${v.kelas}`],
    ['Nama lengkap', (v) => v.namaLengkap],
    ['Jenis kelamin', (v) => v.jenisKelamin],
    ['Tempat, tanggal lahir', (v) => joined(v.tempatLahir, v.tanggalLahir && new Date(v.tanggalLahir).toLocaleDateString('id-ID', { dateStyle: 'long' }))],
    ['NISN', (v) => v.nisn],
    ['Asal sekolah', (v) => v.asalSekolah],
    ['Alamat', (v) => v.alamat],
    ['Bacaan Al-Qur’an', (v) => v.bacaanQuran],
    ['Hafalan', (v) => v.hafalan]
  ]],
  ['Orang tua', 1, [
    ['Ayah', (v) => joined(v.namaAyah, v.pekerjaanAyah)],
    ['Ibu', (v) => joined(v.namaIbu, v.pekerjaanIbu)],
    ['Wali', (v) => v.namaWali],
    ['WhatsApp', (v) => v.whatsapp],
    ['Email', (v) => v.email],
    ['Catatan', (v) => v.catatan]
  ]]
];

// Isian disimpan di tab ini saja dan hilang saat tab ditutup, jadi aman di perangkat pinjaman
const DRAFT_KEY = 'gcni-pendaftaran';
const TOKEN_LIFETIME = 11 * 60 * 60 * 1000;

const readDraft = (): Draft => {
  try {
    const draft: Partial<Draft> = JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? '{}');
    const session = draft.session && Date.now() - draft.session.startedAt < TOKEN_LIFETIME ? draft.session : null;
    return {
      step: session ? draft.step || 0 : Math.min(draft.step || 0, 2),
      values: { ...emptyValues, ...draft.values },
      files: session ? draft.files || {} : {},
      session
    };
  } catch {
    return { step: 0, values: emptyValues, files: {}, session: null };
  }
};

const saveDraft = (draft: Draft) => {
  try {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // Penyimpanan browser dimatikan: formulir tetap jalan tanpa draf
  }
};

const today = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD

const pairs = (options: string[]) => options.map((option) => <option key={option}>{option}</option>);

const FormulirPendaftaran = () => {
  const router = useRouter();
  const { status, data: settings = {}, retry } = useData('settings');
  const [draft] = useState(readDraft);
  const [step, setStep] = useState(draft.step);
  const [values, setValues] = useState(draft.values);
  const [files, setFiles] = useState(draft.files);
  const [session, setSession] = useState(draft.session);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const starting = useRef<Promise<Session> | null>(null);
  const sent = useRef(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const year = settings.tahunAjaran || defaultAcademicYear();
  const documents = documentsFor({ kelas: values.kelas, needsPayment: Boolean(settings.rekening) });

  useEffect(() => {
    if (!sent.current) saveDraft({ step, values, files, session });
  }, [step, values, files, session]);

  const goTo = (target: number) => {
    setError('');
    setStep(target);
    window.scrollTo({ top: 0, behavior: 'instant' });
    requestAnimationFrame(() => headingRef.current?.focus({ preventScroll: true }));
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value, ...(name === 'jenjang' && { kelas: '' }) }));
  };

  // Nomor pendaftaran baru diminta saat berkas pertama diupload.
  // Janji yang sama dipakai bersama supaya dua upload sekaligus tidak membuat dua nomor.
  const getSession = () => {
    if (session) return Promise.resolve(session);
    starting.current ??= startRegistration().then(
      ({ id, token }) => {
        const created = { id, token, startedAt: Date.now() };
        setSession(created);
        return created;
      },
      (err) => {
        starting.current = null;
        throw err;
      }
    );
    return starting.current;
  };

  const handleUpload = async (type: string, file: File) => {
    const { id, token } = await getSession();
    const uploaded = await uploadDocument(id, token, type, file);
    setFiles((prev) => ({ ...prev, [type]: uploaded }));
  };

  const missingDocuments = () => documents.filter((item) => item.required && !files[item.key]).map((item) => item.label);

  const handleNext = (e: FormEvent) => {
    e.preventDefault();
    if (step === 1 && !normalizePhone(values.whatsapp)) {
      setError('Nomor WhatsApp belum benar. Contoh: 0812 3456 7890.');
      return;
    }
    if (step === 2 && missingDocuments().length > 0) {
      setError(`Berkas ini belum diupload: ${missingDocuments().join(', ')}.`);
      return;
    }
    goTo(step + 1);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const whatsapp = normalizePhone(values.whatsapp);
    if (!whatsapp) {
      goTo(1);
      return;
    }
    if (!session || missingDocuments().length > 0) {
      goTo(2);
      setError(`Berkas ini belum diupload: ${missingDocuments().join(', ')}.`);
      return;
    }
    setError('');
    setSending(true);
    try {
      const trimmed = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value.trim()])) as unknown as RegistrationValues;
      await submitRegistration(session.id, {
        ...trimmed,
        whatsapp,
        tahunAjaran: year,
        persetujuan: true
      });
      sent.current = true;
      sessionStorage.removeItem(DRAFT_KEY);
      router.replace(`/pendaftaran/status?no=${session.id}&baru=1`);
    } catch (err) {
      console.error('Error submitting registration:', err);
      setError('Pendaftaran gagal dikirim. Isianmu masih tersimpan, coba kirim lagi.');
      setSending(false);
    }
  };

  const input = (name: FieldName, props?: ComponentProps<'input'>) => (
    <input id={name} name={name} value={values[name]} onChange={handleChange} maxLength={100} className={fieldClass} {...props} />
  );
  const select = (name: FieldName, options: string[], props?: ComponentProps<'select'>) => (
    <select id={name} name={name} value={values[name]} onChange={handleChange} className={fieldClass} required {...props}>
      <option value="" disabled>Pilih</option>
      {pairs(options)}
    </select>
  );

  if (status === 'loading') {
    return <PageShell title="Formulir Pendaftaran"><Panel className="late-loader">Memuat formulir…</Panel></PageShell>;
  }

  if (status === 'error') {
    return (
      <PageShell title="Formulir Pendaftaran">
        <Panel>
          <p className="mb-4 font-semibold">Formulir gagal dimuat. Periksa koneksi internet.</p>
          <button type="button" onClick={retry} className={primaryButton}>Coba lagi</button>
        </Panel>
      </PageShell>
    );
  }

  if (!settings.isOpen) {
    return (
      <PageShell title="Formulir Pendaftaran">
        <Panel>
          <h2 className="text-xl font-bold">Pendaftaran sedang ditutup</h2>
          <p className="mb-6 mt-2 text-gray-600">Hubungi kami untuk menanyakan jadwal pembukaan berikutnya.</p>
          <a href={getWhatsAppLink('Halo, kapan pendaftaran santri baru dibuka?')} target="_blank" rel="noopener noreferrer" className={primaryButton}>
            Tanya lewat WhatsApp
          </a>
        </Panel>
      </PageShell>
    );
  }

  const editButton = (target: number, label: string) => (
    <button type="button" onClick={() => goTo(target)} aria-label={`Ubah ${label}`} className="min-h-11 rounded-sm px-3 font-semibold text-emerald-700 hover:underline focus:outline-hidden focus-visible:ring-2 focus-visible:ring-emerald-600">
      Ubah
    </button>
  );

  return (
    <PageShell title="Formulir Pendaftaran" note={`Santri baru tahun ajaran ${year}`}>
      <ol className="mb-6 grid grid-cols-4 gap-2" aria-label="Langkah pendaftaran">
        {steps.map(({ label }, index) => (
          <li
            key={label}
            aria-current={index === step ? 'step' : undefined}
            className={`border-t-4 pt-2 text-xs sm:text-sm ${index <= step ? 'border-emerald-600 text-emerald-800' : 'border-gray-300 text-gray-600'} ${index === step ? 'font-bold' : ''}`}
          >
            {index + 1}. {label}
          </li>
        ))}
      </ol>

      <Panel>
        <form onSubmit={step === 3 ? handleSubmit : handleNext}>
          <h2 ref={headingRef} tabIndex={-1} className="mb-6 text-2xl font-bold text-gray-900 focus:outline-hidden">
            {steps[step].heading}
          </h2>

          {step === 0 && (
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField label="Jenjang" name="jenjang">{select('jenjang', ['SMP', 'SMA'])}</FormField>
              <FormField label="Masuk kelas" name="kelas">
                {select('kelas', classOptions[values.jenjang] || [], { disabled: !values.jenjang })}
              </FormField>
              <FormField label="Nama lengkap" name="namaLengkap" hint="Sesuai akta kelahiran." wide>{input('namaLengkap', { required: true })}</FormField>
              <FormField label="Jenis kelamin" name="jenisKelamin">{select('jenisKelamin', ['Laki-laki', 'Perempuan'])}</FormField>
              <FormField label="NISN" name="nisn" optional hint="10 angka, ada di rapor.">
                {input('nisn', { inputMode: 'numeric', pattern: '[0-9]{10}', maxLength: 10, title: 'NISN terdiri dari 10 angka' })}
              </FormField>
              <FormField label="Tempat lahir" name="tempatLahir">{input('tempatLahir', { required: true, maxLength: 60 })}</FormField>
              <FormField label="Tanggal lahir" name="tanggalLahir">{input('tanggalLahir', { type: 'date', required: true, min: '1995-01-01', max: today() })}</FormField>
              <FormField label="Asal sekolah" name="asalSekolah" wide>{input('asalSekolah', { required: true, maxLength: 120 })}</FormField>
              <FormField label="Alamat rumah" name="alamat" wide>
                <textarea id="alamat" name="alamat" rows={3} value={values.alamat} onChange={handleChange} maxLength={400} className={fieldClass} required />
              </FormField>
              <FormField label="Bacaan Al-Qur’an" name="bacaanQuran">{select('bacaanQuran', quranOptions)}</FormField>
              <FormField label="Hafalan" name="hafalan" optional>{input('hafalan', { placeholder: 'Contoh: 2 juz', maxLength: 60 })}</FormField>
            </div>
          )}

          {step === 1 && (
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField label="Nama ayah" name="namaAyah">{input('namaAyah', { required: true })}</FormField>
              <FormField label="Pekerjaan ayah" name="pekerjaanAyah" optional>{input('pekerjaanAyah', { maxLength: 60 })}</FormField>
              <FormField label="Nama ibu" name="namaIbu">{input('namaIbu', { required: true })}</FormField>
              <FormField label="Pekerjaan ibu" name="pekerjaanIbu" optional>{input('pekerjaanIbu', { maxLength: 60 })}</FormField>
              <FormField label="Nama wali" name="namaWali" optional hint="Diisi kalau santri tinggal dengan wali." wide>{input('namaWali')}</FormField>
              <FormField label="Nomor WhatsApp" name="whatsapp" hint="Jadwal tes dan hasilnya dikirim ke nomor ini.">
                {input('whatsapp', { type: 'tel', autoComplete: 'tel', required: true, maxLength: 20, placeholder: '0812 3456 7890' })}
              </FormField>
              <FormField label="Email" name="email" optional>{input('email', { type: 'email', autoComplete: 'email', maxLength: 200, pattern: '[^@\\s]+@[^@\\s]+\\.[^@\\s]+', title: 'Contoh: nama@gmail.com' })}</FormField>
              <FormField label="Catatan untuk panitia" name="catatan" optional wide>
                <textarea id="catatan" name="catatan" rows={3} value={values.catatan} onChange={handleChange} maxLength={1000} className={fieldClass} />
              </FormField>
            </div>
          )}

          {step === 2 && (
            <>
              <p className="mb-5 text-gray-600">Foto dari HP boleh, asal tulisannya terbaca. Bisa JPG, PNG, atau PDF, paling besar 5 MB.</p>
              <div className="mb-5 rounded-lg bg-emerald-50 px-4 py-4 text-emerald-950">
                <p className="font-semibold">Biaya pendaftaran {settings.biaya || 'Rp 100.000'}</p>
                {settings.rekening
                  ? <p className="mt-1 whitespace-pre-line wrap-break-word">{`Transfer ke:\n${settings.rekening}`}</p>
                  : <p className="mt-1">Panitia akan mengirim nomor rekening lewat WhatsApp. Bukti pembayaran boleh menyusul.</p>}
              </div>
              <DocumentList items={documents.map((item) => ({ ...item, required: Boolean(item.required) }))} files={files} onUpload={handleUpload} />
            </>
          )}

          {step === 3 && (
            <div className="space-y-8">
              {summary.map(([heading, target, rows]) => (
                <section key={heading}>
                  <div className="mb-1 flex items-center justify-between">
                    <h3 className="text-lg font-bold">{heading}</h3>
                    {editButton(target, heading)}
                  </div>
                  <dl className="divide-y divide-gray-200 border-y border-gray-200">
                    {rows.map(([label, read]) => read(values) && (
                      <div key={label} className="grid gap-x-4 py-2.5 sm:grid-cols-[12rem_minmax(0,1fr)]">
                        <dt className="text-gray-600">{label}</dt>
                        <dd className="whitespace-pre-line wrap-break-word font-medium">{read(values)}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ))}
              <section>
                <div className="mb-1 flex items-center justify-between">
                  <h3 className="text-lg font-bold">Berkas</h3>
                  {editButton(2, 'berkas')}
                </div>
                <p>{documents.filter((item) => files[item.key]).map((item) => item.label).join(', ')}</p>
              </section>
              <label className="flex cursor-pointer items-start gap-3 rounded-lg bg-gray-50 p-4">
                <input type="checkbox" required className="mt-1 h-5 w-5 shrink-0 accent-emerald-600" />
                <span>
                  Saya orang tua atau wali calon santri. Data di atas benar, dan saya mengizinkan GCNI menyimpan data serta berkas ini untuk keperluan pendaftaran.
                </span>
              </label>
            </div>
          )}

          {error && <div className="mt-6"><Alert>{error}</Alert></div>}

          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
            {step > 0
              ? <button type="button" onClick={() => goTo(step - 1)} disabled={sending} className={secondaryButton}>Kembali</button>
              : <Link href="/pendaftaran" className={secondaryButton}>Lihat syarat dan biaya</Link>}
            <button type="submit" disabled={sending} className={primaryButton}>
              {step < 3 && 'Lanjut'}
              {step === 3 && (sending ? 'Mengirim…' : 'Kirim pendaftaran')}
            </button>
          </div>
        </form>
      </Panel>

      <p className="mt-6 text-center text-gray-600">
        Sudah pernah mendaftar? <Link href="/pendaftaran/status" className="font-semibold text-emerald-700 hover:underline">Cek status</Link>
      </p>
    </PageShell>
  );
};

export default FormulirPendaftaran;
