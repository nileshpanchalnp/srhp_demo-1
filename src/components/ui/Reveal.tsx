import { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface Props {
  children: ReactNode;
  className?: string;
  /** seconds */
  delay?: number;
  /** distance (px) the block rises while fading in */
  y?: number;
}

/**
 * The one scroll-reveal used by the calm sections: a short fade + small rise,
 * played once when the block enters the viewport. Switches itself off for
 * visitors who prefer reduced motion.
 */
export const Reveal = ({ children, className, delay = 0, y = 20 }: Props) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};
