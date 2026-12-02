import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IFilm } from '../../types/film.types';
import { FilmPoster } from './FilmPoster';
import Jio_hostra_logo from '../../img/jiohotstar-logo-hd.webp';
import zee5_logo from '../../img/Zee5-official-logo.jpeg';
import soni_Live from '../../img/SonyLIV_2020.png';
import prime_video from '../../img/prime_video_logo_one.png';
import Netflix_logo from '../../img/Netflix_Logo_three.png'
import imdb_logo from '../../img/imdb_logo.png'

interface FilmModalProps {
  film: IFilm | null;
  onClose: () => void;
}

const PLATFORM_LOGOS: Record<string, { logo: string; }> = {
  'Netflix': { logo: Netflix_logo, },
  'Prime Video': { logo: prime_video },
  'JioHotstar': { logo: Jio_hostra_logo },
  'ZEE5': { logo: zee5_logo },
  'SonyLIV': { logo: soni_Live },
};

const CONTENT_RATING_STYLE: Record<string, { bg: string; text: string; label: string }> = {
  'U': { bg: '#16A34A', text: '#fff', label: 'U — Universal' },
  'UA': { bg: '#D97706', text: '#fff', label: 'UA — 12+' },
  'A': { bg: '#DC2626', text: '#fff', label: 'A — Adults 18+' },
  'S': { bg: '#7C3AED', text: '#fff', label: 'S — Restricted' },
};

