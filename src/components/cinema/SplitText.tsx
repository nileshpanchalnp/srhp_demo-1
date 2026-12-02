import { motion, useReducedMotion } from 'framer-motion';

type Mode = 'chars' | 'words';

interface Props {
  text: string;
  mode?: Mode;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  stagger?: number;
  duration?: number;
  /** Play on mount (hero) instead of when scrolled into view. */
  immediate?: boolean;
  /** Class applied to every letter/word (e.g. a gradient fill, which must live on the animated unit). */
  unitClassName?: string;
}

const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

/**
 * Masked text reveal: every letter/word rises out of an invisible slit
 * with a touch of blur, like a title being "developed" on screen.
 */
export const SplitText = ({
  text, mode = 'chars', className, style, delay = 0, stagger, duration = 1, immediate = false, unitClassName = '',
}: Props) => {
  const reduce = useReducedMotion();
  const units = mode === 'chars' ? Array.from(text) : text.split(' ');
  const step = stagger ?? (mode === 'chars' ? 0.035 : 0.09);

  const trigger = immediate
    ? { animate: 'show' as const }
    : { whileInView: 'show' as const, viewport: { once: true, margin: '-8% 0px' } };

  return (
    <motion.span
      className={className}
      style={{ display: 'inline-block', ...style }}
      aria-label={text}
      initial="hide"
      {...trigger}
      transition={{ delayChildren: delay, staggerChildren: reduce ? 0 : step }}
    >
      {units.map((u, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]">
          <motion.span
            className={`inline-block will-change-transform ${unitClassName}`}
            variants={{
              hide: reduce ? { opacity: 0 } : { y: '115%', rotate: 4, filter: 'blur(6px)' },
              show: reduce ? { opacity: 1 } : { y: '0%', rotate: 0, filter: 'blur(0px)' },
            }}
            transition={{ duration, ease: EASE }}
          >
            {u === ' ' ? ' ' : u}
            {mode === 'words' && i < units.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
};
