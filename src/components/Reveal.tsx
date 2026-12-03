import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type Props = { children: ReactNode; className?: string; delay?: number };

/** Short fade-and-rise when the element first scrolls into view. Skipped for reduced motion. */
export function Reveal({ children, className, delay = 0 }: Props) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
