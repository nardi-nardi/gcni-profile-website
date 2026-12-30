'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import gerak from './GambarGerak.module.css';

/** Bingkai gambar bergerak. Gerakannya berhenti selama gambar tidak terlihat di layar. */
interface AdeganProps {
  children: ReactNode;
  viewBox?: string;
  className?: string;
  preserveAspectRatio?: string;
}

export const Adegan = ({ children, viewBox = '0 0 320 200', className = 'w-full', preserveAspectRatio }: AdeganProps) => {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const pantau = new IntersectionObserver(([e]) => svg.toggleAttribute('data-henti', !e.isIntersecting));
    pantau.observe(svg);
    return () => pantau.disconnect();
  }, []);

  return <svg ref={ref} viewBox={viewBox} preserveAspectRatio={preserveAspectRatio} className={`block ${gerak.adegan} ${className}`} aria-hidden="true">{children}</svg>;
};
