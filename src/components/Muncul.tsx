'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

/** Muncul pelan begitu bagian ini terlihat di layar. */
export const Muncul = ({ children, className }: { children: ReactNode; className?: string }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 'some' }}
    transition={{ duration: 0.5, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
);
