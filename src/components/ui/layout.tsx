import { ReactNode } from 'react';
import { Reveal } from './Reveal';

/**
 * Shared page rhythm for every section (same values the About section uses),
 * so Films, Press and the next sections all line up: same width, same padding,
 * same eyebrow + heading + lead pattern.
 */
export const WRAP = 'max-w-7xl mx-auto px-5 sm:px-8';
export const BLOCK = 'py-16 md:py-24';
export const H2 = 'font-editorial text-fg leading-[1.1] tracking-tight text-[clamp(1.9rem,3.6vw,3.1rem)]';
export const H3 = 'font-editorial text-fg leading-[1.15] tracking-tight text-[clamp(1.5rem,2.6vw,2.2rem)]';
export const LEAD = 'heading-serif text-fg/80 text-lg md:text-xl leading-[1.65]';

/** Small label above a heading. `n` is only for blocks that really are numbered steps. */
export const Eyebrow = ({ n, children }: { n?: string; children: ReactNode }) => (
  <p className="label-caps text-gold text-xs sm:text-[13px] tracking-[0.3em] flex items-center gap-4">
    {n && <span className="text-fg/45">{n}</span>}
    <span aria-hidden className="w-8 sm:w-10 h-px bg-gold/60" />
    {children}
  </p>
);

interface HeadProps {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  /** right-hand action (a button or link) */
  action?: ReactNode;
  as?: 'h2' | 'h3';
}

/** Eyebrow + heading + optional lead + optional action: the one heading block used by every section. */
export const SectionHead = ({ eyebrow, title, lead, action, as: Tag = 'h2' }: HeadProps) => (
  <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
    <Reveal className="max-w-3xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <Tag className={`${Tag === 'h2' ? H2 : H3} mt-5`}>{title}</Tag>
      {lead && <p className={`${LEAD} mt-5 max-w-[56ch]`}>{lead}</p>}
    </Reveal>
    {action && <Reveal delay={0.08} className="shrink-0">{action}</Reveal>}
  </div>
);

/** Thin gold-tinted divider used between big blocks inside one section. */
export const Rule = () => <div aria-hidden className="h-px bg-line" />;
