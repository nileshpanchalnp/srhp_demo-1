import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

interface Props { words: string[]; tone?: 'dark' | 'light' }

/**
 * A full-width title-card interlude between scenes: two rows of giant type
 * that slide in opposite directions as you scroll past.
 */
export const Interlude = ({ words, tone = 'dark' }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const a = useTransform(scrollYProgress, [0, 1], ['6%', '-30%']);
  const b = useTransform(scrollYProgress, [0, 1], ['-35%', '0%']);
  const stroke = tone === 'dark' ? 'rgb(var(--c-gold) / 0.55)' : 'rgb(var(--c-fg) / 0.45)';
  const fill = tone === 'dark' ? 'text-fg/90' : 'text-fg';
  const row = [...words, ...words, ...words];

  return (
    <div ref={ref} aria-hidden className={`relative overflow-hidden py-10 md:py-16 select-none ${tone === 'dark' ? 'bg-bg' : ''}`}>
      <motion.div style={reduce ? undefined : { x: a }} className="flex items-center gap-8 whitespace-nowrap w-max will-change-transform">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className={`font-display uppercase text-6xl md:text-8xl lg:text-[9rem] leading-none ${i % 2 ? 'text-transparent' : fill}`} style={i % 2 ? { WebkitTextStroke: `1px ${stroke}` } : undefined}>{w}</span>
            <span className="w-3 h-3 rotate-45 bg-gold" />
          </span>
        ))}
      </motion.div>
      <motion.div style={reduce ? undefined : { x: b }} className="flex items-center gap-8 whitespace-nowrap w-max mt-2 will-change-transform">
        {row.slice().reverse().map((w, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className={`font-display uppercase text-6xl md:text-8xl lg:text-[9rem] leading-none ${i % 2 ? fill : 'text-transparent'}`} style={i % 2 ? undefined : { WebkitTextStroke: `1px ${stroke}` }}>{w}</span>
            <span className="w-3 h-3 rotate-45 bg-gold" />
          </span>
        ))}
      </motion.div>
    </div>
  );
};
