import { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import bannerBg from '../../img/srhp_hero_one.png';

interface Props {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  /** small line under the lead (counts, etc.) */
  meta?: ReactNode;
  /** a "back" control shown above the eyebrow */
  back?: ReactNode;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Top banner of every inner page (Films archive, Press, ...).
 *
 * - `data-hero` tells the header that this is a hero: the header stays transparent while the banner
 *   is on screen and turns solid once the visitor scrolls past it (see Navbar).
 * - `data-theme="dark"` keeps the banner on the dark palette in BOTH themes, exactly like the home Hero,
 *   so the transparent header always sits on a dark photo and stays readable.
 */
export const PageBanner = ({ eyebrow, title, lead, meta, back }: Props) => {
  const reduce = useReducedMotion();
  const rise = (n: number) => ({
    initial: reduce ? false : ({ opacity: 0, y: 16 } as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: 0.1 + n * 0.09, ease: EASE },
  });

  return (
    <section data-hero data-theme="dark" className="relative isolate overflow-hidden bg-bg">
      <img src={bannerBg} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover object-top" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-scrim/60 via-scrim/30 to-transparent" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-scrim/90 via-scrim/20 to-scrim/20" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-32 md:pt-40 pb-12 md:pb-16 min-h-[22rem] md:min-h-[26rem] flex flex-col justify-end">
        {back && <motion.div {...rise(0)} className="mb-6">{back}</motion.div>}
        <motion.p {...rise(1)} className="label-caps text-gold-hi text-xs sm:text-sm tracking-[0.28em] flex items-center gap-4">
          <span aria-hidden className="w-8 sm:w-12 h-px bg-gold shrink-0" />
          {eyebrow}
        </motion.p>
        <motion.h1 {...rise(2)} className="font-editorial text-fg leading-[1.05] tracking-tight mt-4 md:mt-5" style={{ fontSize: 'clamp(2.4rem, 5.4vw, 4.5rem)' }}>
          {title}
        </motion.h1>
        {lead && <motion.p {...rise(3)} className="heading-serif text-fg/85 text-lg md:text-xl leading-snug max-w-[40rem] mt-5">{lead}</motion.p>}
        {meta && <motion.div {...rise(4)} className="mt-6">{meta}</motion.div>}
      </div>
    </section>
  );
};
