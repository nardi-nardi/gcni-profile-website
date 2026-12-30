'use client';

import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import type { Timestamp } from 'firebase/firestore';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { getWhatsAppLink } from '../data/contactData';
import { documents, registrationIdPattern, statuses } from '../data/registrationData';
import {
  Alert, DocumentList, FormField, PageShell, Panel, fieldClass, primaryButton, secondaryButton
} from '../components/RegistrationForm';
import { uploadDocument } from '../services/fileService';
import { getRegistrationStatus, reportFixed, resumeRegistration } from '../services/registrationService';
import type { RegistrationProgress, UploadedFile } from '../types';

const anyDocument = documents.map((item) => ({ ...item, required: undefined }));

const formatTime = (timestamp: Timestamp | null) =>
  timestamp?.toDate().toLocaleString('id-ID', { dateStyle: 'long', timeStyle: 'short' });

export const FixDocuments = ({ id, onDone }: { id: string; onDone: () => Promise<void> }) => {
  const [files, setFiles] = useState<Record<string, UploadedFile>>({});
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const session = useRef<Promise<{ token: string }> | null>(null);

  const handleUpload = async (type: string, file: File) => {
    session.current ??= resumeRegistration(id);
    let token: string;
    try {
      ({ token } = await session.current);
    } catch (err) {
      session.current = null;
      throw err;
    }
    const uploaded = await uploadDocument(id, token, type, file);
    setFiles((prev) => ({ ...prev, [type]: uploaded }));
  };

  const handleSend = async () => {
    setError('');
    setSending(true);
    try {
      await reportFixed(id);
      await onDone();
    } catch (err) {
      console.error('Error reporting fixed documents:', err);
      setError('Perbaikan gagal dikirim. Coba lagi.');
      setSending(false);
    }
  };

  return (
    <div className="mt-6">
      <h3 className="mb-1 text-lg font-bold">Upload berkas yang diminta</h3>
      <p className="mb-4 text-gray-600">Cukup berkas yang disebut di catatan. Berkas lain tetap tersimpan.</p>
      <DocumentList items={anyDocument} files={files} onUpload={handleUpload} />
      {error && <div className="mt-4"><Alert>{error}</Alert></div>}
      <button type="button" onClick={handleSend} disabled={sending || Object.keys(files).length === 0} className={`${primaryButton} mt-6 w-full sm:w-auto`}>
        {sending ? 'Mengirim…' : 'Kirim perbaikan'}
      </button>
    </div>
  );
};

interface Result {
  id: string;
  state: 'idle' | 'loading' | 'found' | 'missing' | 'error';
  data: RegistrationProgress | null;
}

const StatusPendaftaran = () => {
  const params = useSearchParams();
  const submitted = params.has('baru');
  const id = params.get('no') || '';
  const [typed, setTyped] = useState(id);
  const [result, setResult] = useState<Result>({ id: '', state: 'idle', data: null });
  const [copied, setCopied] = useState(false);

  const check = useCallback(async (number: string) => {
    try {
      const data = await getRegistrationStatus(number);
      setResult({ id: number, state: data ? 'found' : 'missing', data });
    } catch (error) {
      console.error('Error checking status:', error);
      setResult({ id: number, state: 'error', data: null });
    }
  }, []);

  useEffect(() => {
    if (registrationIdPattern.test(id)) check(id);
  }, [id, check]);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const number = typed.trim().toUpperCase();
    setTyped(number);
    window.history.replaceState(null, '', `?no=${encodeURIComponent(number)}`);
    if (number === id && registrationIdPattern.test(number)) check(number);
  };

  const copyNumber = async () => {
    try {
      await navigator.clipboard.writeText(id);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const invalid = id && !registrationIdPattern.test(id);
  const current: Result = result.id === id ? result : { id, state: 'loading', data: null };
  const info = current.data && statuses[current.data.status];

  return (
    <PageShell title={submitted ? 'Pendaftaran terkirim' : 'Status Pendaftaran'} note={submitted ? 'Terima kasih, data calon santri sudah kami terima.' : undefined}>
      {submitted && (
        <Panel className="mb-6">
          <p className="text-gray-600">Nomor pendaftaran</p>
          <p className="my-1 wrap-break-word text-2xl font-bold tracking-wide sm:text-3xl">{id}</p>
          <p className="text-gray-600">Simpan nomor ini. Tanpa nomor ini status pendaftaran tidak bisa dicek.</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={copyNumber} className={primaryButton}>{copied ? 'Nomor tersalin' : 'Salin nomor'}</button>
            <a
              href={getWhatsAppLink(`Assalamu'alaikum, saya sudah mengirim pendaftaran santri baru dengan nomor ${id}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryButton}
            >
              Kabari panitia lewat WhatsApp
            </a>
          </div>
        </Panel>
      )}

      <Panel>
        {!submitted && (
          <form onSubmit={handleSearch} className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="flex-1">
              <FormField label="Nomor pendaftaran" name="nomor">
                <input
                  id="nomor"
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  placeholder="GCNI-27-ABCDE-FGHJK"
                  autoComplete="off"
                  autoCapitalize="characters"
                  className={fieldClass}
                  required
                />
              </FormField>
            </div>
            <button type="submit" className={primaryButton}>Cek status</button>
          </form>
        )}

        <div aria-live="polite" className={!submitted && id ? 'mt-6 border-t border-gray-200 pt-6' : ''}>
          {invalid && <p className="font-semibold text-red-700">Format nomor belum benar. Contoh: GCNI-27-ABCDE-FGHJK.</p>}
          {id && !invalid && current.state === 'loading' && <p className="late-loader text-gray-600">Memeriksa…</p>}
          {!invalid && current.state === 'missing' && (
            <p className="font-semibold text-red-700">Nomor ini tidak ditemukan. Periksa lagi penulisannya.</p>
          )}
          {!invalid && current.state === 'error' && (
            <p className="font-semibold text-red-700">Status gagal dimuat. Periksa koneksi internet, lalu coba lagi.</p>
          )}
          {!invalid && current.data && info && (
            <>
              <h2 className="text-2xl font-bold text-gray-900">{info.label}</h2>
              <p className="mt-2 text-gray-700">{info.text}</p>
              {current.data.note && (
                <div className="mt-4 rounded-lg bg-yellow-50 px-4 py-3">
                  <p className="font-semibold">Catatan panitia</p>
                  <p className="whitespace-pre-line wrap-break-word">{current.data.note}</p>
                </div>
              )}
              <p className="mt-4 text-sm text-gray-600">Diperbarui {formatTime(current.data.updatedAt)}</p>
              {current.data.status === 'perbaikan' && <FixDocuments key={id} id={id} onDone={() => check(id)} />}
            </>
          )}
        </div>
      </Panel>

      <p className="mt-6 text-center text-gray-600">
        Belum mendaftar? <Link href="/pendaftaran/formulir" className="font-semibold text-emerald-700 hover:underline">Isi formulir</Link>
      </p>
    </PageShell>
  );
};

export default StatusPendaftaran;
