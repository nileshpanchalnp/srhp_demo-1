import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLocation } from 'react-router-dom';

const SLATS = 6;
const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

const TITLES: Record<string, string> = {
  '/': 'SRHP Films',
  '/films': 'Filmography',
  '/newsandevent': 'Press Archive',
  '/terms': 'Terms',
  '/privacy': 'Privacy',
};

/**
 * Shutter cut between routes: six slats rise to black, a title card holds
 * for a beat, then the slats wipe off the top to reveal the next scene.
 */
export const PageTransition = () => {
  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  const first = useRef(true);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    setRun((r) => r + 1);
    window.scrollTo(0, 0);
  }, [pathname]);

  if (reduce || run === 0) return null;

  return (
    <div key={run} aria-hidden className="fixed inset-0 z-[200] pointer-events-none flex">
      {Array.from({ length: SLATS }).map((_, i) => (
        <motion.div
          key={i}
          className="relative h-full flex-1 bg-deep border-r border-gold/10 last:border-r-0"
          initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
          animate={{ clipPath: ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)', 'inset(0% 0% 0% 0%)', 'inset(0% 0% 100% 0%)'] }}
          transition={{ duration: 1.5, times: [0, 0.32, 0.55, 1], ease: EASE, delay: i * 0.045 }}
        />
      ))}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        transition={{ duration: 1.5, times: [0, 0.22, 0.38, 0.62, 0.82] }}
      >
        <span className="label-caps tracking-[0.5em] text-[11px] text-gold/70">Now Showing</span>
        <span className="font-editorial italic text-fg text-4xl md:text-6xl">{TITLES[pathname] ?? 'SRHP Films'}</span>
        <span className="h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
      </motion.div>
    </div>
  );
};
