import type { SyntheticEvent } from 'react';

/** Kalau gambar gagal dimuat, sembunyikan dan tampilkan elemen pengganti di sebelahnya. */
export const showFallback = ({ currentTarget }: SyntheticEvent<HTMLImageElement>) => {
  currentTarget.style.display = 'none';
  const next = currentTarget.nextElementSibling;
  if (next instanceof HTMLElement) next.style.display = 'flex';
};
