'use client';

import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { fadeUpItem, staggerContainer } from '@/styles/motion';

interface RevealProps {
  children: ReactNode;
}

/** Revela os `RevealItem` em sequência quando o bloco entra na tela. */
export const RevealGroup = ({ children }: RevealProps) => (
  <motion.div
    variants={staggerContainer}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-100px' }}
  >
    {children}
  </motion.div>
);

export const RevealItem = ({ children }: RevealProps) => (
  <motion.div variants={fadeUpItem}>{children}</motion.div>
);
