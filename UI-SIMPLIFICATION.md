# UI simplification round 1: Header, Films, Press

Goal: a medium, simple, professional site. One rhythm, one hover language, moderate motion.

## The system every section now follows (same as the updated Hero + About)
- Width / spacing: `WRAP` (`max-w-7xl px-5 sm:px-8`) and `BLOCK` (`py-16 md:py-24`), in `src/components/ui/layout.tsx`
- Heading pattern: `SectionHead` = eyebrow line + `font-editorial` H2 (+ optional lead + action)
- Motion: ONE entrance (`ui/Reveal`: short fade + 20px rise, once). No pinned scroll, no wipes, no tilt, no cursor-follow effects, no tickers, no infinite loops
- Hover (cards): border turns gold, 4px lift, soft shadow, image eases ~4%
- Hover (rows / links): faint gold tint, thin gold bar on the left, arrow nudges
- Buttons: only `btnPrimary`, `btnOutline`, `btnLink` (`ui/buttonStyles.ts`)
- Colours: only theme tokens (`bg-bg`, `bg-bg2`, `bg-surface`, `border-line`, `text-fg`, `text-gold` ...). Light and dark both work from the same classes. The only fixed-colour pieces sit on top of photos/posters (badges, hover label)

## Header (components/layout/Navbar.tsx)
- Any element with the `data-hero` attribute is a hero. While a hero is under the header, the header is transparent (dark palette, like the Hero). Once the hero has scrolled past, the header turns solid with the page theme.
- Marked heroes: the home Hero (`#home`) and the `PageBanner` used by the Films and Press pages.
- Pages without a hero (Terms, Privacy) get the solid header immediately.
- To add a new hero later: put `data-hero` on its `<section>` (and `data-theme="dark"` if it sits on a photo).
- Press is also highlighted in the menu while the Press section is on screen on the home page.

## Films
- `sections/FilmographySection.tsx`: calm poster grid (4 columns, 2 on phones) + last cell "Titles on the slate / Full archive". Pinned scroll film strip removed.
- `filmography/FilmTile.tsx` (new): the one film tile, used by the home section and the Films page.
- `pages/Allfilmspage.tsx`: banner + simple filter + the same tiles.
- Removed: `FilmCard.tsx` (3D tilt), `FilmStrip.tsx`, unused `FilmSlider.tsx`.

## Press
- `sections/NewsSection.tsx`: heading + three figures, then `PressContent`, then the archive card.
- `press/PressContent.tsx`: Festival recognitions -> Cannes -> Selected coverage -> Media & EPK, alternating page / alternate-band backgrounds.
- Rewritten calm: `FestivalCircuit`, `CannesBadge` (no swinging lanyard pass), `CoverageWire` (no ticker / cursor clipping), `EpkBlock`, `ArchiveCta`.
- `pages/NewsAndEventPage.tsx`: banner + the same Press blocks + the complete archive list with pagination (plain Tailwind, theme colours, the off-palette orange year colour is gone).
- Content, data files and image import paths are unchanged.

## Shared
- `layout/PageBanner.tsx` (new): inner-page banner, `data-hero`, dark palette in both themes.
- `pages/Home.tsx`: the iris wipe around Press is gone.

## Left for the next rounds (not touched yet)
Contact, Interlude ("Roll Camera / Action / Cut"), the curtain wipe before Contact, Footer, Preloader, page-transition shutter, custom cursor, scroll progress, Terms / Privacy pages.
