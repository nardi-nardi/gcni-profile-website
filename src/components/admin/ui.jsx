import { useEffect, useState } from 'react';

const focusRing = 'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2';

const buttonStyles = {
  primary: 'bg-brand text-white hover:bg-brand-dark px-4',
  secondary: 'border border-gray-300 bg-white text-gray-800 hover:bg-gray-100 px-4',
  quiet: 'text-gray-700 hover:bg-gray-100 hover:text-gray-900 px-3',
  danger: 'text-red-700 hover:bg-red-50 px-3',
  dangerSolid: 'bg-red-700 text-white hover:bg-red-800 px-4'
};

export const buttonClass = (variant = 'secondary') =>
  `inline-flex min-h-10 items-center justify-center rounded text-[15px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${focusRing} ${buttonStyles[variant]}`;

export const Button = ({ variant, className = '', type = 'button', ...props }) => (
  <button type={type} className={`${buttonClass(variant)} ${className}`} {...props} />
);

export const inputClass =
  'block w-full rounded border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand';

export const Page = ({ children }) => (
  <main className="mx-auto max-w-5xl px-4 pb-16 pt-6 sm:px-8 sm:pt-10">{children}</main>
);

export const PageHeader = ({ title, note, children }) => (
  <header className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
    <div>
      <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
      {note && <p className="mt-1 text-gray-600">{note}</p>}
    </div>
    {children}
  </header>
);

export const Field = ({ label, hint, optional, htmlFor, children }) => (
  <div>
    <label htmlFor={htmlFor} className="mb-1.5 block font-semibold text-gray-800">
      {label}
      {optional && <span className="font-normal text-gray-500"> (opsional)</span>}
    </label>
    {children}
    {hint && <p className="mt-1.5 text-sm text-gray-600">{hint}</p>}
  </div>
);

export const CheckField = ({ label, hint, ...props }) => (
  <label className="flex cursor-pointer items-start gap-3">
    <input type="checkbox" className="mt-1 h-4 w-4 accent-brand" {...props} />
    <span>
      <span className="font-semibold text-gray-800">{label}</span>
      {hint && <span className="block text-sm text-gray-600">{hint}</span>}
    </span>
  </label>
);

export const FormActions = ({ saving, blocked, submitLabel, onCancel }) => (
  <div className="sticky bottom-0 mt-8 flex gap-3 border-t border-gray-200 bg-gray-50 py-4">
    <Button type="submit" variant="primary" disabled={saving || blocked}>
      {saving ? 'Menyimpan…' : submitLabel}
    </Button>
    <Button onClick={onCancel} disabled={saving}>Batal</Button>
  </div>
);

export const Thumb = ({ src, label = 'Tanpa gambar', className = 'h-16 w-24' }) => {
  const [failedSrc, setFailedSrc] = useState(null);
  const box = `${className} flex-shrink-0 rounded-sm bg-gray-100`;

  if (!src || failedSrc === src) {
    return (
      <div className={`${box} flex items-center justify-center p-1 text-center text-xs text-gray-600`}>
        {src ? 'Gambar gagal dimuat' : label}
      </div>
    );
  }
  return (
    <img src={src} alt="" loading="lazy" className={`${box} object-cover`} onError={() => setFailedSrc(src)} />
  );
};

export const List = ({ children }) => (
  <ul className="divide-y divide-gray-200 rounded-md border border-gray-200 bg-white">{children}</ul>
);

export const ListRow = ({ thumb, title, meta, note, actions }) => (
  <li className="flex flex-col gap-3 px-4 py-4 md:flex-row md:items-center md:gap-6">
    <div className="flex min-w-0 flex-1 items-start gap-4">
      {thumb}
      <div className="min-w-0">
        <h2 className="line-clamp-2 break-words text-base font-semibold leading-snug text-gray-900">{title}</h2>
        {meta && <p className="mt-1 line-clamp-2 text-sm text-gray-600">{meta}</p>}
        {note && <p className="mt-0.5 text-sm font-semibold text-brand">{note}</p>}
      </div>
    </div>
    <div className="-ml-3 flex flex-wrap items-center md:ml-0 md:flex-shrink-0">{actions}</div>
  </li>
);

export const Loading = () => (
  <div role="status" className="rounded-md border border-gray-200 bg-white px-5 py-10 text-gray-600">Memuat data…</div>
);

export const Empty = ({ title, children }) => (
  <div className="rounded-md border border-gray-200 bg-white px-5 py-10">
    <p className="font-semibold text-gray-900">{title}</p>
    {children && <p className="mt-1 text-gray-600">{children}</p>}
  </div>
);

export const LoadError = ({ onRetry }) => (
  <div role="alert" className="rounded-md border border-gray-200 bg-white px-5 py-10">
    <p className="font-semibold text-gray-900">Data gagal dimuat.</p>
    <p className="mb-4 mt-1 text-gray-600">Periksa koneksi internet, lalu coba lagi.</p>
    <Button onClick={onRetry}>Coba lagi</Button>
  </div>
);

export const Toast = ({ toast, onClose }) => {
  useEffect(() => {
    if (!toast || toast.error) return undefined;
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  return (
    <div aria-live="polite" className="fixed inset-x-4 bottom-20 font-admin z-50 sm:left-auto sm:right-6 sm:w-96">
      {toast && (
        <div className={`flex items-start justify-between gap-4 rounded px-4 py-3 text-white ${toast.error ? 'bg-red-800' : 'bg-gray-900'}`}>
          <p className="min-w-0 break-words">{toast.text}</p>
          <button type="button" onClick={onClose} className="font-semibold underline underline-offset-2">Tutup</button>
        </div>
      )}
    </div>
  );
};
