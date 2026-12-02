# Cinematic motion update

New
- `cinema/Preloader`      – 3·2·1 film-leader countdown, doors split open (first visit per session)
- `cinema/PageTransition` – six-slat shutter + "Now Showing" title card between routes
- `cinema/SplitText`      – masked letter/word reveal used on every major heading
- `sections/ProcessSection` – pinned, scroll-scrubbed "Script to Screen" (5 stages, timecode, graded frame, film-strip progress)
- `utils/intro.ts`        – shared intro timing (change INTRO_MS to speed up/slow down)

Upgraded
- Hero: cursor parallax rig, rack-focus film dissolves, light leak / anamorphic streak / projector flicker, per-letter title
- About: focus-pull portrait + scene slate tag, word-reveal headline, blurred-in bio
- Filmography / News / Contact: split-text headings, blur-in panels
- Footer: end-credits ("The End") + wordmark tracking reveal
- Navbar: wipe-open menu with numbered, staggered links
- Cursor: trailing ring
- Films page: title banner + film strip + "developed" card stagger
- News and Legal pages: split-text titles, reveal-on-scroll sections
- Global: animated film grain (steps), reduced-motion respected everywhere

Run: npm install && npm run dev

## Filmography section (v3)
Replaced the contact-sheet grid + side preview + red outline with a "Now Showing" layout:
wide stage for the selected film, and a swipe/drag/arrow-key poster slider below it.

## Full redesign (v4)
- Hero: title-sequence layout (huge film title, vertical poster reel, dolly-in on scroll)
- About: pinned director's statement, iris-opening portrait, words light up with scroll, slate-style credentials, two counter-moving tickers
- Filmography: stage + poster slider, 3D-tilt posters
- Script to Screen: pinned 5-stage sequence
- News: pinned horizontal "press wall" of pinned clippings
- Interlude: Roll Camera / Action / Cut title card before Contact
- Contact: spotlight-follow cards, glow-focus fields
- SceneNav: right-edge scene index on the home page

## v5
- Loader: camera rack-focus opening (viewfinder HUD, REC + timecode, logo hunting out of blur, FOCUS LOCKED, big "SRHP FILMS" title, load counter, lens doors). Length: INTRO_MS in utils/intro.ts (3.6s)
- News: same stage + slider system as Films. Front-page stage with auto-advancing stories + print-run timer, headline rail (drag/swipe/arrows)

## v6
- News: restored the pinned horizontal "press wall" (v4 design)
- Filmography: new 3D rotating "reel" (cylinder carousel). Drag/arrows/keys, auto-advance, backdrop of active film, details beneath

## v7
- Removed "How We Work / Script to Screen" section (and its scene-nav entry)
- Footer: big SRHP FILMS wordmark is now solid bold gold; "The End" credits removed
- Filmography: pinned horizontal 35mm film strip (sprockets, edge codes, skews with scroll speed, frame in the gate = feature with backdrop + details below, End of Reel -> Full Archive)

## v8
- Filmography panel: film name (left) · description (centre, clamped) · button (right). Fixed-height rows, no overlap at any screen size (tested 1912x873, 1440x900, 1366x700, 390x800)
- Frame-in-the-gate detection fixed; News headline clamp no longer depends on Tailwind line-clamp plugin

## v9 - content-document restructure, stage 1 (Hero, About, Films)
Source of truth: "SRHP Films - Website Copy (srhpfilms.com)" .docx. News/Press and Contact are NOT changed yet.
- Hero: brand frame now carries the document tagline (SRHP Films · independent film production studio · "Making World-Class Thrillers for global distribution"), Explore Films / Studio Inquiries actions, trust strip (39+ Countries · Prime Video · Tubi). Film frames show status label, genre label, logline. Bottom bar: About / Films / Press / contact (phone corrected to +1 (706) 513-7952).
- About: rebuilt as four scenes - 01 The Studio (pinned, lit-word intro), 02 How We Work (pipeline Development -> Festival Premieres -> Worldwide Release + pull-quote), 03 Leadership (Sandip Patel, Rita Patel, Shravan Tiwari), 04 From Georgia to the World (route Evans GA -> UK office -> 39+ countries, figures, tickers).
- Films: slate order follows the document (Grace, Sundown Town, Holy Father, Holy Ghost, Murshid, Two Zero One Four, 706). Panel now shows status, logline, credits, Official Site link. New fields in IFilm: statusLabel, statusNote, genreLabel, yearLabel, credits, links, hidden.
- Grace has no poster yet: drop src/img/films/grace-poster.(jpg|png|webp) and grace-hero.(jpg|png|webp) and they are picked up automatically; until then a typographic placeholder (FilmPoster) is used everywhere.
- Aazam is not in the document, so it is hidden (hidden: true in data/filmsData.ts). Remove that flag to show it again.
- Two Zero One Four year set to 2024 per the document.

