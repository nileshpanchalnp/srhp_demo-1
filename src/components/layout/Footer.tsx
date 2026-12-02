import { Link, useLocation, useNavigate } from 'react-router-dom';
import srhpLogo from '../../img/srhp_logo.webp';
import Company_Logo from '../../img/sattvion_logo_one.png';
import { CONTACT } from '../../data/pressData';

/* same hand-off the header uses: remember the anchor, go home, the header scrolls to it */
const SCROLL_KEY = 'navbar_pending_scroll';

const NAV = [
  { name: 'Home',    anchor: 'home',    route: null as string | null },
  { name: 'About',   anchor: 'about',   route: null },
  { name: 'Films',   anchor: 'films',   route: null },
  { name: 'Press',   anchor: null,      route: '/newsandevent' },
  { name: 'Contact', anchor: 'contact', route: null },
];

const SOCIAL = [
  { name: 'IMDb',    href: 'https://www.imdb.com/name/nm10311957' },
  { name: 'YouTube', href: 'https://www.youtube.com/@SRHPFilms' },
];

const HEAD = 'label-caps text-[11px] tracking-[0.3em] text-gold mb-5';
const LINK = 'group relative inline-block text-[15px] text-fg/75 hover:text-gold transition-colors duration-300';

export const Footer = () => {
  const year = new Date().getFullYear();
  const navigate = useNavigate();
  const isHome = useLocation().pathname === '/';

  const go = (l: (typeof NAV)[number]) => {
    if (l.route) { navigate(l.route); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    if (l.anchor === 'home') {
      if (isHome) window.scrollTo({ top: 0, behavior: 'smooth' }); else navigate('/');
      return;
    }
    if (isHome) document.getElementById(l.anchor!)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    else { sessionStorage.setItem(SCROLL_KEY, l.anchor!); navigate('/'); }
  };

  return (
    <footer className="relative bg-bg border-t border-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 md:pt-16 pb-8">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.3fr_1fr] gap-10 lg:gap-14">

          {/* brand */}
          <div>
            <Link to="/" aria-label="SRHP Films, home" onClick={(e) => { e.preventDefault(); go(NAV[0]); }} className="inline-block">
              <img src={srhpLogo} alt="SRHP Films" className="h-12 w-auto object-contain" />
            </Link>
            <p className="text-fg/65 text-[15px] leading-relaxed mt-5 max-w-[34ch]">
              An independent film production studio making world-class thrillers for global distribution.
            </p>
          </div>

          {/* explore */}
          <nav aria-label="Footer">
            <p className={HEAD}>Explore</p>
            <ul className="space-y-3">
              {NAV.map((l) => (
                <li key={l.name}>
                  <a href={l.route ?? `/#${l.anchor}`} onClick={(e) => { e.preventDefault(); go(l); }} className={LINK}>
                    {l.name}
                    <span aria-hidden className="absolute left-0 -bottom-0.5 h-px w-full bg-gold origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* contact */}
          <div>
            <p className={HEAD}>Studio</p>
            <address className="not-italic text-[15px] text-fg/75 leading-relaxed space-y-3">
              <p>
                {CONTACT.addressLines.map((l) => <span key={l} className="block">{l}</span>)}
              </p>
              <p>
                <a href={`mailto:${CONTACT.email}`} className="block hover:text-gold transition-colors duration-300 break-all">{CONTACT.email}</a>
                <a href={CONTACT.phoneHref} className="block hover:text-gold transition-colors duration-300">{CONTACT.phone}</a>
              </p>
            </address>
          </div>

          {/* follow */}
          <div>
            <p className={HEAD}>Follow</p>
            <ul className="space-y-3">
              {SOCIAL.map((s) => (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={LINK}>
                    {s.name} <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-12 pt-6 border-t border-line flex flex-col md:flex-row items-center justify-between gap-4 text-[12px] text-muted">
          <p className="tracking-wide">© {year} SR &amp; HP Films LLC. All rights reserved.</p>

          <div className="flex items-center gap-6 tracking-wide">
            <Link to="/terms" className="hover:text-gold transition-colors duration-300">Terms &amp; Conditions</Link>
            <Link to="/privacy" className="hover:text-gold transition-colors duration-300">Privacy Policy</Link>
          </div>

          <a
            href="https://digi.sattvion.com/" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 tracking-wide hover:text-gold transition-colors duration-300"
          >
            Powered by Sattvion Digi Solutions
            <img src={Company_Logo} alt="" className="h-5 w-auto object-contain" />
          </a>
        </div>
      </div>
    </footer>
  );
};
