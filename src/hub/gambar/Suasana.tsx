import { Kepala, Orang, W, warnaSantri } from './Sosok';

export type Keadaan = 'hadir' | 'sakit' | 'keluar' | 'izin' | 'alpa' | 'belum';

const malamSekarang = () => {
  const jam = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jakarta', hour: '2-digit', hour12: false }).format(new Date()));
  return jam < 5 || jam >= 18;
};

const Langit = ({ malam }: { malam: boolean }) => (
  <>
    <rect width="480" height="240" fill={malam ? '#1d4a52' : '#dcefeb'} />
    {malam ? (
      <>
        <path d="M398 30a22 22 0 1 0 20 32 18 18 0 0 1-20-32z" fill={W.emas} />
        <g fill={W.pasir}>{[[60, 40], [130, 24], [215, 46], [300, 26], [350, 70], [445, 100], [30, 86]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2" />)}</g>
      </>
    ) : (
      <>
        <circle cx="402" cy="50" r="22" fill={W.emas} />
        <g fill={W.kertas}><path d="M70 58q4-16 20-12 10-12 22 0 16-2 16 12z" /><path d="M262 40q3-12 15-9 8-9 17 0 12-1 12 9z" /></g>
      </>
    )}
    <path d="M0 168Q70 96 160 142T330 128T480 150V240H0Z" fill={malam ? '#1a5f58' : '#8cc7b4'} />
  </>
);

const Masjid = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-3 -104h6v14h-6z" fill={W.emas} />
    <path d="M-26 -62C-34 -84 -8 -86 0 -98 8 -86 34 -84 26 -62Z" fill={W.daun} />
    <path d="M-46 -62h92v62h-92z" fill={W.kertas} />
    <path d="M-50 -66h100v7h-100z" fill={W.emas} />
    <g fill={W.hutan}><path d="M-10 0v-26q0-12 10-18 10 6 10 18V0zM-38 -12v-18q0-8 7-12 7 4 7 12v18zM24 -12v-18q0-8 7-12 7 4 7 12v18z" /></g>
  </g>
);

const Pohon = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-6 0q4-30 0-52h12q-4 24 0 52z" fill={W.kayu} />
    <path d="M-40 -56q-8 -26 18 -32 6 -26 30 -16 26 -4 26 22 18 18 -6 30 -34 14 -68 -4z" fill={W.hutan} />
    <path d="M-22 -66q4 -12 16 -10M6 -76q10 -6 16 4" fill="none" stroke={W.daun} strokeWidth="4" strokeLinecap="round" />
  </g>
);

const Gapura = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-44 0v-78h20V0zM24 0v-78h20V0z" fill={W.kertas} />
    <path d="M-48 -84h28v8h-28zM20 -84h28v8H20z" fill={W.emas} />
    <path d="M-24 -52Q-22 -86 0 -100 22 -86 24 -52L24 -84Q14 -104 0 -112 -14 -104 -24 -84Z" fill={W.daun} />
    <path d="M-39 -14v-34q0-6 5-10 5 4 5 10v34zM29 -14v-34q0-6 5-10 5 4 5 10v34z" fill={W.mint} />
  </g>
);

const Pagar = ({ dari, sampai, y }: { dari: number; sampai: number; y: number }) => (
  <g fill={W.kertas}>
    <path d={`M${dari} ${y - 34}H${sampai}v5H${dari}zM${dari} ${y - 14}H${sampai}v5H${dari}z`} />
    {Array.from({ length: Math.floor((sampai - dari) / 16) + 1 }, (_, i) => <path key={i} d={`M${dari + i * 16 + 2} ${y}v-40l4-5 4 5v40z`} />)}
  </g>
);

const bingkai = 'block w-full';

