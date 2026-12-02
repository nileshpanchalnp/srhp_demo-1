import React from 'react';

interface FilmPosterProps {
  title: string;
  src?: string;
  className?: string;
  style?: React.CSSProperties;
  alt?: string;
  loading?: 'lazy' | 'eager';
  draggable?: boolean;
}

/**
 * Poster image with a typographic fallback, used while a film has no artwork yet.
 * The fallback scales with whatever box the caller gives it.
 */
export const FilmPoster = ({ title, src, className = '', style, alt, loading, draggable }: FilmPosterProps) => {
  if (src) {
    return <img src={src} alt={alt ?? title} className={className} style={style} loading={loading} draggable={draggable} />;
  }
  return (
    <div
      role="img"
      aria-label={`${title} (poster coming soon)`}
      className={`${className} overflow-hidden flex flex-col items-center justify-between text-center bg-gradient-to-b from-[#1A1A26] via-[#12121A] to-[#050508] border border-cine-gold/25`}
      style={{ ...style, containerType: 'inline-size', padding: '9cqw 7cqw' } as React.CSSProperties}
    >
      <span className="label-caps text-cine-gold/80" style={{ fontSize: 'clamp(7px, 5.5cqw, 12px)', letterSpacing: '0.35em' }}>
        SRHP Films
      </span>
      <span className="flex flex-col items-center gap-[4cqw]">
        <span aria-hidden className="block bg-cine-gold/60" style={{ width: '1px', height: '12cqw' }} />
        <span
          className="font-display uppercase text-cine-paper leading-[1.05] break-words max-w-full"
          style={{ fontSize: 'clamp(0.7rem, 15cqw, 2.4rem)', letterSpacing: '0.08em' }}
        >
          {title}
        </span>
        <span aria-hidden className="block bg-cine-gold/60" style={{ width: '1px', height: '12cqw' }} />
      </span>
      <span className="label-caps text-cine-paper/55" style={{ fontSize: 'clamp(6px, 4.6cqw, 11px)', letterSpacing: '0.3em' }}>
        Poster Coming Soon
      </span>
    </div>
  );
};
