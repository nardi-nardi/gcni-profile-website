import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { getWhatsAppLink } from '../data/contactData';
import { documents, registrationIdPattern, statuses } from '../data/registrationData';
import {
  Alert, DocumentList, FormField, PageShell, Panel, fieldClass, primaryButton, secondaryButton
} from '../components/RegistrationForm';
import { uploadDocument } from '../services/fileService';
import { getRegistrationStatus, reportFixed, resumeRegistration } from '../services/registrationService';

const anyDocument = documents.map((item) => ({ ...item, required: true }));

const formatTime = (timestamp) =>
  timestamp?.toDate?.().toLocaleString('id-ID', { dateStyle: 'long', timeStyle: 'short' });

const FixDocuments = ({ id, onDone }) => {
  const [files, setFiles] = useState({});
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const session = useRef(null);

  const handleUpload = async (type, file) => {
    session.current ??= resumeRegistration(id);
    let token;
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

const StatusPendaftaran = () => {
  const [params, setParams] = useSearchParams();
  const submitted = useLocation().state?.submitted;
  const id = params.get('no') || '';
  const [typed, setTyped] = useState(id);
  const [result, setResult] = useState({ id: '', state: 'idle', data: null });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.title = 'Status Pendaftaran - GCNI School';
  }, []);

  const check = useCallback(async (number) => {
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

  const handleSearch = (e) => {
    e.preventDefault();
    const number = typed.trim().toUpperCase();
    setTyped(number);
    setParams({ no: number }, { replace: true });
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
  const current = result.id === id ? result : { state: 'loading', data: null };
  const info = current.data && (statuses[current.data.status] || { label: current.data.status });

  return (
    <PageShell title={submitted ? 'Pendaftaran terkirim' : 'Status Pendaftaran'} note={submitted ? 'Terima kasih, data calon santri sudah kami terima.' : undefined}>
      {submitted && (
        <Panel className="mb-6">
          <p className="text-gray-600">Nomor pendaftaran</p>
          <p className="my-1 break-words text-2xl font-bold tracking-wide sm:text-3xl">{id}</p>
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
          {!invalid && current.state === 'found' && (
            <>
              <h2 className="text-2xl font-bold text-gray-900">{info.label}</h2>
              <p className="mt-2 text-gray-700">{info.text}</p>
              {current.data.note && (
                <div className="mt-4 rounded-lg bg-yellow-50 px-4 py-3">
                  <p className="font-semibold">Catatan panitia</p>
                  <p className="whitespace-pre-line break-words">{current.data.note}</p>
                </div>
              )}
              <p className="mt-4 text-sm text-gray-600">Diperbarui {formatTime(current.data.updatedAt)}</p>
              {current.data.status === 'perbaikan' && <FixDocuments key={id} id={id} onDone={() => check(id)} />}
            </>
          )}
        </div>
      </Panel>

      <p className="mt-6 text-center text-gray-600">
        Belum mendaftar? <Link to="/pendaftaran/formulir" className="font-semibold text-teal-700 hover:underline">Isi formulir</Link>
      </p>
    </PageShell>
  );
};

export default StatusPendaftaran;
