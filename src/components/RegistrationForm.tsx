'use client';

import { useRef, useState, type ReactNode } from 'react';
import type { RegistrationDocument } from '../data/registrationData';
import { DOCUMENT_ACCEPT, formatSize } from '../services/fileService';
import type { UploadedFile } from '../types';
import { errorMessage } from '../utils/errorMessage';

// Bagian-bagian yang dipakai bersama oleh halaman formulir dan halaman status

export const fieldClass =
  'block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 placeholder:text-gray-400 focus:border-emerald-600 focus:outline-hidden focus:ring-2 focus:ring-emerald-600/30';

export const primaryButton =
  'inline-flex min-h-12 items-center justify-center rounded-lg bg-emerald-700 px-6 py-3 text-center font-semibold text-white transition-colors hover:bg-emerald-800 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50';

export const secondaryButton =
  'inline-flex min-h-12 items-center justify-center rounded-lg border border-gray-300 bg-white px-6 py-3 text-center font-semibold text-gray-800 transition-colors hover:bg-gray-100 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50';

export const PageShell = ({ title, note, children }: { title: string; note?: string; children: ReactNode }) => (
  <div className="min-h-screen bg-gray-50">
    <section data-hero className="bg-linear-to-b from-[#075343] to-[#1b8063] pb-10 pt-28 text-white">
      <div className="mx-auto max-w-3xl px-4">
        <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
        {note && <p className="mt-2 text-lg text-emerald-50">{note}</p>}
      </div>
    </section>
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-10">{children}</div>
  </div>
);

export const Panel = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`rounded-xl border border-gray-200 bg-white p-5 sm:p-8 ${className}`}>{children}</div>
);

export const Alert = ({ children }: { children: ReactNode }) => (
  <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-800">{children}</p>
);

/** Tanda kolom wajib. Pembaca layar sudah mendapatnya dari atribut `required` pada isiannya. */
export const Wajib = () => <span aria-hidden="true" title="Wajib diisi" className="text-red-600"> *</span>;

export const KetWajib = () => (
  <p className="text-sm text-gray-600"><span className="font-semibold text-red-600">*</span> wajib diisi</p>
);

interface FormFieldProps {
  label: string;
  name: string;
  optional?: boolean;
  hint?: string;
  wide?: boolean;
  children: ReactNode;
}

export const FormField = ({ label, name, optional, hint, wide, children }: FormFieldProps) => (
  <div className={wide ? 'sm:col-span-2' : ''}>
    <label htmlFor={name} className="mb-1.5 block font-semibold text-gray-800">
      {label}
      {optional ? <span className="font-normal text-gray-500"> (opsional)</span> : <Wajib />}
    </label>
    {children}
    {hint && <p className="mt-1.5 text-sm text-gray-600">{hint}</p>}
  </div>
);

type UploadHandler = (type: string, file: File) => Promise<void>;

interface DocumentRowProps {
  item: RegistrationDocument;
  file?: UploadedFile;
  onUpload: UploadHandler;
}

const DocumentRow = ({ item, file, onUpload }: DocumentRowProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const upload = async (selected?: File) => {
    if (!selected) return;
    setError('');
    setUploading(true);
    try {
      await onUpload(item.key, selected);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setUploading(false);
    }
  };

  return (
    <li className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <div className="min-w-0">
        <p className="font-semibold text-gray-900">
          {item.label}
          {item.required && <Wajib />}
          {item.required === false && <span className="font-normal text-gray-500"> (opsional)</span>}
        </p>
        {file ? (
          <p className="wrap-break-word text-sm font-semibold text-emerald-700">
            Sudah masuk: {file.name}, {formatSize(file.size)}
          </p>
        ) : (
          <p className="text-sm text-gray-600">{item.hint}</p>
        )}
        {error && <p role="alert" className="mt-1 text-sm font-semibold text-red-700">{error}</p>}
      </div>
      <button
        type="button"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
        aria-label={`${file ? 'Ganti' : 'Upload'} ${item.label}`}
        className={`${secondaryButton} shrink-0 sm:w-40`}
      >
        {uploading ? 'Mengunggah…' : file ? 'Ganti' : 'Upload'}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept={DOCUMENT_ACCEPT}
        aria-label={`Pilih file ${item.label}`}
        className="hidden"
        onChange={(e) => { upload(e.target.files?.[0]); e.target.value = ''; }}
      />
    </li>
  );
};

interface DocumentListProps {
  items: RegistrationDocument[];
  files: Record<string, UploadedFile>;
  onUpload: UploadHandler;
}

export const DocumentList = ({ items, files, onUpload }: DocumentListProps) => (
  <ul className="divide-y divide-gray-200 border-y border-gray-200">
    {items.map((item) => <DocumentRow key={item.key} item={item} file={files[item.key]} onUpload={onUpload} />)}
  </ul>
);
