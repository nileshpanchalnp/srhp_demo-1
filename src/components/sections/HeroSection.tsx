import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight, ArrowDown } from 'lucide-react';
import { IFilm } from '../../types/film.types';
import { FilmModal } from '../filmography/FilmModal';
import { getFilms } from '../../data/filmsData';
import { INTRO_MS, introState } from '../../utils/intro';
import { btnLink, btnPrimary } from '../ui/buttonStyles';
import heroBgUrl from '../../img/srhp_hero_one.png';

/** How long each slide holds the screen. */
const SLIDE_MS = 7000;
const BRAND_TAGLINE = 'SRHP Films: An independent film production studio making world-class thrillers for global distribution.';
const TRUST = ['39+ Countries', 'Prime Video', 'Tubi', 'Festival Recognition'];
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Hero: a calm, full-bleed slider.
 * Slide 0 is the SRHP title card, then the first five films of the slate.
 * Simple cross-fade, one text block (bottom left), one tab bar to choose a slide.
 * The section always uses the dark palette (data-theme="dark"), so it looks the same in light and dark mode.
 */
export const HeroSection = () => {
  const [films, setFilms] = useState<IFilm[]>([]);
  /** -1 = brand title card, 0..n = featured film */
  const [slide, setSlide] = useState(-1);
  const [holdText, setHoldText] = useState(false);
  const [holdBar, setHoldBar] = useState(false);
  const [selectedFilm, setSelectedFilm] = useState<IFilm | null>(null);
  /** true while the very first opening (preloader) is still playing: the first text waits for it */
  const [opening, setOpening] = useState(() => !introState.played);
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const preloaded = useRef<HTMLImageElement[]>([]);

  const paused = holdText || holdBar || !!selectedFilm;
  const total = films.length + 1; // title card + films
  const current = slide + 1;      // 0-based position among the tabs

  useEffect(() => {
    getFilms()
      .then(({ data }) => setFilms(data.data.slice(0, 5))) // first five titles of the slate, in copy order
      .catch(() => setFilms([]));
  }, []);

  /* the first text waits for the preloader only once; every later slide starts straight away */
  useEffect(() => {
    if (!opening) return;
    const t = setTimeout(() => setOpening(false), INTRO_MS + 400);
    return () => clearTimeout(t);
  }, [opening]);

  /* warm every hero image so a slide change never waits on a big file */
  useEffect(() => {
    const urls = new Set<string>([heroBgUrl]);
    films.forEach((f) => {
      if (f.heroPosterUrl) urls.add(f.heroPosterUrl);
      if (f.posterUrl) urls.add(f.posterUrl);
    });
    preloaded.current = Array.from(urls).map((u) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = u;
      return img;
    });
  }, [films]);

  const go = (idx: number) => { setOpening(false); setSlide(idx); };
  const next = () => go(slide + 1 >= films.length ? -1 : slide + 1);
  const prev = () => go(slide - 1 < -1 ? films.length - 1 : slide - 1);

  const activeFilm = slide >= 0 ? films[slide] : null;
  const wait = opening && !reduce ? INTRO_MS / 1000 - 0.2 : 0;
  const tabs: { key: string; label: string }[] = [
    { key: 'brand', label: 'SRHP Films' },
    ...films.map((f) => ({ key: f.id, label: f.title })),
  ];

  const scrollToAbout = () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  /* staggered fade-up for the text block */
  const rise = (n: number) => ({
    initial: reduce ? false : ({ opacity: 0, y: 16 } as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: wait + n * 0.09, ease: EASE },
  });

  return (
    <>
      <section id="home" data-hero data-theme="dark" className="relative w-full h-[100svh] min-h-[620px] overflow-hidden bg-bg">
        {films.length > 0 && (
          <>
            {/* ───────── BACKGROUND: simple cross-fade ───────── */}
            <div className="absolute inset-0 bg-bg">
              <AnimatePresence initial={false}>
                <motion.div
                  key={activeFilm ? `film-${activeFilm.id}` : 'brand'}
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  /* the old frame stays solid until the new one has faded in, so it never dips to black */
                  exit={{ opacity: 0, transition: { delay: reduce ? 0 : 0.9, duration: 0.1 } }}
                  transition={{ duration: reduce ? 0 : 0.9, ease: 'easeInOut' }}
                >
                  {activeFilm && (activeFilm.heroPosterUrl || activeFilm.posterUrl) ? (
                    <picture>
                      <source media="(min-width: 768px)" srcSet={activeFilm.heroPosterUrl || activeFilm.posterUrl} />
                      <img
                        src={activeFilm.posterUrl || activeFilm.heroPosterUrl}
                        alt={activeFilm.title}
                        className="absolute inset-0 w-full h-full object-cover object-top"
                      />
                    </picture>
                  ) : (
                    <img src={heroBgUrl} alt="SRHP Films" className="absolute inset-0 w-full h-full object-cover object-top" />
                  )}
                </motion.div>
              </AnimatePresence>

              {/* grade: darker along the bottom / text side only, so the picture stays visible behind the transparent header */}
              <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-scrim/55 via-scrim/15 to-transparent" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-scrim/90 via-scrim/15 to-transparent" />
              {/* very light veil under the header, just enough to keep the menu readable */}
              <div aria-hidden className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-scrim/25 to-transparent" />
            </div>

            {/* ───────── CONTENT ───────── */}
            <div className="relative z-10 h-full flex flex-col">
              <div className="flex-1 flex items-end">
                <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 pb-8 md:pb-12">
                  <div
                    className="max-w-[46rem]"
                    onMouseEnter={() => setHoldText(true)}
                    onMouseLeave={() => setHoldText(false)}
                    onFocus={() => setHoldText(true)}
                    onBlur={() => setHoldText(false)}
                  >
                    <AnimatePresence mode="wait" initial>
                      <motion.div
                        key={activeFilm ? activeFilm.id : 'brand'}
                        exit={{ opacity: 0, transition: { duration: 0.2 } }}
                      >
                        {/* 1 · eyebrow */}
                        <motion.p
                          {...rise(0)}
                          className="label-caps text-gold-hi text-xs sm:text-sm tracking-[0.28em] flex items-center gap-4"
                        >
                          <span aria-hidden className="w-8 sm:w-12 h-px bg-gold shrink-0" />
                          {activeFilm
                            ? `${activeFilm.statusLabel ?? activeFilm.status} · ${activeFilm.genreLabel ?? activeFilm.genre.join(' / ')}`
                            : 'SRHP Films Presents'}
                        </motion.p>

                        {/* 2 · headline */}
                        <motion.h1 {...rise(1)} className="mt-4 md:mt-5" aria-label={activeFilm ? activeFilm.title : 'Independent Thrillers. Global Cinema.'}>
                          {activeFilm ? (
                            <span
                              aria-hidden
                              className="block font-display font-bold uppercase text-fg leading-[1.05] tracking-wide"
                              style={{ fontSize: 'clamp(2rem, 4.8vw, 4.25rem)', textWrap: 'balance' } as React.CSSProperties}
                            >
                              {activeFilm.title}
                            </span>
                          ) : (
                            <span
                              aria-hidden
                              className="block font-editorial text-fg leading-[1.05] tracking-tight"
                              style={{ fontSize: 'clamp(2.2rem, 5vw, 4.5rem)' }}
                            >
                              <span className="block">Independent Thrillers.</span>
                              <span className="block italic text-gold-hi">Global Cinema.</span>
                            </span>
                          )}
                        </motion.h1>

                        {/* 3 · supporting copy */}
                        <motion.p
                          {...rise(2)}
                          className="heading-serif text-fg/85 text-lg md:text-xl leading-snug max-w-[40rem] mt-5 md:mt-6"
                          style={activeFilm ? { display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' } : undefined}
                        >
                          {activeFilm ? activeFilm.synopsis : BRAND_TAGLINE}
                        </motion.p>

                        {/* 4 · actions */}
                        <motion.div {...rise(3)} className="mt-6 md:mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                          {activeFilm ? (
                            <>
                              <button type="button" onClick={() => setSelectedFilm(activeFilm)} className={btnPrimary}>Details</button>
                              <button type="button" onClick={() => navigate('/films')} className={btnLink}>
                                All Films <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                              </button>
                              <span className="label-caps text-xs tracking-[0.25em] text-fg/65">
                                {activeFilm.yearLabel ?? activeFilm.year}{activeFilm.type ? ` · ${activeFilm.type}` : ''}
                              </span>
                            </>
                          ) : (
                            <>
                              <button type="button" onClick={() => navigate('/films')} className={btnPrimary}>
                                All Films <ArrowRight size={15} />
                              </button>
                              <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 label-caps text-[11px] tracking-[0.22em] text-fg/70">
                                {TRUST.map((t, i) => (
                                  <li key={t} className="flex items-center gap-4">
                                    {i > 0 && <span aria-hidden className="hidden sm:block w-1 h-1 rotate-45 bg-gold" />}
                                    {t}
                                  </li>
                                ))}
                              </ul>
                            </>
                          )}
                        </motion.div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* ───────── SLIDE TABS ───────── */}
              <div className="border-t border-fg/15 bg-scrim/35 backdrop-blur-sm">
                <div
                  className="max-w-7xl mx-auto px-5 sm:px-8 flex items-stretch gap-3 md:gap-6"
                  onMouseEnter={() => setHoldBar(true)}
                  onMouseLeave={() => setHoldBar(false)}
                  onFocus={() => setHoldBar(true)}
                  onBlur={() => setHoldBar(false)}
                >
                  <nav aria-label="Featured slides" className="flex-1 flex items-stretch gap-2 md:gap-4 min-w-0">
                    {tabs.map((t, k) => {
                      const isActive = k === current;
                      const isDone = k < current;
                      return (
                        <button
                          key={t.key}
                          type="button"
                          onClick={() => go(k - 1)}
                          aria-label={`Show ${t.label}`}
                          aria-current={isActive}
                          className="interactive-card group flex-1 min-w-0 text-left pt-3 pb-3.5 md:pb-4"
                        >
                          <span className="relative block h-[2px] bg-fg/20 overflow-hidden">
                            {isActive && !reduce ? (
                              <span
                                key={`fill-${slide}`}
                                className="hero-fill absolute inset-0 bg-gold"
                                style={{
                                  ['--slide-ms' as string]: `${SLIDE_MS}ms`,
                                  ['--play' as string]: paused ? 'paused' : 'running',
                                  animationDelay: `${wait}s`,
                                } as React.CSSProperties}
                                onAnimationEnd={next}
                              />
                            ) : (
                              <span className={`absolute inset-0 bg-gold origin-left ${isActive || isDone ? 'opacity-100' : 'opacity-0'}`} />
                            )}
                          </span>
                          <span
                            className={`hidden md:flex items-baseline gap-2.5 mt-3 label-caps text-[11px] tracking-[0.2em] transition-colors duration-300 ${
                              isActive ? 'text-gold-hi' : 'text-fg/55 group-hover:text-fg'
                            }`}
                          >
                            <span className="text-fg/40">{String(k).padStart(2, '0')}</span>
                            <span className="truncate">{t.label}</span>
                          </span>
                        </button>
                      );
                    })}
                  </nav>

                  <div className="hidden md:flex items-center gap-2 pl-4 border-l border-fg/15 my-3">
                    <button type="button" onClick={prev} aria-label="Previous slide" className="interactive-card w-9 h-9 flex items-center justify-center border border-fg/25 text-fg/80 hover:border-gold hover:text-gold transition-colors duration-300">
                      <ChevronLeft size={16} />
                    </button>
                    <button type="button" onClick={next} aria-label="Next slide" className="interactive-card w-9 h-9 flex items-center justify-center border border-fg/25 text-fg/80 hover:border-gold hover:text-gold transition-colors duration-300">
                      <ChevronRight size={16} />
                    </button>
                    <button type="button" onClick={scrollToAbout} aria-label="Scroll to About" className="interactive-card ml-2 hidden lg:flex items-center gap-2 label-caps text-[11px] tracking-[0.22em] text-fg/65 hover:text-gold transition-colors duration-300">
                      Scroll <ArrowDown size={14} />
                    </button>
                  </div>

                  {/* phones: just a counter next to the bars */}
                  <span aria-hidden className="md:hidden self-center label-caps text-[11px] tracking-[0.2em] text-fg/65 tabular-nums">
                    {String(current + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                  </span>
                </div>
              </div>
            </div>
          </>
        )}
      </section>

      {createPortal(
        <AnimatePresence>
          {selectedFilm && <FilmModal film={selectedFilm} onClose={() => setSelectedFilm(null)} />}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
};
