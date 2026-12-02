// "Complete Press Archive" call to action: counts, a few outlets, and a row of real article photos.
import { Reveal } from '../ui/Reveal';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { Eyebrow } from '../ui/layout';
import { btnPrimary } from '../ui/buttonStyles';
import { NEWS } from '../../data/newsData';

interface Props { onOpen: () => void }

const THUMBS = NEWS.filter((n) => n.img).slice(0, 4);
const OUTLETS = Array.from(new Set(NEWS.map((n) => n.publication)));
const YEARS = NEWS.map((n) => Number(n.year)).filter(Boolean);
const SPAN = YEARS.length ? `${Math.min(...YEARS)} – ${Math.max(...YEARS)}` : '';

export const ArchiveCta = ({ onOpen }: Props) => (
  <Reveal>
    <div className="relative bg-surface/60 border border-line grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
      <span aria-hidden className="absolute top-0 inset-x-0 h-[3px] bg-gold" />
      <div className="px-6 md:px-12 py-10 md:py-14">
        <Eyebrow>The Archive</Eyebrow>
        <h3 className="font-editorial text-fg leading-[1.1] tracking-tight text-[clamp(1.9rem,3.6vw,3.1rem)] mt-5">Complete Press Archive</h3>

        <dl className="flex items-end gap-6 sm:gap-8 mt-7">
          <div>
            <dd className="font-display text-fg text-5xl leading-none"><AnimatedCounter from={0} to={NEWS.length} duration={1.4} /></dd>
            <dt className="label-caps tracking-[0.22em] text-[11px] text-gold mt-2">Articles</dt>
          </div>
          <span aria-hidden className="w-px h-12 bg-line" />
          <div>
            <dd className="font-display text-fg text-5xl leading-none"><AnimatedCounter from={0} to={OUTLETS.length} duration={1.4} /></dd>
            <dt className="label-caps tracking-[0.22em] text-[11px] text-gold mt-2">Publications</dt>
          </div>
          {SPAN && (
            <>
              <span aria-hidden className="hidden sm:block w-px h-12 bg-line" />
              <p className="hidden sm:block label-caps tracking-[0.22em] text-[11px] text-fg/65 pb-1">{SPAN}</p>
            </>
          )}
        </dl>

        <ul className="flex flex-wrap gap-2 mt-7">
          {OUTLETS.slice(0, 5).map((o) => (
            <li key={o} className="label-caps tracking-[0.14em] text-[10px] text-fg/75 border border-line px-2.5 py-1">{o}</li>
          ))}
          {OUTLETS.length > 5 && <li className="label-caps tracking-[0.14em] text-[10px] text-gold border border-gold/40 px-2.5 py-1">+{OUTLETS.length - 5} more</li>}
        </ul>

        <button type="button" onClick={onOpen} aria-label={`Open the complete press archive, ${NEWS.length} articles`} className={`${btnPrimary} mt-9`}>
          Open the Archive <span aria-hidden>→</span>
        </button>
      </div>

      <button
        type="button"
        onClick={onOpen}
        tabIndex={-1}
        aria-hidden
        className="interactive-card group hidden lg:grid grid-cols-2 gap-px bg-line border-l border-line overflow-hidden"
      >
        {THUMBS.map((n) => (
          <span key={n.id} className="relative block overflow-hidden bg-deep">
            <img src={n.img as string} alt="" loading="lazy" draggable={false} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-cine-ink/85 to-transparent pt-8 pb-2 px-3 label-caps text-[9px] tracking-[0.16em] text-cine-paper">{n.publication}</span>
          </span>
        ))}
      </button>
    </div>
  </Reveal>
);
