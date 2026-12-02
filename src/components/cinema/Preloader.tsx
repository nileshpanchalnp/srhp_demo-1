import { useEffect, useState } from 'react';
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { INTRO_MS, introState } from '../../utils/intro';
import { SplitText } from './SplitText';
import srhp_logo from '../../img/srhp_logo.webp';
import { useTheme } from '../../context/ThemeContext';

const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];
/** Moment (s) the autofocus "locks" onto the logo. */
const LOCK = 1.9;

const pad = (n: number, l = 2) => String(n).padStart(l, '0');

/**
 * Camera-rack-focus opening: a viewfinder HUD (REC, timecode, ISO, 24 fps), the
 * SRHP logo hunting out of blur until the focus box locks on, the studio name
 * set big beneath it, a load counter, then the lens doors part onto the site.
 * Plays once per session.
 */
export const Preloader = () => {
  const reduce = useReducedMotion();
  const { isDark } = useTheme();
  const [show] = useState(() => !introState.played && !reduce);
  const [done, setDone] = useState(!show);
  const [tc, setTc] = useState('00:00:00:00');
  const [locked, setLocked] = useState(false);

  const pct = useMotionValue(0);
  const pctText = useTransform(pct, (v) => `${pad(Math.round(v), 3)}`);
  const barW = useTransform(pct, (v) => `${v}%`);

  useEffect(() => {
    if (!show) { introState.played = true; return; }
    document.body.style.overflow = 'hidden';

    const t0 = performance.now();
    const tick = setInterval(() => {
      const s = (performance.now() - t0) / 1000;
      const f = Math.floor((s % 1) * 24);
      setTc(`00:00:${pad(Math.floor(s))}:${pad(f)}`);
    }, 41);

    const counter = animate(pct, 100, { duration: INTRO_MS / 1000 - 0.5, ease: [0.45, 0, 0.2, 1] });
    const lockT = setTimeout(() => setLocked(true), LOCK * 1000);
    const end = setTimeout(() => {
      introState.played = true;
      document.body.style.overflow = '';
      setDone(true);
    }, INTRO_MS);

    return () => {
      clearInterval(tick); counter.stop(); clearTimeout(lockT); clearTimeout(end);
      document.body.style.overflow = '';
    };
  }, [show, pct]);

  if (!show) return null;

  const corner = (c: string) => <span key={c} className={`absolute w-7 h-7 md:w-10 md:h-10 border-fg/70 ${c}`} />;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div key="leader" className="fixed inset-0 z-[300] pointer-events-auto" aria-hidden>
          {/* lens doors */}
          {(['top', 'bottom'] as const).map((side) => (
            <motion.div
              key={side}
              className={`absolute left-0 right-0 h-1/2 bg-deep ${side === 'top' ? 'top-0' : 'bottom-0'}`}
              exit={{ y: side === 'top' ? '-100%' : '100%' }}
              transition={{ duration: 1, ease: EASE }}
            >
            </motion.div>
          ))}

          <motion.div
            className="absolute inset-0 overflow-hidden"
            exit={{ opacity: 0, scale: 1.25, filter: 'blur(10px)' }}
            transition={{ duration: 0.5, ease: 'easeIn' }}
          >
            {/* soft vignette + out-of-focus bokeh that resolves as focus is found */}
            <div className="absolute inset-0" style={{ background: 'radial-gradient(60% 55% at 50% 48%, rgb(var(--c-gold) / 0.10), transparent 70%)' }} />
            {[
              ['12%', '22%', 90, '#C9A84C'], ['82%', '30%', 130, '#8B1A1A'], ['70%', '78%', 80, '#C9A84C'],
              ['20%', '72%', 110, '#8B1A1A'], ['50%', '12%', 60, '#E8C96A'], ['90%', '62%', 70, '#E8C96A'],
            ].map(([x, y, s, c], i) => (
              <motion.span
                key={i}
                className="absolute rounded-full"
                style={{ left: x as string, top: y as string, width: s as number, height: s as number, background: c as string, filter: 'blur(26px)' }}
                initial={{ opacity: 0, scale: 1.8 }}
                animate={{ opacity: [0, 0.35, 0.35, 0.08], scale: [1.8, 1.4, 1.1, 0.7] }}
                transition={{ duration: INTRO_MS / 1000 - 0.4, times: [0, 0.3, 0.55, 1], ease: 'easeOut' }}
              />
            ))}

            {/* viewfinder frame */}
            <div className="absolute inset-[5vmin]">
              {['top-0 left-0 border-t-2 border-l-2', 'top-0 right-0 border-t-2 border-r-2', 'bottom-0 left-0 border-b-2 border-l-2', 'bottom-0 right-0 border-b-2 border-r-2'].map(corner)}

              <div className="absolute top-3 left-3 md:top-5 md:left-5 flex items-center gap-2 label-caps tracking-[0.3em] text-[11px] md:text-xs text-fg">
                <motion.span className="w-2.5 h-2.5 rounded-full bg-[#D2443A]" animate={{ opacity: [1, 0.15, 1] }} transition={{ duration: 0.9, repeat: Infinity }} />
                REC
              </div>
              <p className="absolute top-3 right-3 md:top-5 md:right-5 label-caps tracking-[0.25em] text-[11px] md:text-xs text-fg/80 tabular-nums">{tc}</p>
              <p className="absolute bottom-3 left-3 md:bottom-5 md:left-5 label-caps tracking-[0.25em] text-[10px] md:text-xs text-gold/80">4K · 24 FPS · ISO 800</p>
              <p className="absolute bottom-3 right-3 md:bottom-5 md:right-5 label-caps tracking-[0.25em] text-[10px] md:text-xs text-gold/80">SRHP FILMS · REEL 01</p>

              {/* centre-frame crosshair */}
              <span aria-hidden className="absolute left-1/2 top-1/2 w-3 h-px bg-fg/40 -translate-x-1/2" />
              <span aria-hidden className="absolute left-1/2 top-1/2 h-3 w-px bg-fg/40 -translate-y-1/2" />
            </div>

            {/* logo + focus box + studio name */}
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
              <div className="relative">
                <motion.img
                  src={srhp_logo}
                  alt=""
                  className="block w-auto object-contain h-[clamp(7rem,26vh,15rem)]"
                  initial={{ opacity: 0, filter: 'blur(28px)', scale: 1.18 }}
                  animate={{
                    opacity: [0, 0.55, 0.7, 0.85, 1],
                    filter: ['blur(28px)', 'blur(16px)', 'blur(22px)', 'blur(7px)', 'blur(0px)'],
                    scale: [1.18, 1.1, 1.13, 1.03, 1],
                  }}
                  transition={{ duration: LOCK + 0.2, times: [0, 0.3, 0.5, 0.8, 1], ease: 'easeInOut', delay: 0.25 }}
                />

                {/* autofocus box: hunts, shrinks, locks */}
                <motion.div
                  className="absolute -inset-5 md:-inset-8"
                  initial={{ opacity: 0, scale: 1.5 }}
                  animate={{ opacity: [0, 1, 1, 1], scale: [1.5, 1.2, 1.28, 1] }}
                  transition={{ duration: LOCK, times: [0, 0.25, 0.6, 1], ease: 'easeInOut', delay: 0.25 }}
                >
                  {['top-0 left-0 border-t-2 border-l-2', 'top-0 right-0 border-t-2 border-r-2', 'bottom-0 left-0 border-b-2 border-l-2', 'bottom-0 right-0 border-b-2 border-r-2'].map((c) => (
                    <span key={c} className={`absolute w-5 h-5 transition-colors duration-300 ${locked ? 'border-gold-hi' : 'border-fg/80'} ${c}`} />
                  ))}
                </motion.div>

                <AnimatePresence>
                  {locked && (
                    <motion.span
                      className="absolute -top-8 md:-top-11 left-1/2 -translate-x-1/2 label-caps tracking-[0.35em] text-[10px] md:text-xs text-gold-hi whitespace-nowrap"
                      initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
                    >
                      ● FOCUS LOCKED
                    </motion.span>
                  )}
                </AnimatePresence>

                {/* flash on lock */}
                {locked && (
                  <motion.span
                    className="absolute -inset-24 rounded-full bg-gold-hi pointer-events-none"
                    style={{ filter: 'blur(60px)' }}
                    initial={{ opacity: isDark ? 0.45 : 0.2 }} animate={{ opacity: 0 }} transition={{ duration: 0.9 }}
                  />
                )}
              </div>

              <h2
                className="font-display font-bold text-fg mt-8 md:mt-10 tracking-[0.12em] text-center"
                style={{ fontSize: 'clamp(2rem, 8vw, 5.5rem)', lineHeight: 1 }}
              >
                <SplitText text="SRHP FILMS" immediate delay={LOCK - 0.15} stagger={0.06} duration={0.9} />
              </h2>
              <motion.p
                className="label-caps text-gold mt-4 text-xs md:text-sm"
                initial={{ opacity: 0, letterSpacing: '1em' }}
                animate={{ opacity: 1, letterSpacing: '0.5em' }}
                transition={{ delay: LOCK + 0.5, duration: 1.1, ease: 'easeOut' }}
              >
                Crafting Stories
              </motion.p>
            </div>

            {/* load line */}
            <div className="absolute left-[calc(5vmin+1.5rem)] right-[calc(5vmin+1.5rem)] bottom-[calc(5vmin+2.75rem)] flex items-center gap-4">
              <span className="relative flex-1 h-px bg-fg/15">
                <motion.span className="absolute left-0 top-0 h-px bg-gold" style={{ width: barW }} />
              </span>
              <motion.span className="label-caps tracking-[0.3em] text-xs text-fg/80 tabular-nums w-10 text-right">{pctText}</motion.span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
