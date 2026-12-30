'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import gerak from './GambarGerak.module.css';

/** Bingkai gambar bergerak. Gerakannya berhenti selama gambar tidak terlihat di layar. */
export const Adegan = ({ children }: { children: ReactNode }) => {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const pantau = new IntersectionObserver(([e]) => svg.toggleAttribute('data-henti', !e.isIntersecting));
    pantau.observe(svg);
    return () => pantau.disconnect();
  }, []);

  return <svg ref={ref} viewBox="0 0 320 200" className={`block w-full ${gerak.adegan}`} aria-hidden="true">{children}</svg>;
};
