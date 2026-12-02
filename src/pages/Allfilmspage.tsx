import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { createPortal } from 'react-dom';
import { AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { FilmTile } from '../components/filmography/FilmTile';
import { FilmModal } from '../components/filmography/FilmModal';
import { PageBanner } from '../components/layout/PageBanner';
import { WRAP } from '../components/ui/layout';
import { getFilms } from '../data/filmsData';
import { IFilm } from '../types/film.types';

type FilterType = 'all' | 'Released' | 'Upcoming';

const FILTERS: { key: FilterType; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'Released', label: 'Released' },
  { key: 'Upcoming', label: 'Upcoming' },
];

/** The full Films archive: a banner (header stays transparent over it), a filter, and the same poster tiles as the home section. */
export const AllFilmsPage = () => {
  const [films, setFilms] = useState<IFilm[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [selected, setSelected] = useState<IFilm | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    getFilms()
      .then(({ data }) => setFilms(data.data)) /* order is set in data/filmsData.ts */
      .catch(() => setFilms([]))
      .finally(() => setLoading(false));
  }, []);

  const shown = films.filter((f) => filter === 'all' || f.status === filter);
  const count = (k: FilterType) => (k === 'all' ? films.length : films.filter((f) => f.status === k).length);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-bg min-h-screen"
    >
      <PageBanner
        eyebrow="The Full Archive"
        title="Filmography"
        back={
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="interactive-card group inline-flex items-center gap-2.5 label-caps text-xs tracking-[0.22em] text-fg/75 hover:text-gold-hi transition-colors duration-300"
          >
            <ArrowLeft size={15} className="transition-transform duration-300 group-hover:-translate-x-1" /> Back
          </button>
        }
      />

      <div className={`${WRAP} py-12 md:py-16`}>
        {/* filter */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-line">
          <div role="group" aria-label="Filter films" className="inline-flex border border-line">
            {FILTERS.map(({ key, label }, i) => {
              const on = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  aria-pressed={on}
                  className={`interactive-card label-caps text-[11px] tracking-[0.22em] px-5 py-3 transition-colors duration-300 ${i > 0 ? 'border-l border-line' : ''} ${
                    on ? 'bg-gold text-on-gold' : 'text-fg/70 hover:text-gold hover:bg-gold/[0.06]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
          <p className="label-caps text-xs tracking-[0.22em] text-muted tabular-nums" aria-live="polite">
            {loading ? '' : `${shown.length} of ${count('all')} titles`}
          </p>
        </div>

        {/* grid */}
        <div className="mt-10 md:mt-14">
          {loading ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 md:gap-x-8" aria-hidden>
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="aspect-[2/3] bg-bg2 border border-line animate-pulse" />
              ))}
            </div>
          ) : shown.length === 0 ? (
            <p className="py-20 text-center heading-serif text-xl text-muted italic">No films found.</p>
          ) : (
            <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 md:gap-x-8 md:gap-y-12">
              {shown.map((f, i) => (
                <li key={f.id}>
                  <FilmTile film={f} index={i} onOpen={setSelected} />
                </li>
              ))}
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
    </motion.main>
  );
};
