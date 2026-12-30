'use client';

import { useEffect, useState } from 'react';

// Jarak angka dari tengah ke tepi, dihitung dari ukuran kotaknya
const DATAR = '(50cqw - 9cqmin)';
const TEGAK = '(50cqh - 9cqmin)';

/** Angka diletakkan di tepi kotak, tepat di arah yang ditunjuk jarumnya. */
const letak = (angka: number) => {
  const sudut = (angka / 12) * 2 * Math.PI;
  const miring = Math.abs(Math.tan(sudut));
  const arahX = Math.sign(Math.round(Math.sin(sudut) * 100));
  const arahY = -Math.sign(Math.round(Math.cos(sudut) * 100));
  return {
    left: `calc(50% + ${arahX} * min(${DATAR}, ${TEGAK} * ${miring.toFixed(4)}))`,
    top: `calc(50% + ${arahY} * min(${TEGAK}, ${DATAR} / ${Math.max(miring, 0.0001).toFixed(4)}))`
  };
};
const semuaAngka = Array.from({ length: 12 }, (_, i) => ({ angka: i + 1, style: letak(i + 1) }));

const Jarum = ({ putar, className }: { putar: number; className: string }) => (
  <span className={`absolute bottom-1/2 left-1/2 origin-bottom rounded-full ${className}`} style={{ transform: `translateX(-50%) rotate(${putar}deg)` }} />
);

/** Mengubah kotak di belakangnya menjadi jam dinding, dengan logo di tengah. Waktunya selalu WIB, di mana pun perangkatnya. */
export const Jam = () => {
  const [kini, setKini] = useState(() => new Date());
  useEffect(() => {
    let detak: number;
    const jalan = () => {
      setKini(new Date());
      detak = window.setTimeout(jalan, 1000 - (Date.now() % 1000));
    };
    detak = window.setTimeout(jalan, 1000 - (Date.now() % 1000));
    return () => window.clearTimeout(detak);
  }, []);

  const wib = new Date(kini.getTime() + 7 * 60 * 60 * 1000);
  const detik = wib.getUTCSeconds();
  const menit = wib.getUTCMinutes() + detik / 60;
  const jam = (wib.getUTCHours() % 12) + menit / 60;

  return (
    <div aria-hidden="true" className="absolute inset-0 [container-type:size]">
      {semuaAngka.map(({ angka, style }) => (
        <span key={angka} className="absolute -translate-1/2 text-[8.5cqmin] leading-none font-bold tabular-nums" style={style}>{angka}</span>
      ))}
      <img src="/gcni-logo.png" alt="" className="absolute top-1/2 left-1/2 size-[24cqmin] max-w-none -translate-1/2 rounded-full" />
      <span className="absolute top-[calc(50%+19cqmin)] left-1/2 -translate-1/2 text-[4.5cqmin] leading-none font-semibold text-emerald-100">WIB</span>
      <Jarum putar={jam * 30} className="h-[25cqmin] w-[2.2cqmin] bg-white ring-[0.35cqmin] ring-emerald-950" />
      <Jarum putar={menit * 6} className="h-[34cqmin] w-[1.4cqmin] bg-white ring-[0.35cqmin] ring-emerald-950" />
      <Jarum putar={detik * 6} className="h-[37cqmin] w-[0.7cqmin] bg-yellow-400" />
      <span className="absolute top-1/2 left-1/2 size-[3.6cqmin] -translate-1/2 rounded-full bg-yellow-400 ring-[0.35cqmin] ring-emerald-950" />
    </div>
  );
};
