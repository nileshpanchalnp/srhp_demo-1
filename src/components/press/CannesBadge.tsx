// "Major Market Appearances": Cannes, as a photo card next to the story.
import { Reveal } from '../ui/Reveal';
import { Eyebrow, H2, LEAD } from '../ui/layout';
import { btnOutline } from '../ui/buttonStyles';
import { MARKET_APPEARANCE as m } from '../../data/pressData';
import { ArrowUpRight } from './shared';

const CORNERS = ['top-0 left-0 border-t border-l', 'top-0 right-0 border-t border-r', 'bottom-0 left-0 border-b border-l', 'bottom-0 right-0 border-b border-r'];

export const CannesBadge = () => (
  <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] gap-12 lg:gap-16 items-center">
    <Reveal>
      <Eyebrow>Major Market Appearances</Eyebrow>
      <h3 className={`${H2} mt-5`}>
        <span className="block">{m.event}</span>
        <span className="block italic text-gold">{m.date}</span>
      </h3>
      <p className={`${LEAD} mt-6 max-w-[48ch]`}>{m.text}</p>
      <div className="flex flex-wrap gap-3 mt-8">
        {m.links.map((l) => (
          <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer" className={btnOutline}>
            {l.label}
            <ArrowUpRight className="w-4 h-4" />
          </a>
        ))}
      </div>
    </Reveal>

    <Reveal delay={0.08}>
      <figure className="relative">
        <div className="relative aspect-[4/3] overflow-hidden bg-deep border border-line">
          {m.image ? (
            <img src={m.image} alt="Sandip Patel at the Cannes Film Festival" loading="lazy" draggable={false} className="absolute inset-0 w-full h-full object-cover" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center font-display text-fg/20 text-4xl tracking-[0.2em]">CANNES</div>
          )}
          {CORNERS.map((c) => <span key={c} aria-hidden className={`absolute m-3 w-5 h-5 border-gold/80 ${c}`} />)}
        </div>
        <figcaption className="mt-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <span>
            <span className="block font-display text-fg text-xl leading-tight">{m.badge.name}</span>
            <span className="block label-caps tracking-[0.22em] text-[11px] text-gold mt-1.5">{m.badge.role}, {m.badge.org}</span>
          </span>
          <span className="flex flex-wrap gap-2">
            {m.badge.presenting.map((f) => (
              <span key={f} className="label-caps tracking-[0.16em] text-[11px] text-fg/80 border border-line px-3 py-1.5">{f}</span>
            ))}
          </span>
        </figcaption>
      </figure>
    </Reveal>
  </div>
);
