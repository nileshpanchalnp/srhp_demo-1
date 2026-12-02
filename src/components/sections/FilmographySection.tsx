import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FilmModal } from '../filmography/FilmModal';
import { FilmTile } from '../filmography/FilmTile';
import { Reveal } from '../ui/Reveal';
import { SectionHead, WRAP, BLOCK } from '../ui/layout';
import { btnLink } from '../ui/buttonStyles';
import { getFilms } from '../../data/filmsData';
import { IFilm } from '../../types/film.types';

/**
 * Films: the slate as a calm poster grid.
 * One reveal per poster, a gold border + gentle zoom on hover, click opens the film's details.
 * The last cell links to the full archive. Same tile as the Films archive page.
 */
export const FilmographySection = () => {
  const [films, setFilms] = useState<IFilm[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<IFilm | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    getFilms()
      .then((res) => setFilms(res.data.data)) /* order of the slate: data/filmsData.ts */
      .catch((err) => console.error('Error loading films:', err))
      .finally(() => setLoading(false));
  }, []);

  const openArchive = () => {
    navigate('/films');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="films" className="relative bg-bg border-t border-line">
      <div className={`${WRAP} ${BLOCK}`}>
        <SectionHead
          eyebrow="The Slate"
          title="Films"
          action={
            <button type="button" onClick={openArchive} className={btnLink}>
              Explore All Films <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          }
        />

        <div className="mt-10 md:mt-14">
          {loading ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 md:gap-x-8" aria-hidden>
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="aspect-[2/3] bg-bg2 border border-line animate-pulse" />
              ))}
            </div>
          ) : films.length === 0 ? (
            <p className="py-16 text-center heading-serif text-xl text-muted italic">No films found.</p>
          ) : (
            <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 md:gap-x-8 md:gap-y-12">
              {films.map((f, i) => (
                <li key={f.id}>
                  <FilmTile film={f} index={i} onOpen={setSelected} />
                </li>
              ))}

              {/* last cell: the way into the full archive */}
              <li>
                <Reveal delay={(films.length % 4) * 0.06} className="h-full">
                  <button
                    type="button"
                    onClick={openArchive}
                    className="interactive-card group w-full aspect-[2/3] flex flex-col items-center justify-center gap-5 text-center px-5 bg-surface/60 border border-line hover:border-gold/70 hover:bg-gold/[0.06] hover:shadow-xl hover:shadow-shade/20 transition-[border-color,background-color,box-shadow] duration-500"
                  >
                    <span className="font-display text-fg text-5xl md:text-6xl leading-none">{films.length}</span>
                    <span className="label-caps text-gold text-[11px] tracking-[0.25em]">Titles on the slate</span>
                    <span aria-hidden className="w-11 h-11 rounded-full border border-gold/60 text-gold group-hover:bg-gold group-hover:text-on-gold flex items-center justify-center transition-colors duration-300">
                      <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                    <span className="label-caps text-fg/75 group-hover:text-gold text-xs tracking-[0.22em] transition-colors duration-300">Full archive</span>
                  </button>
                </Reveal>
              </li>
            </ul>
          )}
        </div>
      </div>

      {createPortal(
        <AnimatePresence>
          {selected && <FilmModal film={selected} onClose={() => setSelected(null)} />}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
};