## v9.1 - header + hero per the doc
- Navbar rebuilt: sticky header, SRHP logo on the left, Home | About | Films | Press | Contact on the right (scroll-spy underline, mobile full-screen menu). Replaces the hamburger-only drawer.
- Hero: the logo and the four bottom cards (About / Films / News / contact) were removed, since the header now carries navigation and the doc's hero is only the tagline.

## v9.2 - hero title lockup
- Hero text is centred (small -> BIG -> small): "SRHP Films · An Independent Film Production Studio" / Making / WORLD-CLASS THRILLERS / for global distribution. Film frames use the same centred lockup.
- Right-side reel now starts with the SRHP title card (00), then the films, so the title and its background image always come first.
- Centre-weighted vignette instead of the old left-heavy gradient; trust strip centred; SceneNav labels only on hover (they overlapped the reel).

## v9.3 - hero back to left layout
- Hero text returned to the left (small -> BIG -> small, left aligned); left-weighted dark gradient restored.
- Eyebrow "SRHP Films · An Independent Film Production Studio" is now large, bright gold, with a gold rule and text shadow.
- Auto-advance pauses while the pointer is over the text block or any reel card (and while focused), and restarts after the pointer leaves.

## v10 - Hero fixes
- Brand title card now reads: SRHP FILMS PRESENTS / INDEPENDENT THRILLERS. GLOBAL CINEMA. / gold rule / italic tagline + "All Films ->".
- Fixed: hovering a reel card showed black, then the text arrived 3-4 s late. Cause: the first-load opening delays were re-used on every frame change, plus hero images were decoded on demand and the old/new frames faded through black. Now delays apply only to the first opening, all hero frames are preloaded, and frames cross-dissolve with the old frame held solid underneath.
- Reel: hover (or keyboard focus) on any card shows that film immediately (90 ms hover-intent to avoid flicker), autoplay is held for as long as the cursor is on the reel or the text block, and a fresh full interval starts when the cursor leaves.
- Reel buttons no longer fight framer-motion transforms (entrance animation and hover styling are on separate elements).
- Removed the SceneNav (vertical scene-index line) from the home page.
- v7: Bebas Neue removed everywhere (label-bebas -> label-caps, Inter); favicon from SRHP logo (public/); title 'SRHP Films | American Independent Film Production Studio'.

## Filmography section (v8)
Pinned split view. LEFT: big poster frames on a vertical 35mm strip (one scroll step per film, each frame "locks" in the gate).
RIGHT: full details for the frame in the gate (status, title, genre, year/rating/platforms, full synopsis, credits, actions),
a numbered step rail (click to jump) and a progress line. Click the active poster to open the modal; click a neighbour to jump to it.
Below `lg` and with reduced-motion it becomes a stacked list. All code: `components/sections/FilmographySection.tsx`
(+ `.sprocket-v` in `index.css`). Tune scroll length per film with `STEP_VH`, poster size with `--frame-h`.

## About + Press upgrades (v9)
- About: Shravan Tiwari's real photo (`src/img/team/shravan-tiwari.webp`) in the Leadership panels and a new "Director's Chair" viewfinder section;
  leadership is now expanding panels; "How We Work" is a horizontal flow (vertical on phones).
- Press: `components/press/ArchiveCta.tsx` (fan of real article photos, counters, outlet chips) replaces the plain archive button;
  the four EPK tiles in `EpkBlock.tsx` are interactive request cards that open a pre-written email.
- Checked at 360 / 390 / 768 / 1024 / 1440 / 1920 px: no horizontal overflow.

