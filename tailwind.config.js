/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      /* Theme-aware colours. The values live in src/index.css (:root = dark, [data-theme="light"] = light),
         so `bg-bg`, `text-fg/70`, `border-line`, `text-gold` ... switch automatically with the theme. */
      colors: {
        bg: token('bg'),            // page background
        bg2: token('bg2'),          // alternate band
        deep: token('deep'),        // deepest panel (film-strip black)
        surface: token('surface'),  // cards, panels
        line: token('line'),        // borders, dividers
        fg: token('fg'),            // primary text
        muted: token('muted'),      // secondary text
        gold: token('gold'),        // accent
        'gold-hi': token('gold-hi'),// accent hover / active
        'on-gold': token('on-gold'),// text on a gold fill
        scrim: token('scrim'),      // overlays / veils over photography
        shade: token('shade'),      // drop-shadow colour (black on dark, warm ink on paper)
        'gold-inv': token('gold-inv'), // gold that sits on an INVERTED fill (cream fill in dark, ink fill in light)
        glow: token('glow'),        // big soft blurred blobs (lighter gold on paper)
        /* Theme-INDEPENDENT palette for things that sit on top of photography / posters
           (cards with a dark photo grade, modal, pass). They look the same in both themes. */
        cine: {
          ink: '#050508',
          paper: '#F5F0E8',
          gold: '#C9A84C',
          'gold-hi': '#E8C96A',
        },
      },
    },
  },
  plugins: [],
};
