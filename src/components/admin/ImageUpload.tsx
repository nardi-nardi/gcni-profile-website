'use client';

import { useRef, useState } from 'react';
import { IMAGE_ACCEPT, uploadImage } from '../../services/fileService';
import { errorMessage } from '../../utils/errorMessage';
import { Button, Thumb } from './ui';

interface Props {
  label: string;
  value: string;
  onChange: (url: string) => void;
  onBusyChange?: (busy: boolean) => void;
  className?: string;
}

/** Tombol upload gambar ke R2. Bisa juga dengan menarik file ke kotaknya. */
const ImageUpload = ({ label, value, onChange, onBusyChange, className = 'aspect-video w-full' }: Props) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState('');

  const upload = async (file?: File) => {
    if (!file || uploading) return;
    setError('');
    setUploading(true);
    onBusyChange?.(true);
    try {
      onChange(await uploadImage(file));
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setUploading(false);
      onBusyChange?.(false);
    }
  };

  return (
    <div role="group" aria-label={label}>
      <p className="mb-1.5 font-semibold text-gray-800">{label}</p>
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); upload(e.dataTransfer.files[0]); }}
        className={`rounded-md border bg-white p-3 ${dragging ? 'border-brand bg-brand-tint' : 'border-gray-300'}`}
      >
        <Thumb src={value} label="Belum ada gambar" className={className} />
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
          <Button disabled={uploading} onClick={() => inputRef.current?.click()}>
            {uploading ? 'Mengunggah…' : value ? 'Ganti gambar' : 'Upload gambar'}
          </Button>
          <span className="text-sm text-gray-600">JPG, PNG, atau WebP</span>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept={IMAGE_ACCEPT}
          aria-label={`Pilih file ${label.toLowerCase()}`}
          className="hidden"
          onChange={(e) => { upload(e.target.files?.[0]); e.target.value = ''; }}
        />
      </div>
      {error && <p role="alert" className="mt-1.5 text-sm font-semibold text-red-700">{error}</p>}
    </div>
  );
};

export default ImageUpload;
