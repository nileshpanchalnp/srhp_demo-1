// data/pressData.ts
//
// Press & Festivals content, taken from the approved website copy
// ("Page 4: Press" and "Page 5: Contact"). Edit this file to add or
// reorder festival recognitions or press coverage — no component changes needed.

import { NEWS } from './newsData';

export const PRESS_INTRO = 'Festival recognitions, awards, and industry coverage from SRHP Films.';

/* ── Holy Father — festival awards & recognition ─────────────────────────── */

export type AwardStatus = 'Winner' | 'Honorable Mention' | 'Award Winner';

export interface FestivalAward {
  festival: string;
  /** edition / city shown in smaller type, e.g. "Toronto" */
  note?: string;
  status: AwardStatus;
  /** category won, e.g. "Best Director & Best Actor" */
  category?: string;
}

export const HOLY_FATHER = {
  title: 'Holy Father',
  tagline: 'Festival Award Winner | Upcoming Streaming Release',
  trailerUrl: 'https://www.youtube.com/watch?v=qZQBUop20QA',
  officialSite: 'https://holyfathermovie.com/',
  sourceLabel: 'Holy Father Official Trailer',
};

export const FESTIVAL_AWARDS: FestivalAward[] = [
  { festival: 'AltFF Alternative Film Festival', note: 'Toronto', status: 'Winner', category: 'Best Director & Best Actor' },
  { festival: 'Couch Film Festival', status: 'Winner', category: 'Best Actor' },
  { festival: 'Los Angeles Movie and Music Video Awards', status: 'Winner', category: 'Best Feature Film' },
  { festival: 'Stockholm City Film Festival', note: 'June 2026 Edition', status: 'Honorable Mention', category: 'Best Picture' },
  { festival: 'Hallucinea Film Festival', status: 'Winner', category: 'Best Thriller Feature Film' },
  { festival: 'Anatolia International Film Festival', status: 'Winner', category: 'Best Feature Film' },
  { festival: 'Purgatory Film Festival', status: 'Award Winner' },
  { festival: 'London International Film Festival & Arts Academy', status: 'Winner', category: 'Best Screenplay Writer' },
  { festival: 'France International Film Festival & Arts Academy', status: 'Winner', category: 'Best Screenplay Writer' },
];

/* ── Major market appearances ────────────────────────────────────────────── */

const BS_LINK = 'https://www.business-standard.com/entertainment/cannes-2026-who-is-sandip-patel-indian-origin-filmmaker-in-spotlight-nc-126052700692_1.html';
const DPIFF_LINK = 'https://dpiff.in/news/sandip-patel-indian-origin-filmmaker-takes-srhp-films-to-cannes-2026/';

export const MARKET_APPEARANCE = {
  event: 'Cannes Film Festival',
  date: 'May 2026',
  text:
    'Producer Sandip Patel represented SRHP Films in Cannes, presenting Holy Father and Sundown Town to international buyers and distributors.',
  links: [
    { label: 'Business Standard', url: BS_LINK },
    { label: 'DPIFF', url: DPIFF_LINK },
  ],
  badge: {
    role: 'Producer',
    name: 'Sandip Patel',
    org: 'SRHP Films',
    presenting: ['Holy Father', 'Sundown Town'],
  },
  /** reuses the photo already filed with the matching press item */
  image: NEWS.find((n) => n.link === BS_LINK)?.img ?? NEWS.find((n) => n.link === DPIFF_LINK)?.img ?? null,
};

/* ── Selected press coverage ─────────────────────────────────────────────── */

export interface CoverageItem { publication: string; headline: string; url: string; image?: string | null }
export interface CoverageGroup { period: string; topic: string; items: CoverageItem[] }

