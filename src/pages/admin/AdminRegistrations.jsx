import { useEffect, useRef, useState } from 'react';
import { useAdminUI } from '../../components/admin/useAdminUI';
import {
  Button, CheckField, Empty, Field, FormActions, LoadError, Loading, Page, PageHeader, buttonClass, inputClass
} from '../../components/admin/ui';
import {
  adminStatuses, defaultAcademicYear, documentLabel, documentsFor, needsReview, statusLabel
} from '../../data/registrationData';
import { useData } from '../../services/dataStore';
import { formatSize } from '../../services/fileService';
import {
  deleteRegistration, getFileBlob, getFiles, saveSettings, updateRegistrationStatus
} from '../../services/registrationService';

const filters = [
  { value: 'review', label: 'Perlu diperiksa', match: (item) => needsReview(item.status) },
  { value: 'process', label: 'Diproses', match: (item) => ['perbaikan', 'diverifikasi'].includes(item.status) },
  { value: 'accepted', label: 'Diterima', match: (item) => ['diterima', 'daftar_ulang'].includes(item.status) },
  { value: 'rejected', label: 'Ditolak', match: (item) => item.status === 'ditolak' },
  { value: 'all', label: 'Semua', match: () => true }
];

const fields = [
  ['Jenjang', 'jenjang'], ['Kelas', 'kelas'], ['Nama lengkap', 'namaLengkap'], ['Jenis kelamin', 'jenisKelamin'],
  ['Tempat lahir', 'tempatLahir'], ['Tanggal lahir', 'tanggalLahir'], ['NISN', 'nisn'], ['Asal sekolah', 'asalSekolah'],
  ['Alamat', 'alamat'], ['Bacaan Al-Qur’an', 'bacaanQuran'], ['Hafalan', 'hafalan'],
  ['Nama ayah', 'namaAyah'], ['Pekerjaan ayah', 'pekerjaanAyah'], ['Nama ibu', 'namaIbu'], ['Pekerjaan ibu', 'pekerjaanIbu'],
  ['Nama wali', 'namaWali'], ['WhatsApp', 'whatsapp'], ['Email', 'email'], ['Catatan pendaftar', 'catatan']
];

const formatDate = (timestamp) =>
  timestamp?.toDate?.().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) || '';

const downloadBlob = (blob, name) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

// Tanda petik di depan mencegah Excel menjalankan isian yang diawali = + - @ sebagai rumus
const csvCell = (value) => {
  const text = String(value ?? '');
  return `"${(/^[=+\-@\t\r]/.test(text) ? `'${text}` : text).replace(/"/g, '""')}"`;
};
// Excel membuang nol di depan dan membulatkan angka panjang, jadi nomor ditulis sebagai teks
const csvNumber = (value) => (/^\d+$/.test(value || '') ? `"=""${value}"""` : csvCell(value));

const exportCsv = (items) => {
  const header = ['Nomor', 'Tanggal daftar', 'Tahun ajaran', 'Status', 'Catatan panitia', ...fields.map(([label]) => label)];
  const rows = items.map((item) => [
    ...[item.id, formatDate(item.createdAt), item.tahunAjaran, statusLabel(item.status), item.note].map(csvCell),
    ...fields.map(([, key]) => (['nisn', 'whatsapp'].includes(key) ? csvNumber : csvCell)(item[key]))
  ]);
  const text = [header.map(csvCell), ...rows].map((row) => row.join(';')).join('\r\n');
  downloadBlob(new Blob(['\ufeff', text], { type: 'text/csv' }), 'pendaftar-gcni.csv');
};

const FileViewer = ({ file, onClose }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!dialogRef.current.open) dialogRef.current.showModal();
  }, []);

  const handleClose = () => {
    URL.revokeObjectURL(file.url);
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={file.label}
      onClose={handleClose}
      className="admin-dialog m-auto h-[90vh] w-[calc(100%-2rem)] max-w-4xl flex-col overflow-hidden rounded bg-white font-admin text-gray-900 open:flex"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 px-4 py-3">
        <h2 className="text-lg font-bold">{file.label}</h2>
        <div className="flex gap-2">
          <a href={file.url} download={file.name} className={buttonClass('secondary')}>Unduh</a>
          <Button onClick={() => dialogRef.current.close()}>Tutup</Button>
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-auto bg-gray-100">
        {file.isPdf
          ? <iframe src={file.url} title={file.label} className="h-full w-full" />
          : <img src={file.url} alt={file.label} className="mx-auto" />}
      </div>
    </dialog>
  );
};

