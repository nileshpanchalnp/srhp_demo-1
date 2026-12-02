import { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { Reveal } from '../ui/Reveal';
import { Laurel } from '../press/shared';
import { MAP_W, MAP_H, WORLD_DOTS, PIN_EVANS, PIN_UK } from '../../data/worldDots';
import portrait from '../../img/cropped-Director-2.png';
// Leadership photos. Sandip and Shravan use real portraits; Rita is still a placeholder —
// drop her photo into src/img/team/ and point the import below at it.
import ritaPhoto from '../../img/team/rita-patel-placeholder.svg';
import shravanPhoto from '../../img/team/shravan-tiwari.webp';

/* ──────────────────────────────────────────────────────────────
   Copy: SRHP Films website copy, "Page 2: About"
   ────────────────────────────────────────────────────────────── */

const INTRO =
  'Operating out of Evans, Georgia, SRHP Films is an American independent film production studio dedicated to making world-class art-house thrillers for global distribution. We exist to prove that independent filmmaking, when driven by discipline, sharp storytelling, and distinctive directorial vision, belongs on screens around the world.';

const HIGHLIGHT_PHRASES = [
  'Evans, Georgia', 'American independent film production studio', 'world-class art-house thrillers', 'global distribution', 'independent filmmaking', 'screens around the world',
];

const HOW_WE_WORK =
  'Every project at SRHP Films is built on a lean, focused independent structure. By keeping production agile and rooted in the American South, we put resources where they belong: on the screen, in the performances, and in the atmosphere.';

const PIPELINE = [
  { step: 'Development', where: 'Principal Photography in Georgia', note: 'Agile production, rooted in the American South.' },
  { step: 'Festival Premieres', where: 'Recognition on the circuit', note: 'Backed by festival recognition and market presence.' },
  { step: 'Worldwide Release', where: 'Theatrical, SVOD & AVOD', note: 'Every frame held to international theatrical and streaming standards.' },
];

const LEADERS = [
  {
    name: 'Sandip Patel',
    role: 'Founder & Producer',
    photo: portrait,
    focus: '50% 18%',
    bio: "Leads SRHP Films' production slate, financing, and international distribution partnerships, guiding projects from early development through global theatrical, SVOD, and AVOD release.",
  },
  {
    name: 'Rita Patel',
    role: 'Producer',
    photo: ritaPhoto,
    focus: '50% 30%',
    bio: "Oversees production operations and creative execution across the studio's slate, ensuring each feature maintains both artistic integrity and independent fiscal discipline.",
  },
  {
    name: 'Shravan Tiwari',
    role: 'Writer & Director',
    photo: shravanPhoto,
    focus: '50% 22%',
    bio: "The creative voice behind the studio's thriller slate, including Holy Ghost, Holy Father, Grace, and Sundown Town, bringing a restrained, atmospheric, character-first sensibility to genre filmmaking.",
  },
];

const GLOBAL_COPY =
  "While our studio is anchored in Georgia, our footprint is expanding internationally, with a UK office opening soon to support European distribution and co-productions. Our features have reached viewers across 39+ countries and major platforms including Amazon Prime Video and Tubi, backed by festival recognition and strategic worldwide distribution partnerships.";

const LOCATIONS = [
  ['Studio', 'Evans, Georgia', 'Headquarters'],
  ['Office', 'United Kingdom', 'Opening soon'],
  ['Audience', '39+ Countries', 'Prime Video · Tubi'],
];

const STATS: { label: string; value?: number; suffix?: string; text?: string }[] = [
  { label: 'Countries Reached', value: 39, suffix: '+' },
  { label: 'Festival Honours · Holy Father', value: 9 },
  { label: 'Titles on the Slate', value: 7 },
  { label: 'UK Office', text: 'Soon' },
];

const GENRES = ['Art-House Thrillers', 'Supernatural', 'Crime', 'Horror-Mystery', 'Independent'];
const PLATFORMS = ['Prime Video', 'Tubi', 'ZEE5', 'Netflix'];
const FACTS = ['Art-House Thrillers', 'Independent', 'Global Distribution', '39+ Countries'];

/** Split the intro into words, flagging the ones that belong to a highlighted phrase. */
const toWords = (text: string) => {
  const words = text.split(' ');
  const gold = new Array(words.length).fill(false);
  const clean = (w: string) => w.replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
  HIGHLIGHT_PHRASES.forEach((phrase) => {
    const p = phrase.split(' ').map(clean);
    for (let i = 0; i <= words.length - p.length; i++) {
      if (p.every((w, k) => clean(words[i + k]) === w)) for (let k = 0; k < p.length; k++) gold[i + k] = true;
    }
  });
  return words.map((w, i) => ({ w, gold: gold[i] }));
};
const WORDS = toWords(INTRO);

/* ──────────────────────────────────────────────────────────────
   Layout pieces shared by the four blocks, so every block has the same rhythm:
   same width, same padding, same eyebrow + heading + lead pattern.
   ────────────────────────────────────────────────────────────── */

const WRAP = 'max-w-7xl mx-auto px-5 sm:px-8';
const BLOCK = 'py-16 md:py-24';
const H2 = 'font-editorial text-fg leading-[1.1] tracking-tight text-[clamp(1.9rem,3.6vw,3.1rem)]';
const LEAD = 'heading-serif text-fg/80 text-lg md:text-xl leading-[1.65]';

const Eyebrow = ({ n, children }: { n: string; children: ReactNode }) => (
  <p className="label-caps text-gold text-xs sm:text-[13px] tracking-[0.3em] flex items-center gap-4">
    <span className="text-fg/45">{n}</span>
    <span aria-hidden className="w-8 sm:w-10 h-px bg-gold/60" />
    {children}
  </p>
);

const CORNERS = ['top-0 left-0 border-t border-l', 'top-0 right-0 border-t border-r', 'bottom-0 left-0 border-b border-l', 'bottom-0 right-0 border-b border-r'];

/* small line icons for the three production stages */
const StageIcon = ({ i }: { i: number }) => {
  if (i === 1) return <Laurel className="w-8 h-8 text-gold" />;
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-gold" aria-hidden>
      {i === 0 ? (
        <>
          <rect x="4" y="12" width="24" height="15" rx="1.5" />
          <path d="M4 12l3-6 6 1.2-3 5M13 7.2l6 1.2-3 3.6M19 8.4l6 1.2-3 2.4" />
        </>
      ) : (
        <>
          <circle cx="16" cy="16" r="12" />
          <ellipse cx="16" cy="16" rx="5.2" ry="12" />
          <path d="M4 16h24M6 9.5h20M6 22.5h20" />
        </>
      )}
    </svg>
  );
};

