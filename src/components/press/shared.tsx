import type { AwardStatus } from '../../data/pressData';

export const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

export const rise = (i = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-8% 0px' },
  transition: { duration: 0.85, delay: i * 0.07, ease: EASE },
});

export const Laurel = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" className={className} aria-hidden>
    <path d="M24 44C12 40 6 30 6 17" />
    <path d="M24 44c12-4 18-14 18-27" />
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i}>
        <ellipse cx={8.5 + i * 1.2} cy={35 - i * 6} rx="2" ry="4" transform={`rotate(${-28 + i * 7} ${8.5 + i * 1.2} ${35 - i * 6})`} />
        <ellipse cx={39.5 - i * 1.2} cy={35 - i * 6} rx="2" ry="4" transform={`rotate(${28 - i * 7} ${39.5 - i * 1.2} ${35 - i * 6})`} />
      </g>
    ))}
  </svg>
);

export const ArrowUpRight = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const statusBadge = (s: AwardStatus) =>
  s === 'Honorable Mention'
    ? 'border border-gold text-gold'
    : 'bg-gold text-on-gold';
