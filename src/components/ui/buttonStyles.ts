/**
 * Shared button looks, so every call-to-action on the site behaves the same.
 * Colours come from the theme tokens, so they follow light / dark automatically.
 */
const base =
  'interactive-card inline-flex items-center justify-center gap-2.5 label-caps text-xs tracking-[0.22em] px-7 py-3.5 ' +
  'transition-[background-color,color,border-color,transform] duration-300 active:translate-y-px';

/** Solid gold: the main action in a block. */
export const btnPrimary = `${base} bg-gold text-on-gold border border-gold hover:bg-gold-hi hover:border-gold-hi`;

/** Outline: the secondary action. */
export const btnOutline = `${base} text-fg border border-fg/30 hover:border-gold hover:text-gold`;

/** Text link with an arrow that nudges on hover. */
export const btnLink =
  'interactive-card group inline-flex items-center gap-2.5 label-caps text-xs tracking-[0.22em] text-fg/75 hover:text-gold transition-colors duration-300';
