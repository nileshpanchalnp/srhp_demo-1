// "Festival Recognitions": Holy Father's festival awards as a clean ledger.
// Poster + two figures on the left, a festival / recognition table on the right.
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { Reveal } from '../ui/Reveal';
import { Eyebrow, H2 } from '../ui/layout';
import { FESTIVAL_AWARDS, HOLY_FATHER } from '../../data/pressData';
import { ArrowUpRight } from './shared';
import holyFatherPoster from '../../img/films/holy-father-poster.jpeg';

const WINS = FESTIVAL_AWARDS.filter((a) => a.status !== 'Honorable Mention').length;
const MENTIONS = FESTIVAL_AWARDS.length - WINS;

const Trophy = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0V4zM17 5h3v2a3 3 0 01-3 3M7 5H4v2a3 3 0 003 3" />
  </svg>
);
const Medal = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M12 15a5 5 0 100-10 5 5 0 000 10zM8.5 14L7 21l5-3 5 3-1.5-7" />
  </svg>
);

export const FestivalCircuit = () => (
  <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] gap-12 lg:gap-16 items-start">
    {/* left: poster + figures */}
    <Reveal className="lg:sticky lg:top-28">
      <Eyebrow>Festival Circuit</Eyebrow>
      <h3 className={`${H2} mt-5`}>
        <span className="block">{HOLY_FATHER.title}</span>
        <span className="block italic text-gold">Award Winner</span>
      </h3>

      <div className="mt-8 grid grid-cols-[minmax(0,10.5rem)_1fr] sm:grid-cols-[minmax(0,12.5rem)_1fr] gap-6 sm:gap-8 items-end">
        <div className="relative aspect-[2/3] overflow-hidden bg-deep border border-line hover:border-gold/60 transition-colors duration-500">
          <img src={holyFatherPoster} alt="Holy Father, official poster" loading="lazy" draggable={false} className="absolute inset-0 w-full h-full object-cover" />
        </div>
        <dl className="flex flex-col gap-8">
          <div>
            <dd className="font-display text-fg leading-none text-5xl sm:text-6xl"><AnimatedCounter from={0} to={WINS} duration={1.4} /></dd>
            <dt className="label-caps tracking-[0.22em] text-[11px] sm:text-xs text-gold mt-3">Festival Wins</dt>
          </div>
          <div>
            <dd className="font-display text-fg leading-none text-5xl sm:text-6xl"><AnimatedCounter from={0} to={MENTIONS} duration={1.2} /></dd>
            <dt className="label-caps tracking-[0.22em] text-[11px] sm:text-xs text-gold mt-3">Honorable Mention</dt>
          </div>
        </dl>
      </div>

      <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3">
        {[{ l: `Source: ${HOLY_FATHER.sourceLabel}`, u: HOLY_FATHER.trailerUrl }, { l: 'Official Site', u: HOLY_FATHER.officialSite }].map((x) => (
          <a
            key={x.l}
            href={x.u}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 label-caps tracking-[0.2em] text-xs text-fg/75 hover:text-gold transition-colors duration-300"
          >
            {x.l}
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        ))}
      </div>
    </Reveal>

    {/* right: ledger */}
    <Reveal delay={0.08}>
      <div className="border border-line bg-surface/40">
        <div className="hidden md:grid grid-cols-[3rem_1fr_1fr] gap-x-4 px-5 py-4 border-b border-line label-caps tracking-[0.25em] text-[11px] text-gold">
          <span aria-hidden />
          <span>Festival</span>
          <span>Recognition</span>
        </div>
        <ul>
          {FESTIVAL_AWARDS.map((a, i) => {
            const honorable = a.status === 'Honorable Mention';
            return (
              <li key={a.festival} className="group relative border-b border-line last:border-b-0 hover:bg-gold/[0.06] transition-colors duration-300">
                <span aria-hidden className="absolute left-0 inset-y-0 w-[3px] bg-gold scale-y-0 group-hover:scale-y-100 transition-transform duration-300" />
                <div className="grid grid-cols-[2rem_1fr] md:grid-cols-[3rem_1fr_1fr] gap-x-4 gap-y-1.5 items-start md:items-center px-5 py-4 md:py-5">
                  <span className="label-caps tracking-[0.2em] text-xs text-fg/45 pt-1 md:pt-0 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <h4 className="font-editorial text-fg text-lg leading-snug">
                    {a.festival}
                    {a.note && <span className="block text-sm text-fg/60 mt-0.5">{a.note}</span>}
                  </h4>
                  <p className="col-start-2 md:col-start-auto flex items-start gap-3 text-gold">
                    <span className="mt-[3px] shrink-0">{honorable ? <Medal className="w-[1.1rem] h-[1.1rem]" /> : <Trophy className="w-[1.1rem] h-[1.1rem]" />}</span>
                    <span className="font-editorial text-base leading-snug">
                      <strong className="font-semibold text-gold">{a.status}</strong>
                      {a.category && <span className="text-fg/75"> — {a.category}</span>}
                    </span>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Reveal>
  </div>
);
