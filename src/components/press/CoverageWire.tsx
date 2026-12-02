// "Selected Press Coverage": the articles, grouped by period, as plain rows with a small thumbnail.
import { Reveal } from '../ui/Reveal';
import { Eyebrow, H2 } from '../ui/layout';
import { PRESS_COVERAGE } from '../../data/pressData';
import { ArrowUpRight } from './shared';

const TOTAL = PRESS_COVERAGE.reduce((a, g) => a + g.items.length, 0);

export const CoverageWire = () => (
  <div>
    <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">
      <div>
        <Eyebrow>In the Press</Eyebrow>
        <h3 className={`${H2} mt-5`}>
          Selected <span className="italic text-gold">Press Coverage</span>
        </h3>
      </div>
      <p className="label-caps tracking-[0.22em] text-xs text-muted">{TOTAL} features · {PRESS_COVERAGE.length} chapters</p>
    </Reveal>

    <div className="mt-10 md:mt-14 space-y-12 md:space-y-16">
      {PRESS_COVERAGE.map((g) => (
        <div key={g.period} className="grid grid-cols-1 lg:grid-cols-[16rem_minmax(0,1fr)] gap-5 lg:gap-12">
          <Reveal className="self-start">
            <p className="font-editorial text-fg text-[clamp(1.6rem,2.4vw,2.1rem)] leading-tight">{g.period}</p>
            <span aria-hidden className="block h-[2px] w-10 bg-gold my-3" />
            <p className="label-caps tracking-[0.18em] text-xs text-gold leading-relaxed">{g.topic}</p>
          </Reveal>

          <ul className="border-t border-line">
            {g.items.map((it) => (
              <li key={it.url} className="border-b border-line">
                <Reveal>
                  <a
                    href={it.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex items-center gap-4 md:gap-6 py-5 px-2 md:px-4 hover:bg-gold/[0.06] transition-colors duration-300"
                  >
                    <span aria-hidden className="absolute left-0 inset-y-0 w-[3px] bg-gold scale-y-0 group-hover:scale-y-100 transition-transform duration-300" />
                    <span className="hidden sm:block relative shrink-0 w-20 h-16 overflow-hidden bg-deep border border-line">
                      {it.image ? (
                        <img src={it.image} alt="" loading="lazy" draggable={false} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      ) : (
                        <span className="absolute inset-0 flex items-center justify-center font-display text-gold/70 text-lg">{it.publication.charAt(0)}</span>
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block label-caps tracking-[0.22em] text-[11px] text-gold">{it.publication}</span>
                      <span className="block font-editorial text-fg group-hover:text-gold transition-colors duration-300 text-base md:text-xl leading-snug mt-1.5">{it.headline}</span>
                    </span>
                    <span aria-hidden className="shrink-0 w-10 h-10 rounded-full border border-line group-hover:border-gold group-hover:bg-gold text-fg/70 group-hover:text-on-gold flex items-center justify-center transition-colors duration-300">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </div>
);