/* ── Leadership card: photo on top, name + role + description always visible ── */
const LeaderCard = ({ l, i }: { l: (typeof LEADERS)[number]; i: number }) => (
  <li className="h-full">
    <Reveal delay={i * 0.08} className="h-full">
      <article className="group h-full flex flex-col bg-surface border border-line hover:border-gold/60 hover:-translate-y-1 hover:shadow-xl hover:shadow-shade/20 transition-[transform,border-color,box-shadow] duration-500">
        <div className="relative aspect-[5/6] overflow-hidden bg-deep">
          <img
            src={l.photo}
            alt={l.name}
            loading="lazy"
            draggable={false}
            style={{ objectPosition: l.focus }}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </div>
        <div className="flex-1 p-6 md:p-7 border-t-2 border-gold/70">
          <p className="label-caps text-gold text-xs tracking-[0.25em]">{l.role}</p>
          <h4 className="font-display text-fg text-2xl leading-tight mt-2">{l.name}</h4>
          <p className="text-fg/70 text-[15px] leading-relaxed mt-4">{l.bio}</p>
        </div>
      </article>
    </Reveal>
  </li>
);

/* ── Dotted world map: Evans, Georgia  ->  UK office (opening soon) ── */
/* all land dots are drawn as ONE path (round caps), which is far lighter than ~1,500 separate circles */
const DOTS_PATH = WORLD_DOTS.map(([x, y]) => `M${x} ${y}h.01`).join('');

