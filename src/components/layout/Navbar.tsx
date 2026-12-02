import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import srhpLogo from '../../img/srhp_logo.webp';
import { ThemeToggle } from './ThemeToggle';

/** Header per the website copy: SRHP logo on the left, Home | About | Films | Press | Contact on the right. */
const navLinks = [
  { name: 'Home',    anchor: 'home',    route: null as string | null },
  { name: 'About',   anchor: 'about',   route: null },
  { name: 'Films',   anchor: 'films',   route: null },
  { name: 'Press',   anchor: null,      route: '/newsandevent' },
  { name: 'Contact', anchor: 'contact', route: null },
];

const SCROLL_KEY = 'navbar_pending_scroll';
/** Scrolling further than this (px) gives the header its solid background; at or above it (top of page) it stays transparent. */
const SCROLL_AT = 50;
const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

export const Navbar = () => {
  /* true while the page is at its top AND has a hero (any element marked `data-hero`): the header is transparent */
  const [overHero, setOverHero] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const pendingRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  /* scroll to an anchor that was requested from another page */
  useEffect(() => {
    if (!isHome) return;
    const pending = sessionStorage.getItem(SCROLL_KEY);
    if (!pending) return;
    sessionStorage.removeItem(SCROLL_KEY);
    let attempts = 0;
    const tryScroll = () => {
      attempts++;
      const el = document.getElementById(pending);
      if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }));
      else if (attempts < 15) pendingRef.current = setTimeout(tryScroll, 100);
    };
    pendingRef.current = setTimeout(tryScroll, 150);
    return () => { if (pendingRef.current) clearTimeout(pendingRef.current); };
  }, [isHome]);

  /* Header background (transparent at the top of a hero, solid theme-coloured bar once the page is scrolled):
       - at the very top of a page that has a hero (home Hero, Films / Press page banners) it is transparent,
         so the hero picture shows behind the logo and menu,
       - as soon as the visitor scrolls, it becomes solid; back at the top it turns transparent again,
       - pages without a hero (Terms, Privacy) get the solid header straight away.
     Heroes mark themselves with the `data-hero` attribute, so any new hero section works automatically.
     The same scroll handler drives the scroll-spy for the active link. */
  useEffect(() => {
    const update = () => {
      const hero = document.querySelector('[data-hero]');
      setOverHero(!!hero && window.scrollY <= SCROLL_AT);
      if (!isHome) return;
      const mid = window.innerHeight * 0.4;
      let cur = 'home';
      for (const l of navLinks) {
        if (!l.anchor) continue;
        const el = document.getElementById(l.anchor);
        if (el && el.getBoundingClientRect().top <= mid) cur = l.anchor;
      }
      /* the Press section sits on the home page too: highlight "Press" while it is on screen */
      const press = document.getElementById('news');
      if (press && press.getBoundingClientRect().top <= mid) cur = 'news';
      const contact = document.getElementById('contact');
      if (contact && contact.getBoundingClientRect().top <= mid) cur = 'contact';
      setActive(cur);
    };
    update();
    /* A page mounts AFTER the preloader / page transition, so the hero may not exist yet when this runs.
       Watch the DOM: the moment a hero appears (or the page changes) measure again, so the header is
       transparent from the first frame instead of waiting for the first scroll. */
    let raf = 0;
    const schedule = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    const observer = new MutationObserver(schedule);
    observer.observe(document.body, { childList: true, subtree: true });
    window.addEventListener('load', schedule);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('load', schedule);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [isHome, location.pathname]);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const go = (link: (typeof navLinks)[number]) => {
    setMenuOpen(false);
    if (link.route) {
      navigate(link.route);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (link.anchor === 'home') {
      if (isHome) window.scrollTo({ top: 0, behavior: 'smooth' });
      else navigate('/');
      return;
    }
    if (isHome) document.getElementById(link.anchor!)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    else {
      sessionStorage.setItem(SCROLL_KEY, link.anchor!);
      navigate('/');
    }
  };

  const solid = !overHero || menuOpen;

  const isActive = (l: (typeof navLinks)[number]) =>
    l.route ? location.pathname === l.route || (isHome && active === 'news') : isHome && active === l.anchor;

  return (
    <>
      <header
        /* Top of page: the Hero and PageBanner always use the dark palette (data-theme="dark"), in Light mode too,
           so the transparent header uses that same palette and stays readable on the photo.
           `!bg-transparent` is required: index.css paints background-color on every [data-theme="dark"] element,
           and that rule would otherwise beat bg-transparent and make the header an opaque bar.
           Scrolled: no override, so it follows the live Light / Dark tokens (toggle updates it instantly). */
        data-theme={overHero && !menuOpen ? 'dark' : undefined}
        className={`fixed top-0 left-0 right-0 z-[100] transition-[background-color,border-color,box-shadow,padding,backdrop-filter] duration-300 ease-in-out border-b
          ${solid ? 'bg-bg/95 backdrop-blur-md border-line shadow-[0_1px_24px_-12px_rgb(var(--c-shade)/0.5)] py-2.5' : '!bg-transparent backdrop-blur-none border-transparent shadow-none py-4'}`}
      >
        <div className="max-w-[1500px] mx-auto px-5 md:px-10 flex items-center justify-between gap-6">
          {/* left: logo */}
          <a
            href="/"
            onClick={(e) => { e.preventDefault(); go(navLinks[0]); }}
            aria-label="SRHP Films, home"
            className="shrink-0 relative z-[102]"
          >
            <img
              src={srhpLogo}
              alt="SRHP Films"
              className={`w-auto object-contain transition-all duration-500 ${solid ? 'h-9 md:h-11' : 'h-11 md:h-14'}`}
            />
          </a>

          {/* right: navigation (desktop) + theme switch + menu button (mobile) */}
          <div className="flex items-center gap-5 md:gap-9 lg:gap-12">
            <nav aria-label="Primary" className="hidden md:flex items-center gap-9 lg:gap-12">
              {navLinks.map((l) => {
                const on = isActive(l);
                return (
                  <a
                    key={l.name}
                    href={l.route ?? `/#${l.anchor}`}
                    onClick={(e) => { e.preventDefault(); go(l); }}
                    aria-current={on ? 'page' : undefined}
                    className={`group relative py-2 label-caps text-[15px] tracking-[0.25em] transition-colors duration-300 ${on ? 'text-gold-hi' : 'text-fg/80 hover:text-gold-hi'} ${solid ? '' : '[text-shadow:0_1px_14px_rgb(0_0_0/0.55)]'}`}
                  >
                    {l.name}
                    <span
                      aria-hidden
                      className={`absolute left-0 right-0 -bottom-0.5 h-px bg-gold origin-left transition-transform duration-500 ${on ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                    />
                  </a>
                );
              })}
            </nav>

            {/* light / dark switch - always visible, desktop and mobile */}
            <ThemeToggle />

            {/* menu button (mobile) */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="md:hidden relative z-[102] w-10 h-10 flex items-center justify-center"
            >
              <span className="flex flex-col gap-[5px]">
                <span className={`block h-px bg-gold transition-all duration-300 ${menuOpen ? 'w-6 translate-y-[6px] rotate-45' : 'w-6'}`} />
                <span className={`block h-px bg-gold transition-all duration-200 ${menuOpen ? 'opacity-0 w-6' : 'w-4 self-end'}`} />
                <span className={`block h-px bg-gold transition-all duration-300 ${menuOpen ? 'w-6 -translate-y-[6px] -rotate-45' : 'w-6'}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.65, ease: EASE }}
            className="md:hidden fixed inset-0 z-[99] bg-bg flex flex-col justify-center px-8"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {navLinks.map((l, i) => (
                <motion.a
                  key={l.name}
                  href={l.route ?? `/#${l.anchor}`}
                  onClick={(e) => { e.preventDefault(); go(l); }}
                  initial={{ opacity: 0, x: -30, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  transition={{ delay: 0.2 + i * 0.07, duration: 0.6, ease: EASE }}
                  className={`flex items-baseline gap-4 py-4 border-b border-gold/10 ${isActive(l) ? 'text-gold-hi' : 'text-fg/75'}`}
                >
                  <span className="label-caps text-xs tracking-[0.3em] text-gold/50">0{i + 1}</span>
                  <span className="heading-serif text-4xl leading-none">{l.name}</span>
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
