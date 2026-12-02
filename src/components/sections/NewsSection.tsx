// components/sections/NewsSection.tsx
//
// "Press & Festivals" section on the home page (copy: Page 4 — Press).
// Story blocks live in components/press/, content in data/pressData.ts.
import { useNavigate } from 'react-router-dom';
import { Reveal } from '../ui/Reveal';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { Eyebrow, H2, LEAD, WRAP, BLOCK } from '../ui/layout';
import { PressContent } from '../press/PressContent';
import { ArchiveCta } from '../press/ArchiveCta';
import { FESTIVAL_AWARDS, PRESS_COVERAGE, PRESS_INTRO } from '../../data/pressData';

export type { INewsData as NewsItem } from '../../data/newsData';

const STATS = [
  { n: FESTIVAL_AWARDS.length, label: 'Festival Recognitions' },
  { n: PRESS_COVERAGE.reduce((a, g) => a + g.items.length, 0), label: 'Press Features' },
  { n: 1, label: 'Cannes Appearance' },
];

export const NewsSection = () => {
  const navigate = useNavigate();

  return (
    <section id="news" className="relative bg-bg border-t border-line">
      {/* heading + figures */}
      <div className={`${WRAP} pt-16 md:pt-24 pb-4 md:pb-8`}>
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-10 lg:gap-16 items-end">
          <Reveal>
            <Eyebrow>Press Room</Eyebrow>
            <h2 className={`${H2} mt-5`}>
              Press &amp; <span className="italic text-gold">Festivals</span>
            </h2>
            <p className={`${LEAD} mt-5 max-w-[44ch]`}>{PRESS_INTRO}</p>
          </Reveal>

          <Reveal delay={0.08}>
            <dl className="grid grid-cols-3 border border-line bg-bg2">
              {STATS.map((s, i) => (
                <div key={s.label} className={`px-3 sm:px-6 py-6 md:py-8 hover:bg-gold/[0.06] transition-colors duration-300 ${i > 0 ? 'border-l border-line' : ''}`}>
                  <dd className="font-display text-fg text-4xl md:text-5xl leading-none"><AnimatedCounter from={0} to={s.n} duration={1.4} /></dd>
                  <dt className="label-caps tracking-[0.16em] text-[10px] sm:text-[11px] text-gold mt-3 leading-snug">{s.label}</dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>

      <PressContent />

      {/* archive */}
      <div className="bg-bg border-t border-line">
        <div className={`${WRAP} ${BLOCK}`}>
          <ArchiveCta onOpen={() => { navigate('/newsandevent'); window.scrollTo({ top: 0 }); }} />
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