export const PRESS_COVERAGE: CoverageGroup[] = [
  {
    period: 'November 2026',
    topic: 'Grace First-Look Poster & Production Completion',
    items: [
      {
        publication: 'NewzDaddy',
        headline: 'Shravan Tiwari Takes On Supernatural Storytelling With English Film ‘Grace’',
        url: 'https://www.newzdaddy.com/shravan-tiwari-takes-on-supernatural-storytelling-with-english-film-grace/',
      },
      {
        publication: 'BollywoodMascot',
        headline: 'Shravan Tiwari Brings Mystery in Upcoming Film ‘Grace’',
        url: 'https://bollywoodmascot.com/lifestyle/shravan-tiwari-brings-faith-fear-and-mystery-together-in-upcoming-film-grace',
      },
    ],
  },
  {
    period: 'July–August 2026',
    topic: 'Holy Father Industry Coverage',
    items: [
      {
        publication: 'Minutemen52',
        headline: 'SRHP Films Presents ‘Holy Father’, a Horror Thriller Led by Eric Roberts',
        url: 'https://www.minutemen52.com/2026/07/19/srhp-films-presents-holy-father-a-horror-thriller-led-by-eric-roberts/',
      },
      {
        publication: 'CultureBuzz',
        headline: 'Eric Roberts Leads Supernatural Crime Thriller ‘Holy Father’',
        url: 'https://www.culturebuzz.net/eric-roberts-leads-supernatural-crime-thriller-holy-father-a-dark-investigation-into-faith-possession-and-the-unknown/',
      },
    ],
  },
  {
    period: 'May 2026',
    topic: 'Cannes & Sundown Town',
    items: [
      { publication: 'Business Standard', headline: 'Cannes 2026 — Sandip Patel in Spotlight', url: BS_LINK },
      { publication: 'DPIFF', headline: 'Sandip Patel Takes SRHP Films to Cannes 2026', url: DPIFF_LINK },
    ],
  },
  {
    period: '2025',
    topic: 'Holy Father & Holy Ghost Announcements',
    items: [
      {
        publication: 'PR Newswire',
        headline: 'Oscar-Nominated Eric Roberts Stars in Horror Thriller ‘Holy Father’',
        url: 'https://www.prnewswire.com/news-releases/oscar-nominated-eric-roberts-stars-in-horror-thriller-holy-father-302626863.html',
      },
      {
        publication: 'Georgia Entertainment',
        headline: 'Eric Roberts Stars in ‘Holy Father,’ Now Filming in Lincolnton, GA',
        url: 'https://www.georgiaentertainment.com/2025/09/eric-roberts-stars-in-holy-father-now-filming-in-lincolnton-ga-and-surrounding-areas/',
      },
      {
        publication: 'The Numbers',
        headline: '‘Holy Ghost’ (2025) Release & Box Office',
        url: 'https://www.the-numbers.com/movie/Holy-Ghost-(2025)',
      },
    ],
  },
];

/* ── Media & EPK requests ────────────────────────────────────────────────── */

/** attach the matching archive photo (when one is filed) to each coverage item */
PRESS_COVERAGE.forEach((g) => g.items.forEach((it) => { it.image = NEWS.find((n) => n.link === it.url)?.img ?? null; }));

export const EPK = {
  email: 'sandip@srhpfilms.com',
  text: 'For interviews, screeners, high-resolution stills, or press kits, contact',
  items: ['Interviews', 'Screeners', 'High-Res Stills', 'Press Kits'] as const,
};

/* ── Contact ─────────────────────────────────────────────────────────────── */

export const CONTACT = {
  intro: 'For distribution, festival screeners, co-productions, or press inquiries, reach out to our Georgia studio.',
  company: 'SR & HP Films LLC',
  addressLines: ['4277 Washington Road, Suite D', 'Evans, GA 30809', 'USA'],
  email: 'sandip@srhpfilms.com',
  phone: '+1 (706) 513-7952',
  phoneHref: 'tel:+17065137952',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=4277+Washington+Road+Suite+D+Evans+GA+30809',
};

export type InquiryType = 'Distribution' | 'Press' | 'Production' | 'General';
export const INQUIRY_TYPES: InquiryType[] = ['Distribution', 'Press', 'Production', 'General'];

export const DIRECT_INQUIRIES: { type: InquiryType; title: string; text: string }[] = [
  { type: 'Distribution', title: 'Distribution & Licensing', text: 'Global theatrical, SVOD, TVOD, and AVOD acquisitions' },
  { type: 'Press',        title: 'Press & Festivals',        text: 'Screeners, interviews, and electronic press kits (EPK)' },
  { type: 'Production',   title: 'Production & Collaborations', text: 'Script submissions, co-productions, and general inquiries' },
];
