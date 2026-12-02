import { IFilm } from '../../types/film.types';
import { FilmPoster } from './FilmPoster';
import { Reveal } from '../ui/Reveal';

interface Props {
  film: IFilm;
  onOpen: (film: IFilm) => void;
  /** position in the grid, only used to stagger the reveal a little */
  index?: number;
}

/**
 * One film in the slate: poster, then a quiet caption. Used by the home Films section AND the full
 * Films archive, so a film looks the same everywhere.
 * Hover: the border turns gold, the poster eases in a few percent and "View details" appears.
 */
export const FilmTile = ({ film, onOpen, index = 0 }: Props) => {
  const status = film.statusLabel ?? film.status;
  return (
    <Reveal delay={(index % 4) * 0.06} className="h-full">
      <button
        type="button"
        onClick={() => onOpen(film)}
        aria-label={`${film.title}: view details`}
        className="interactive-card group block w-full text-left"
      >
        <div className="relative aspect-[2/3] overflow-hidden bg-bg2 border border-line group-hover:border-gold/70 group-focus-visible:border-gold group-hover:shadow-xl group-hover:shadow-shade/25 transition-[border-color,box-shadow] duration-500">
          <FilmPoster
            title={film.title}
            src={film.posterUrl}
            alt=""
            draggable={false}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <span
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-cine-ink/85 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-500"
          />
          <span
            aria-hidden
            className="absolute inset-x-0 bottom-3 flex justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-[opacity,transform] duration-500"
          >
            <span className="label-caps text-[10px] tracking-[0.25em] text-cine-paper border border-cine-gold/60 bg-cine-ink/60 px-3.5 py-1.5">
              {film.status === 'Released' ? 'View details' : 'View info'}
            </span>
          </span>
          <span className="absolute top-3 left-3 label-caps text-[10px] tracking-[0.18em] bg-cine-ink/80 text-cine-gold-hi border border-cine-gold/50 px-2.5 py-1 backdrop-blur-sm">
            {status}
          </span>
        </div>

        <div className="pt-4">
          <p className="label-caps text-gold text-[11px] tracking-[0.2em] leading-snug">{film.genreLabel ?? film.genre.join(' / ')}</p>
          <h3 className="font-display uppercase text-fg text-lg md:text-xl leading-tight tracking-wide mt-1.5 group-hover:text-gold transition-colors duration-300 [text-wrap:balance]">
            {film.title}
          </h3>
          <p className="text-fg/60 text-sm mt-1.5">
            {film.yearLabel ?? film.year}
            {film.type ? ` · ${film.type}` : ''}
          </p>
        </div>
      </button>
    </Reveal>
  );
};