/** Keadaan anak menurut catatan terakhir. */
export const GambarAnak = ({ id, putri, keadaan, keterangan }: { id: string; putri: boolean; keadaan: Keadaan; keterangan: string }) => {
  const malam = malamSekarang();
  const warna = warnaSantri(id);
  if (keadaan === 'sakit') {
    return (
      <svg viewBox="0 0 480 240" role="img" aria-label={keterangan} className={bingkai}>
        <rect width="480" height="240" fill={W.pasir} />
        <path d="M0 186h480v54H0z" fill="#d9c49a" />
        <rect x="58" y="34" width="104" height="84" rx="6" fill={W.kertas} />
        <rect x="66" y="42" width="88" height="68" fill={malam ? '#1d4a52' : '#bfe0dc'} />
        <path d="M107 42h6v68h-6zM66 73h88v6H66z" fill={W.kertas} />
        <circle cx={malam ? 134 : 88} cy="58" r="9" fill={W.emas} />
        <path d="M168 206v-74h12v74zM410 206v-52h12v52z" fill={W.kayu} />
        <rect x="172" y="168" width="246" height="22" rx="5" fill={W.kertas} />
        <rect x="184" y="140" width="66" height="30" rx="13" fill={W.kertas} stroke={W.garis} strokeWidth="2" />
        <g transform="translate(222 142) rotate(-72)"><Kepala putri={putri} warna={warna} merem /></g>
        <path d="M242 170q-2-34 26-36h108q36 2 38 36z" fill={warna} />
        <path d="M262 136q-10 12-8 34h16q-4-22 4-36z" fill={W.kertas} opacity="0.55" />
        <g transform="translate(444 206)"><path d="M-22 0v-34h38V0z" fill={W.kayu} /><path d="M-14 -34v-18h14v18z" fill={W.mint} /><path d="M4 -34v-10h9v10z" fill={W.bata} /></g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 480 240" role="img" aria-label={keterangan} className={bingkai}>
      <Langit malam={malam} />
      {keadaan === 'keluar' || keadaan === 'izin' ? (
        <>
          <path d="M0 182q240-14 480 0v58H0z" fill={W.daun} />
          <Pagar dari={0} sampai={62} y={190} />
          <Gapura x={112} y={196} s={1.05} />
          <Pagar dari={160} sampai={206} y={190} />
          <path d="M92 196h40q60 26 348 18v26H60q10-22 32-44z" fill={W.pasir} />
          <path d="M150 218q120 14 318 7" fill="none" stroke={W.kertas} strokeWidth="4" strokeDasharray="14 12" strokeLinecap="round" />
          <Pohon x={432} y={196} s={0.8} />
          <Orang x={308} y={222} s={1.25} putri={putri} warna={warna} tas />
        </>
      ) : (
        <>
          <path d="M0 178q240-20 480 0v62H0z" fill={W.daun} />
          <Masjid x={108} y={190} />
          <Pohon x={388} y={196} s={1.15} />
          {keadaan === 'hadir' ? (
            <>
              <ellipse cx="256" cy="214" rx="86" ry="16" fill={W.pasir} />
              <ellipse cx="256" cy="214" rx="74" ry="11" fill="none" stroke={W.bata} strokeWidth="2.5" strokeDasharray="7 6" />
              <Orang x={256} y={212} s={1.3} duduk putri={putri} warna={warna} />
              <path d="M234 222l10-16M278 222l-10-16" stroke={W.kayu} strokeWidth="5" strokeLinecap="round" />
              <path d="M256 204q-12-9-28-6v-13q16-3 28 6 12-9 28-6v13q-16-3-28 6z" fill={W.kertas} stroke={W.hutan} strokeWidth="2.5" strokeLinejoin="round" />
            </>
          ) : (
            <Orang x={256} y={220} s={1.25} putri={putri} warna={warna} />
          )}
        </>
      )}
    </svg>
  );
};

interface Tamu {
  id: string;
  putri: boolean;
}

/** Antrean di dalam gerbang ada di kiri, yang sedang di luar ada di kanan. */
export const GambarGerbang = ({ dalam, luar, keterangan }: { dalam: Tamu[]; luar: Tamu[]; keterangan: string }) => (
  <svg viewBox="0 0 480 200" role="img" aria-label={keterangan} className={bingkai}>
    <g transform="translate(0 -40)">
      <Langit malam={malamSekarang()} />
      <path d="M0 182q240-14 480 0v58H0z" fill={W.daun} />
      <Pagar dari={0} sampai={180} y={196} />
      <Pagar dari={290} sampai={480} y={196} />
      <path d="M0 208h480v32H0z" fill={W.pasir} />
      <path d="M14 226h452" stroke={W.kertas} strokeWidth="4" strokeDasharray="14 12" strokeLinecap="round" />
      <Gapura x={240} y={212} s={1.2} />
      {dalam.slice(0, 4).map((item, i) => <Orang key={item.id} x={166 - i * 42} y={222} s={0.72} putri={item.putri} warna={warnaSantri(item.id)} tas />)}
      {luar.slice(0, 4).map((item, i) => <Orang key={item.id} x={318 + i * 42} y={222} s={0.72} putri={item.putri} warna={warnaSantri(item.id)} tas />)}
    </g>
  </svg>
);
