// "Media & EPK Requests": the email, and four ready-written request links.
import { useState } from 'react';
import { Reveal } from '../ui/Reveal';
import { Eyebrow } from '../ui/layout';
import { btnOutline, btnPrimary } from '../ui/buttonStyles';
import { EPK } from '../../data/pressData';

const IC: Record<string, string> = {
  Interviews: 'M12 15a3 3 0 003-3V6a3 3 0 10-6 0v6a3 3 0 003 3zM19 11a7 7 0 01-14 0M12 18v3',
  Screeners: 'M5 4l14 8-14 8V4z',
  'High-Res Stills': 'M4 7h3l2-2h6l2 2h3v12H4V7zM12 17a4 4 0 100-8 4 4 0 000 8z',
  'Press Kits': 'M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z',
};

const DETAIL: Record<(typeof EPK.items)[number], { text: string; subject: string }> = {
  'Interviews': { text: 'Talk with the producers and the director behind the slate.', subject: 'Interview Request' },
  'Screeners': { text: 'Private screener links for festivals, press and buyers.', subject: 'Screener Request' },
  'High-Res Stills': { text: 'Print-ready film stills and production photography.', subject: 'High-Res Stills Request' },
  'Press Kits': { text: 'Electronic press kit: synopses, credits, artwork and bios.', subject: 'Press Kit Request' },
};

const mail = (subject: string) => `mailto:${EPK.email}?subject=${encodeURIComponent(subject)}`;

export const EpkBlock = () => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(EPK.email); } catch { /* clipboard blocked */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Reveal>
      <div className="relative bg-surface/60 border border-line">
        <span aria-hidden className="absolute top-0 inset-x-0 h-[3px] bg-gold" />
        <div className="px-6 md:px-12 py-10 md:py-14">
          <Eyebrow>Media &amp; EPK Requests</Eyebrow>
          <p className="heading-serif text-fg/85 text-lg md:text-xl leading-relaxed mt-5 max-w-[52ch]">{EPK.text}</p>

          <a href={mail('Media / EPK Request')} className="group inline-block mt-4 max-w-full">
            <span className="block font-editorial text-fg group-hover:text-gold transition-colors duration-300 break-all leading-tight text-[clamp(1.5rem,4vw,3rem)]">{EPK.email}</span>
            <span aria-hidden className="block h-[2px] bg-gold origin-left scale-x-[0.2] group-hover:scale-x-100 transition-transform duration-500 mt-2" />
          </a>

          <div className="flex flex-wrap items-center gap-3 mt-7">
            <a href={mail('Media / EPK Request')} className={btnPrimary}>Request Press Kit</a>
            <button type="button" onClick={copy} className={`${btnOutline} min-w-[10.5rem]`} aria-live="polite">
              {copied ? 'Copied' : 'Copy Email'}
            </button>
          </div>

          <p className="label-caps tracking-[0.22em] text-[11px] text-muted mt-10 mb-4">Choose a request, it opens a ready-written email</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {EPK.items.map((t) => (
              <li key={t}>
                <a
                  href={mail(DETAIL[t].subject)}
                  className="interactive-card group relative flex flex-col h-full min-h-[13rem] p-6 bg-bg border border-line hover:border-gold/70 hover:-translate-y-1 hover:shadow-xl hover:shadow-shade/20 transition-[transform,border-color,box-shadow] duration-500"
                >
                  <span aria-hidden className="absolute top-0 left-0 h-[2px] w-0 group-hover:w-full bg-gold transition-[width] duration-500" />
                  <span className="w-11 h-11 rounded-full border border-gold/40 group-hover:border-gold group-hover:bg-gold/10 flex items-center justify-center transition-colors duration-300">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-gold" aria-hidden>
                      <path d={IC[t]} />
                    </svg>
                  </span>
                  <span className="block font-display text-fg text-lg tracking-wide mt-5">{t}</span>
                  <span className="block text-sm leading-relaxed text-fg/65 mt-2">{DETAIL[t].text}</span>
                  <span className="mt-auto pt-5 flex items-center gap-2 label-caps tracking-[0.22em] text-[11px] text-gold">
                    Request <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  );
};
