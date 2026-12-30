'use client';

import Kesalahan from './error';
import '../index.css';

/** Dipakai kalau kerangka utama situs yang gagal. */
const KesalahanUtama = ({ error }: { error: Error }) => (
  <html lang="id">
    <body><Kesalahan error={error} /></body>
  </html>
);

export default KesalahanUtama;