## About rework (v10)
- Director's Chair section removed. Leadership = three equal cards: photo + name always visible, description appears on hover/focus (always shown on touch).
- Bigger studio opener (portrait caption, fact chips that appear after the statement is read, scroll progress line).
- "How We Work" cards now have icons. "From Georgia to the World" = dotted world map (data/worldDots.ts, generated once from Natural Earth land data) with Evans HQ -> UK office route.

## v11 - Light / Dark theme
- New header switch (desktop + mobile) next to the nav. Saved in localStorage (`srhp-theme`), applied before first paint (script in `index.html`), synced across tabs. Default = dark. Change `DEFAULT_THEME` in `src/context/ThemeContext.tsx` (and the fallback in `index.html`) to start in light.
- Every colour now comes from theme tokens in `src/index.css` (`:root` = dark, `[data-theme="light"]` = light; light uses the warm paper palette of the Press section). Tailwind names: `bg-bg`, `bg-bg2`, `bg-deep`, `bg-surface`, `border-line`, `text-fg`, `text-muted`, `text-gold`, `text-gold-hi`, `text-on-gold`, `bg-glow`, `bg-scrim`, `gold-inv` (see `tailwind.config.js`). Opacity works as usual: `text-fg/70`, `bg-gold/10`.
- Surfaces that sit on photography stay dark in both themes (leadership cards, film cards, film modal video area, poster placeholder, Cannes pass, EPK + Archive cards, press ticker). They use the fixed `cine-*` colours (`bg-cine-ink`, `text-cine-paper`, `text-cine-gold`).
- Light hero: photo with a cream veil + dark title. Light-leak / anamorphic streak are hidden in light (they are screen-blend effects).
- Press page / Press section: the old "paper" blocks now follow the theme (paper in light, dark in dark).
- Fixed: `border-fg/12` style classes (12 is not in Tailwind's opacity scale and silently produced no colour) -> `/[0.12]`.

## v12 - Hero is the same in both themes
- The Hero section always uses the dark palette (`data-theme="dark"` on the section in `HeroSection.tsx`), so it looks identical whether the site is in light or dark mode.
- While the header sits on top of the Hero (top of the home page, not scrolled) it also uses the dark palette (`Navbar.tsx`); once you scroll it follows the active theme.
- Everything else is unchanged from v11.

## v13 - lighter, calmer, consistent (Hero + About only)
Client feedback: the site felt too heavy. Goal: medium, simple, professional motion, consistent spacing/typography, clear hover states, correct light + dark theme. Content is unchanged.
- Hero: simple cross-fade slider (title card + first five films). Removed: dolly-in on scroll, mouse parallax, 11 s zoom, blurred duplicate image, light-leak / anamorphic streak / flicker, letterbox, per-word blur reveals, poster reel.
  New: one text block (bottom left, same width as the other sections), bottom tab bar (progress bar per slide, prev / next, Scroll), pause on hover / focus / while the film modal is open, reduced-motion = no autoplay.
  The Hero still always uses the dark palette (data-theme="dark"), the preloader hand-off (introState / INTRO_MS) and FilmModal are unchanged.
- About: same four blocks (Studio, How We Work, Leadership, From Georgia to the World) and the same copy. Removed: 280vh pinned scroll, word-by-word lighting, giant outlined text, scroll-driven tickers, clapper stripes, hover-only leadership text, 1,500-circle map shimmer.
  New: static layout with one fade-up reveal, alternating bg / bg2 bands, leadership cards with always-visible text, genres and platforms as labelled chips, the world map drawn as one SVG path.
- Home.tsx: the "gate" clip-path wipe around About was removed (plain cut). The other scene transitions are untouched. To bring it back: <SceneWipe mode="gate"><AboutSection /></SceneWipe>.
- Shared pieces for the next sections: ui/Reveal.tsx (the one scroll reveal), ui/buttonStyles.ts (btnPrimary / btnOutline / btnLink), .hero-fill in index.css (slide timer).
- Shared look to follow in the remaining sections: wrapper max-w-7xl px-5 sm:px-8, block padding py-16 md:py-24, eyebrow (number + rule + label), H2 font-editorial with an italic gold second line, lead = serif text-lg/xl, body = Inter text-[15px], cards = bg-surface/bg border-line, hover = border-gold/60 + lift 4px.