export const FilmModal = ({ film, onClose }: FilmModalProps) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const getEmbedUrl = (url: string, autoplay = false) => {
    if (!url) return '';
    let videoId = '';
    try {
      videoId = url.includes('v=')
        ? url.split('v=')[1].split('&')[0]
        : url.split('/').pop() || '';
    } catch (e) {
      console.error('Error parsing trailer URL', e);
    }
    return `https://www.youtube.com/embed/${videoId}?autoplay=${autoplay ? 1 : 0}&controls=1&rel=0&modestbranding=1`;
  };

  const handleClose = () => {
    setIsPlaying(false);
    onClose();
  };

  const platformInfoList = film
    ? film.platform.map((p) => ({ key: p, ...PLATFORM_LOGOS[p] })).filter(Boolean)
    : [];
  const ratingInfo = film?.contentRating ? CONTENT_RATING_STYLE[film.contentRating] : null;

  return (
    <AnimatePresence>
      {film && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">

          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 modal-scrim backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative w-full max-w-6xl bg-bg border border-line flex flex-col md:flex-row shadow-[0_30px_90px_-20px_rgb(var(--c-shade)/0.7)] z-[110]"
            style={{ height: 'min(750px, calc(100vh - 2rem))' }}
          >
            {/* Close */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 z-[120] text-fg/60 hover:text-gold transition-colors label-caps tracking-widest text-xs"
            >
              CLOSE ✕
            </button>

            {/* ── LEFT: Video / Poster ── */}
            <div className="w-full md:w-[65%] bg-cine-ink flex-shrink-0 h-[260px] md:h-full relative overflow-hidden">
              {film.trailerUrl ? (
                isPlaying ? (
                  <iframe
                    src={getEmbedUrl(film.trailerUrl, true)}
                    className="w-full h-full"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                    title="Trailer Player"
                    
                  />
                ) : (
                  <div className="w-full h-full relative flex items-center justify-center group">
                    <FilmPoster
                      title={film.title}
                      src={film.heroPosterUrl || film.posterUrl}
                      className="absolute inset-0 w-full h-full object-contain bg-cine-ink opacity-50"
                    />
                    <div className="absolute inset-0 bg-cine-ink/50 group-hover:bg-cine-ink/40 transition-colors duration-300" />
                    <div className="absolute bottom-6 left-6 z-10">
                      <p className="label-caps text-cine-gold tracking-[0.3em] text-xs mb-1">
                        {film.genreLabel ?? (film.genre?.join(' / ') || 'GENRE')}
                      </p>
                      <p className=" text-cine-paper text-lg tracking-widest">
                        {film.title.toUpperCase()}
                      </p>
                    </div>
                    <button
                      onClick={() => setIsPlaying(true)}
                      className="relative z-10 flex flex-col items-center gap-3"
                    >
                      <div className="flex items-center justify-center w-20 h-20 rounded-full border-2 border-cine-gold bg-cine-ink/60 hover:bg-cine-gold/20 hover:scale-110 transition-all duration-300">
                        <svg className="w-8 h-8 text-cine-gold ml-1" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                      <span className=" text-cine-gold tracking-[0.3em] text-xs">PLAY TRAILER</span>
                    </button>
                  </div>
                )
              ) : (
                <div className="w-full h-full relative flex items-end">
                  <FilmPoster
                    title={film.title}
                    src={film.heroPosterUrl || film.posterUrl}
                    className="absolute inset-0 w-full h-full object-contain bg-cine-ink"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cine-ink/80 via-cine-ink/20 to-transparent" />
                  <div className="relative z-10 p-6">
                    <p className=" text-cine-gold tracking-[0.3em] text-xs mb-1">
                      {film.genreLabel ?? (film.genre?.join(' / ') || 'GENRE')}
                    </p>
                    <p className=" text-cine-paper text-xl tracking-widest leading-tight">
                      {film.title.toUpperCase()}
                    </p>
                    <p className=" text-cine-paper/60 text-xs mt-2 tracking-widest">NO TRAILER AVAILABLE</p>
                  </div>
                </div>
              )}
            </div>

            {/* ── RIGHT: Content ── */}
            <div
              className="w-full md:w-[35%] bg-bg2 flex flex-col"
              style={{ height: 'min(750px, calc(100vh - 2rem))', minHeight: 0 }}
            >
              <div className="flex-1 overflow-y-auto overscroll-contain scrollbar-thin scrollbar-track-bg2 scrollbar-thumb-line hover:scrollbar-thumb-gold">
                <div className="p-7 md:p-9 flex flex-col gap-6 pr-10">

                  {/* Poster card */}
                  <div className="flex gap-4 items-start pt-2">
                    <FilmPoster
                      title={film.title}
                      src={film.posterUrl}
                      className="w-[90px] h-[130px] object-contain bg-bg border border-line flex-shrink-0"
                    />
                    <div className="flex flex-col gap-2 flex-1 min-w-0 pt-1">
                      {/* Genre */}
                      <span className=" text-gold tracking-[0.25em] text-[10px] leading-none">
                        {film.genreLabel ?? (film.genre?.join(' / ') || 'GENRE')}
                      </span>

                      {/* Title */}
                      <h2 className="heading-serif text-xl md:text-2xl text-fg leading-tight break-words">
                        {film.title.toUpperCase()}
                      </h2>

                      {/* Type badge */}
                      {film.type && (
                        <span className="w-fit  text-[9px] px-2 py-0.5 tracking-widest border border-gold/30 text-gold">
                          {film.type.toUpperCase()}
                        </span>
                      )}

                      {/* Platform — only render if at least one platform has a matching logo */}
                      {platformInfoList.length > 0 && (
                        <div className="mt-1 flex flex-wrap gap-2">
                          {platformInfoList.map((platformInfo) => (
                            <img
                              key={platformInfo.key}
                              src={platformInfo.logo}
                              alt={platformInfo.key}
                              className="h-5 w-auto object-contain"
                              onError={ev => { (ev.target as HTMLImageElement).style.display = 'none'; }}
                            />
                          ))}
                        </div>
                      )}

                      {/* Year + Content Rating row */}
                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        <span className=" text-[9px] text-muted tracking-widest">{film.status === 'Released' ? 'RELEASED' : 'YEAR'}</span>
                        <span className="label-caps text-fg text-xs">{film.yearLabel ?? film.year}</span>
                        {ratingInfo && (
                          <span
                            className="label-caps text-[9px] px-2 py-0.5 tracking-widest"
                            style={{ backgroundColor: ratingInfo.bg, color: ratingInfo.text }}
                            title={ratingInfo.label}
                          >
                            {film.contentRating}
                          </span>
                        )}
                      </div>

                      {/* Status badge */}
                      {(film.statusLabel || film.status) && (film.statusLabel ?? film.status) !== 'Released' && (
                        <span className="w-fit label-caps text-[9px] px-2 py-0.5 tracking-widest bg-[#8B1A1A] text-cine-paper">
                          {(film.statusLabel ?? film.status).toUpperCase()}
                        </span>
                      )}
                      {film.statusNote && film.statusNote !== film.statusLabel && (
                        <span className="w-fit label-caps text-[9px] px-2 py-0.5 tracking-widest border border-gold/40 text-gold">
                          {film.statusNote.toUpperCase()}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-gradient-to-r from-gold/30 via-line to-transparent" />

                  {/* Score */}
                  {film.rating > 0 && (
                    <div className="bg-deep/60 border border-line p-4 rounded-sm text-center">
                      <div className="flex items-center justify-center mb-2 gap-5">
                        <p className="label-caps text-[10px] text-muted tracking-widest">SCORE</p>
                        <img
                          src={imdb_logo}
                          alt="IMDb"
                          className="h-4 w-auto object-contain opacity-70"
                        />
                      </div>
                      <div className="flex justify-center gap-0.5 mb-2">
                        {[...Array(10)].map((_, i) => (
                          <span key={i} className={`text-sm ${i < Math.floor(film.rating) ? 'text-gold' : 'text-line'}`}>★</span>
                        ))}
                      </div>
                      <p className="label-caps text-xl text-fg">
                        {film.rating}<span className="text-muted text-sm">/10</span>
                      </p>
                    </div>
                  )}

                  {/* Synopsis */}
                  {film.synopsis && (
                    <div>
                      <p className="label-caps text-[9px] text-muted tracking-widest mb-3">LOGLINE</p>
                      <p className="text-fg/70 font-light leading-relaxed italic border-l-2 border-gold pl-4 text-sm">
                        "{film.synopsis}"
                      </p>
                    </div>
                  )}

                  {/* Credits */}
                  {film.credits && film.credits.length > 0 && (
                    <dl className="flex flex-col gap-3">
                      {film.credits.map((c) => (
                        <div key={c.label}>
                          <dt className="label-caps text-[9px] text-muted tracking-widest">{c.label.toUpperCase()}</dt>
                          <dd className="text-fg text-sm mt-0.5">{c.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  {/* Links */}
                  {film.links && film.links.length > 0 && (
                    <div className="flex flex-wrap gap-3">
                      {film.links.map((l) => (
                        <a
                          key={l.url}
                          href={l.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="border border-gold px-4 py-2 label-caps text-xs tracking-[0.25em] text-gold hover:bg-gold hover:text-on-gold transition-colors"
                        >
                          {l.label.toUpperCase()} ↗
                        </a>
                      ))}
                    </div>
                  )}

                  {/* No trailer notice */}
                  {!film.trailerUrl && (
                    <div className="flex items-center gap-3 border border-line p-3">
                      <span className="text-muted/70 text-lg">◎</span>
                      <div>
                        <p className="label-caps text-[9px] text-muted tracking-widest">TRAILER</p>
                        <p className="label-caps text-muted/70 text-xs tracking-widest">COMING SOON</p>
                      </div>
                    </div>
                  )}

                  <div className="h-2" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};