const Documents = ({ registration, needsPayment }) => {
  const { notify } = useAdminUI();
  const [state, setState] = useState({ status: 'loading', files: [] });
  const [opening, setOpening] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const { id } = registration;

  useEffect(() => {
    let active = true;
    getFiles(id).then(
      (files) => active && setState({ status: 'ready', files }),
      (error) => active && setState({ status: 'error', files: [], message: error.message })
    );
    return () => { active = false; };
  }, [id, attempt]);

  const retry = () => {
    setState({ status: 'loading', files: [] });
    setAttempt((count) => count + 1);
  };

  const open = async (file) => {
    setOpening(file.type);
    try {
      const blob = await getFileBlob(id, file.type);
      const extension = blob.type.split('/')[1].replace('jpeg', 'jpg');
      setViewing({
        url: URL.createObjectURL(blob),
        label: documentLabel(file.type),
        name: `${registration.namaLengkap} - ${documentLabel(file.type)}.${extension}`,
        isPdf: extension === 'pdf'
      });
    } catch (error) {
      notify(`Berkas gagal dibuka. ${error.message}`, true);
    } finally {
      setOpening(null);
    }
  };

  if (state.status === 'loading') return <p className="px-4 py-4 text-gray-600">Memuat berkas…</p>;
  if (state.status === 'error') {
    return (
      <div className="px-4 py-4">
        <p role="alert" className="mb-3">Berkas gagal dimuat. {state.message}</p>
        <Button onClick={retry}>Coba lagi</Button>
      </div>
    );
  }

  const expected = documentsFor({ kelas: registration.kelas, needsPayment });
  const extra = state.files.filter((file) => !expected.some((item) => item.key === file.type));
  const rows = [...expected, ...extra.map((file) => ({ key: file.type, label: documentLabel(file.type) }))];

  return (
    <>
      <ul className="divide-y divide-gray-200">
        {rows.map((item) => {
          const file = state.files.find((entry) => entry.type === item.key);
          return (
            <li key={item.key} className="flex min-h-14 items-center justify-between gap-3 px-4 py-2">
              <div className="min-w-0">
                <p className={file ? 'font-semibold' : 'text-gray-600'}>{item.label}</p>
                {file && (
                  <p className="text-sm text-gray-600">
                    {formatSize(file.size)}, {new Date(file.uploadedAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                  </p>
                )}
              </div>
              {file ? (
                <Button disabled={opening !== null} onClick={() => open(file)} aria-label={`Lihat ${item.label}`}>
                  {opening === item.key ? 'Membuka…' : 'Lihat'}
                </Button>
              ) : (
                <span className={`flex-shrink-0 text-sm ${item.required ? 'font-semibold text-red-700' : 'text-gray-600'}`}>
                  {item.required ? 'Belum ada' : 'Tidak dikirim'}
                </span>
              )}
            </li>
          );
        })}
      </ul>
      {viewing && <FileViewer file={viewing} onClose={() => setViewing(null)} />}
    </>
  );
};

const Detail = ({ registration, needsPayment, onBack, onChanged }) => {
  const { notify, confirm } = useAdminUI();
  const [status, setStatus] = useState(registration.status);
  const [note, setNote] = useState(registration.note);
  const [saving, setSaving] = useState(false);
  const { id, namaLengkap } = registration;

  const handleSave = async (e) => {
    e.preventDefault();
    if (status === 'perbaikan' && !note.trim()) {
      notify('Tulis berkas mana yang perlu diperbaiki.', true);
      return;
    }
    setSaving(true);
    try {
      await updateRegistrationStatus(id, status, note.trim());
      notify('Status disimpan.');
      await onChanged();
    } catch (error) {
      notify(`Status gagal disimpan. ${error.message}`, true);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    const yes = await confirm({
      title: 'Hapus pendaftar ini?',
      body: `Data dan semua berkas ${namaLengkap} dihapus permanen.`,
      action: 'Hapus pendaftar',
      danger: true
    });
    if (!yes) return;
    try {
      await deleteRegistration(id);
      notify('Pendaftar dihapus.');
      onBack();
      onChanged();
    } catch (error) {
      notify(`Pendaftar gagal dihapus. ${error.message}`, true);
    }
  };

  const message = [
    `Assalamu'alaikum, Bapak/Ibu orang tua ${namaLengkap}.`,
    `Status pendaftaran di GCNI: ${statusLabel(registration.status)}.`,
    registration.note,
    `Cek status: ${window.location.origin}/pendaftaran/status?no=${id}`
  ].filter(Boolean).join('\n\n');

  return (
    <Page>
      <Button variant="quiet" className="-ml-3 mb-3" onClick={onBack}>Kembali ke daftar</Button>
      <PageHeader title={namaLengkap} note={`${registration.jenjang} kelas ${registration.kelas}, daftar ${formatDate(registration.createdAt)}`}>
        <a href={`https://wa.me/${registration.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className={buttonClass('secondary')}>
          Kabari lewat WhatsApp
        </a>
      </PageHeader>

      <div className="grid items-start gap-6 lg:grid-cols-[22rem_minmax(0,1fr)]">
        <div className="space-y-6">
          <form onSubmit={handleSave} className="space-y-4 rounded-md border border-gray-200 bg-white p-4">
            <Field label="Status" htmlFor="status">
              <select id="status" value={status} onChange={(e) => setStatus(e.target.value)} className={inputClass}>
                {registration.status === 'dikirim_ulang' && <option value="dikirim_ulang">{statusLabel('dikirim_ulang')}</option>}
                {adminStatuses.map((value) => <option key={value} value={value}>{statusLabel(value)}</option>)}
              </select>
            </Field>
            <Field label="Catatan untuk pendaftar" optional={status !== 'perbaikan'} htmlFor="note" hint="Terlihat di halaman cek status.">
              <textarea id="note" rows="3" maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} className={inputClass} />
            </Field>
            <Button type="submit" variant="primary" disabled={saving || (status === registration.status && note.trim() === registration.note)}>
              {saving ? 'Menyimpan…' : 'Simpan status'}
            </Button>
          </form>
          <section className="rounded-md border border-gray-200 bg-white">
            <h2 className="border-b border-gray-200 px-4 py-3 font-bold">Berkas</h2>
            <Documents registration={registration} needsPayment={needsPayment} />
          </section>
        </div>

        <section className="rounded-md border border-gray-200 bg-white">
          <h2 className="border-b border-gray-200 px-4 py-3 font-bold">Data pendaftar</h2>
          <dl className="divide-y divide-gray-200">
            {[['Nomor pendaftaran', 'id'], ['Tahun ajaran', 'tahunAjaran'], ...fields].map(([label, key]) => registration[key] && (
              <div key={key} className="grid gap-x-4 px-4 py-2.5 sm:grid-cols-[10rem_minmax(0,1fr)]">
                <dt className="text-gray-600">{label}</dt>
                <dd className="whitespace-pre-line break-words">{registration[key]}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
      <Button variant="danger" className="-ml-3 mt-6" onClick={handleDelete}>Hapus pendaftar</Button>
    </Page>
  );
};

const Settings = ({ settings, onClose, onSaved }) => {
  const { notify } = useAdminUI();
  const [form, setForm] = useState({
    isOpen: Boolean(settings.isOpen),
    tahunAjaran: settings.tahunAjaran || defaultAcademicYear(),
    biaya: settings.biaya || 'Rp 100.000',
    rekening: settings.rekening || ''
  });
  const [saving, setSaving] = useState(false);
  const setField = (name, value) => setForm((prev) => ({ ...prev, [name]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveSettings({ ...form, rekening: form.rekening.trim() });
      notify('Pengaturan disimpan.');
      onSaved();
      onClose();
    } catch (error) {
      notify(`Pengaturan gagal disimpan. ${error.message}`, true);
      setSaving(false);
    }
  };

  return (
    <Page>
      <PageHeader title="Pengaturan pendaftaran" />
      <form onSubmit={handleSubmit} className="max-w-2xl">
        <div className="space-y-6">
          <CheckField label="Pendaftaran dibuka" hint="Kalau dimatikan, formulir di situs tidak bisa diisi." checked={form.isOpen} onChange={(e) => setField('isOpen', e.target.checked)} />
          <Field label="Tahun ajaran" htmlFor="tahunAjaran">
            <input id="tahunAjaran" value={form.tahunAjaran} onChange={(e) => setField('tahunAjaran', e.target.value)} pattern="[0-9]{4}/[0-9]{4}" title="Contoh: 2027/2028" className={inputClass} required />
          </Field>
          <Field label="Biaya pendaftaran" htmlFor="biaya">
            <input id="biaya" value={form.biaya} onChange={(e) => setField('biaya', e.target.value)} className={inputClass} required />
          </Field>
          <Field label="Rekening pembayaran" optional htmlFor="rekening" hint="Tampil di formulir. Kalau diisi, pendaftar wajib upload bukti pembayaran.">
            <textarea id="rekening" rows="4" value={form.rekening} onChange={(e) => setField('rekening', e.target.value)} placeholder={'Bank, nomor rekening\natas nama'} className={inputClass} />
          </Field>
        </div>
        <FormActions saving={saving} submitLabel="Simpan pengaturan" onCancel={onClose} />
      </form>
    </Page>
  );
};

const AdminRegistrations = () => {
  const { status, data: registrations = [], refresh, retry } = useData('registrations');
  const { status: settingsStatus, data: settings = {}, refresh: refreshSettings } = useData('settings');
  const [filter, setFilter] = useState('review');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [showSettings, setShowSettings] = useState(false);

  const openDetail = (id) => {
    setSelectedId(id);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const selected = registrations.find((item) => item.id === selectedId);
  if (selected) {
    return (
      <Detail
        key={`${selected.id}-${selected.status}-${selected.note}`}
        registration={selected}
        needsPayment={settings.rekening}
        onBack={() => setSelectedId(null)}
        onChanged={refresh}
      />
    );
  }
  if (showSettings) {
    return <Settings settings={settings} onClose={() => setShowSettings(false)} onSaved={refreshSettings} />;
  }

  const term = search.trim().toLowerCase();
  const visible = registrations
    .filter(filters.find((item) => item.value === filter).match)
    .filter((item) => !term || [item.namaLengkap, item.id, item.asalSekolah, item.whatsapp].some((text) => text?.toLowerCase().includes(term)));

  return (
    <Page>
      <PageHeader
        title="Pendaftar"
        note={settingsStatus === 'ready' ? `Pendaftaran ${settings.isOpen ? 'dibuka' : 'ditutup'}, tahun ajaran ${settings.tahunAjaran || defaultAcademicYear()}` : undefined}
      >
        <div className="flex flex-wrap gap-2">
          <Button disabled={visible.length === 0} onClick={() => exportCsv(visible)}>Unduh Excel (CSV)</Button>
          <Button disabled={settingsStatus !== 'ready'} onClick={() => setShowSettings(true)}>Pengaturan</Button>
        </div>
      </PageHeader>

      {status === 'loading' && <Loading />}
      {status === 'error' && <LoadError onRetry={retry} />}
      {status === 'ready' && registrations.length === 0 && (
        <Empty title="Belum ada pendaftar.">Pendaftaran dari situs akan muncul di sini lengkap dengan berkasnya.</Empty>
      )}

      {status === 'ready' && registrations.length > 0 && (
        <>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1" role="group" aria-label="Saring pendaftar">
              {filters.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={filter === item.value}
                  onClick={() => setFilter(item.value)}
                  className={`${buttonClass('quiet')} ${filter === item.value ? '!bg-brand-tint !text-brand' : ''}`}
                >
                  {item.label}
                  <span className="ml-1.5 font-normal tabular-nums">{registrations.filter(item.match).length}</span>
                </button>
              ))}
            </div>
            <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari nama atau sekolah" aria-label="Cari pendaftar" className={`${inputClass} sm:!w-64`} />
          </div>

          <ul className="divide-y divide-gray-200 rounded-md border border-gray-200 bg-white">
            {visible.length === 0 && <li className="px-4 py-6 text-gray-600">Tidak ada pendaftar di kelompok ini.</li>}
            {visible.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => openDetail(item.id)}
                  className="grid w-full gap-x-6 gap-y-0.5 px-4 py-3 text-left hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand sm:grid-cols-[minmax(0,1fr)_minmax(0,13rem)_6.5rem] sm:items-center"
                >
                  <span className="min-w-0">
                    <span className="block truncate font-semibold">{item.namaLengkap}</span>
                    <span className="block truncate text-sm text-gray-600">{item.jenjang} kelas {item.kelas}, dari {item.asalSekolah}</span>
                  </span>
                  <span className={`text-sm ${needsReview(item.status) ? 'font-semibold text-brand' : 'text-gray-700'}`}>{statusLabel(item.status)}</span>
                  <span className="text-sm tabular-nums text-gray-600 sm:text-right">{formatDate(item.createdAt)}</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </Page>
  );
};

export default AdminRegistrations;