const WorldMap = () => {
  const reduce = useReducedMotion();
  const [ex, ey] = PIN_EVANS;
  const [ux, uy] = PIN_UK;
  const mx = (ex + ux) / 2;
  const my = Math.min(ey, uy) - 70;
  const arc = `M ${ex} ${ey} Q ${mx} ${my} ${ux} ${uy}`;
  return (
    <div className="relative border border-line bg-deep overflow-hidden">
      {CORNERS.map((c) => <span key={c} aria-hidden className={`absolute w-5 h-5 border-gold/60 ${c}`} />)}
      <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="relative block w-full h-auto" role="img" aria-label="World map: studio in Evans, Georgia, with a UK office opening soon">
        <path d={DOTS_PATH} className="stroke-fg/30" strokeWidth="4.6" strokeLinecap="round" fill="none" />
        {/* route */}
        <motion.path
          d={arc} fill="none" className="stroke-gold" strokeWidth="1.6" strokeDasharray="5 6" strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-15% 0px' }}
          transition={{ duration: 1.6, delay: 0.3, ease: 'easeInOut' }}
        />
        {/* UK pin (opening soon) */}
        <circle cx={ux} cy={uy} r="5" className="fill-deep stroke-gold-hi" strokeWidth="1.8" />
        {/* Evans pin (HQ) */}
        {!reduce && (
          <motion.circle cx={ex} cy={ey} r="6" fill="none" className="stroke-gold" strokeWidth="1.4"
            animate={{ r: [6, 24], opacity: [0.7, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }} />
        )}
        <circle cx={ex} cy={ey} r="6.5" className="fill-gold" />
      </svg>

      {/* labels sit on the pins (percent positions keep them locked to the map at every size) */}
      {[
        { x: ex, y: ey, k: 'Studio · HQ', v: 'Evans, Georgia', pos: '-translate-x-1/2 translate-y-4' },
        { x: ux, y: uy, k: 'Opening soon', v: 'United Kingdom', pos: 'translate-x-4 -translate-y-1/2' },
      ].map((p) => (
        <div key={p.v} className={`absolute ${p.pos} pointer-events-none`} style={{ left: `${(p.x / MAP_W) * 100}%`, top: `${(p.y / MAP_H) * 100}%` }}>
          <div className="border border-gold/50 bg-deep/90 px-2.5 py-1.5 sm:px-3.5 sm:py-2 whitespace-nowrap">
            <span className="block label-caps tracking-[0.2em] text-[8px] sm:text-[10px] text-gold">{p.k}</span>
            <span className="block font-display text-fg text-[11px] sm:text-sm">{p.v}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export const AboutSection = () => (
  <section id="about" className="relative bg-bg">

    {/* ═══ 01 · THE STUDIO ═══ */}
    <div className={`${WRAP} ${BLOCK}`}>
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-12 lg:gap-20 items-center">
        {/* portrait */}
        <Reveal className="w-full max-w-sm sm:max-w-md mx-auto lg:max-w-none">
          <figure>
            <div className="relative aspect-[4/5]">
              <div className="absolute inset-0 overflow-hidden bg-bg2">
                <img src={portrait} alt="Sandip Patel, Founder and Producer of SRHP Films" className="absolute inset-0 w-full h-full object-cover" />
              </div>
              {CORNERS.map((c) => <span key={c} aria-hidden className={`absolute -m-2.5 w-7 h-7 border-gold/70 ${c}`} />)}
            </div>
            <figcaption className="mt-6">
              <span className="block font-display text-fg text-lg leading-tight">Sandip Patel</span>
              <span className="block label-caps tracking-[0.25em] text-[11px] text-gold mt-1.5">Founder &amp; Producer</span>
            </figcaption>
          </figure>
        </Reveal>

        {/* statement */}
        <div>
          <Reveal>
            <p className="label-caps text-gold text-xs sm:text-[13px] tracking-[0.3em] flex items-center gap-4">
              <span aria-hidden className="w-8 sm:w-10 h-px bg-gold/60" />
              About SRHP Films · Evans, Georgia
            </p>
            <h2 className={`${H2} mt-5 text-[clamp(2.1rem,4.2vw,3.7rem)]`}>
              <span className="block">An Independent Studio</span>
              <span className="block italic text-gold">Built for Global Cinema.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="heading-serif text-fg/85 text-xl md:text-[1.4rem] leading-[1.6] max-w-[58ch] mt-6 md:mt-8">
              {WORDS.map((x, i) => (
                <span key={i} className={x.gold ? 'text-gold font-medium' : undefined}>{x.w}{' '}</span>
              ))}
            </p>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {FACTS.map((t) => (
                <li key={t} className="label-caps tracking-[0.18em] text-[11px] text-gold border border-gold/40 bg-gold/[0.06] hover:bg-gold/[0.14] hover:border-gold transition-colors duration-300 px-3.5 py-2">{t}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </div>

    {/* ═══ 02 · HOW WE WORK ═══ */}
    <div className="bg-bg2 border-y border-line">
      <div className={`${WRAP} ${BLOCK}`}>
        <Reveal><Eyebrow n="02">How We Work</Eyebrow></Reveal>
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-20 items-end">
          <Reveal>
            <h3 className={H2}>
              <span className="block">Lean. Focused.</span>
              <span className="block italic text-gold">Independent.</span>
            </h3>
          </Reveal>
          <Reveal delay={0.08}><p className={`${LEAD} max-w-[52ch]`}>{HOW_WE_WORK}</p></Reveal>
        </div>

        <ol className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {PIPELINE.map((s, i) => (
            <li key={s.step}>
              <Reveal delay={i * 0.08} className="h-full">
                <div className="group relative h-full overflow-hidden bg-bg border border-line hover:border-gold/60 hover:-translate-y-1 hover:shadow-xl hover:shadow-shade/20 transition-[transform,border-color,box-shadow] duration-500 p-6 md:p-8">
                  <span aria-hidden className="absolute top-0 left-0 h-[2px] w-0 group-hover:w-full bg-gold transition-[width] duration-500" />
                  <div className="flex items-center justify-between">
                    <StageIcon i={i} />
                    <span className="font-display text-3xl text-fg/20 group-hover:text-gold/60 transition-colors duration-500">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h4 className="font-display text-fg text-xl md:text-2xl tracking-wide mt-6">{s.step}</h4>
                  <p className="label-caps text-gold tracking-[0.2em] text-[11px] mt-2">{s.where}</p>
                  <p className="text-fg/70 text-[15px] leading-relaxed mt-4">{s.note}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        {/* the ethos, set as a pull-quote */}
        <Reveal>
          <blockquote className="mt-14 md:mt-20 border-y border-gold/25 py-8 md:py-10 text-center">
            <p className="font-editorial italic text-fg leading-tight text-[clamp(1.4rem,3vw,2.4rem)]">
              On the screen. <span className="text-gold">In the performances.</span> In the atmosphere.
            </p>
          </blockquote>
        </Reveal>
      </div>
    </div>

    {/* ═══ 03 · LEADERSHIP ═══ */}
    <div className={`${WRAP} ${BLOCK}`}>
      <Reveal>
        <Eyebrow n="03">Leadership</Eyebrow>
        <h3 className={`${H2} mt-6`}>The people behind the slate.</h3>
      </Reveal>
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 mt-10 md:mt-12">
        {LEADERS.map((l, i) => <LeaderCard key={l.name} l={l} i={i} />)}
      </ul>
    </div>

    {/* ═══ 04 · FROM GEORGIA TO THE WORLD ═══ */}
    <div className="bg-bg2 border-t border-line">
      <div className={`${WRAP} ${BLOCK}`}>
        <Reveal><Eyebrow n="04">From Georgia to the World</Eyebrow></Reveal>
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-10 lg:gap-14 items-center">
          <div>
            <Reveal>
              <h3 className={H2}>
                <span className="block">Anchored in Georgia.</span>
                <span className="block italic text-gold">Expanding worldwide.</span>
              </h3>
              <p className={`${LEAD} mt-6`}>{GLOBAL_COPY}</p>
            </Reveal>
            <ul className="mt-8 flex flex-col gap-3">
              {LOCATIONS.map(([k, v, n], i) => (
                <li key={k}>
                  <Reveal delay={i * 0.06}>
                    <div className="flex items-center gap-4 border-l-2 border-gold/50 hover:border-gold pl-4 py-1 transition-colors duration-300">
                      <span className="label-caps tracking-[0.25em] text-[11px] text-gold w-24 shrink-0">{k}</span>
                      <span className="font-display text-fg text-lg">{v}</span>
                      <span className="hidden sm:block ml-auto label-caps tracking-[0.2em] text-[10px] text-fg/55">{n}</span>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
          <Reveal><WorldMap /></Reveal>
        </div>

        {/* figures */}
        <Reveal className="mt-12 md:mt-16">
          <dl className="grid grid-cols-2 lg:grid-cols-4 bg-bg border border-line">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className={`group px-5 sm:px-8 py-7 hover:bg-gold/[0.06] transition-colors duration-300 border-line ${i % 2 === 1 ? 'border-l' : ''} ${i > 0 ? 'lg:border-l' : ''} ${i > 1 ? 'border-t lg:border-t-0' : ''}`}
              >
                <dd className="font-display text-4xl md:text-5xl text-fg leading-none group-hover:text-gold transition-colors duration-300">
                  {s.text ?? <><AnimatedCounter from={0} to={s.value ?? 0} />{s.suffix}</>}
                </dd>
                <dt className="label-caps text-gold tracking-[0.2em] text-[11px] sm:text-xs mt-3">{s.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* genres + platforms, as plain labelled rows */}
        <Reveal className="mt-10 md:mt-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14">
            <div>
              <p className="label-caps text-fg/55 tracking-[0.25em] text-[11px]">Genres</p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {GENRES.map((g) => (
                  <li key={g} className="text-fg/85 text-sm border border-line hover:border-gold hover:text-gold transition-colors duration-300 px-4 py-2">{g}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label-caps text-fg/55 tracking-[0.25em] text-[11px]">Available on</p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {PLATFORMS.map((p) => (
                  <li key={p} className="font-editorial italic text-fg/85 text-lg border border-line hover:border-gold hover:text-gold transition-colors duration-300 px-4 py-1.5">{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);
