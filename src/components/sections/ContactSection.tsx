// components/sections/ContactSection.tsx
//
// Contact section (copy: Page 5 — Contact). Content lives in data/pressData.ts.
// Calm two-column layout, same rhythm as About / Films / Press:
//   left  = studio details (address, email, phone, directions)
//   right = one simple form (inquiry type, name, email, message) -> POST /api/contact (Resend).
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Reveal } from '../ui/Reveal';
import { Eyebrow, H2, LEAD, WRAP, BLOCK } from '../ui/layout';
import { CONTACT, DIRECT_INQUIRIES, type InquiryType } from '../../data/pressData';

/* ── icons ── */
const Svg = ({ d, className = 'w-[18px] h-[18px]' }: { d: string; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d={d} />
  </svg>
);
const ICON = {
  mail:  'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  phone: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z',
  pin:   'M12 21s-7-5.6-7-11a7 7 0 1114 0c0 5.4-7 11-7 11zM12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
};

const CARDS: { type: InquiryType; title: string }[] = [
  ...DIRECT_INQUIRIES.map(({ type, title }) => ({ type, title })),
  { type: 'General', title: 'General Inquiry' },
];

/* ── one row of the details list ── */
const Detail = ({ icon, label, children, href, external }: {
  icon: string; label: string; children: React.ReactNode; href?: string; external?: boolean;
}) => {
  const body = (
    <>
      <span className="w-11 h-11 shrink-0 border border-line flex items-center justify-center text-gold group-hover:bg-gold group-hover:border-gold group-hover:text-on-gold transition-colors duration-300">
        <Svg d={icon} />
      </span>
      <span className="min-w-0">
        <span className="block label-caps text-[11px] tracking-[0.25em] text-gold">{label}</span>
        <span className="block text-fg text-[15px] md:text-base leading-relaxed mt-1 break-words group-hover:text-gold-hi transition-colors duration-300">{children}</span>
      </span>
    </>
  );
  const cls = 'group flex items-start gap-4 py-5';
  return href
    ? <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={cls}>{body}</a>
    : <div className={cls}>{body}</div>;
};

/* ── form fields ── */
const LABEL = 'block label-caps text-[11px] tracking-[0.25em] text-gold mb-2';
const FIELD =
  'w-full bg-bg border border-line px-4 py-3.5 text-fg text-base placeholder:text-fg/35 ' +
  'hover:border-gold/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/40 transition-colors duration-300';

export const ContactSection = () => {
  const [status, setStatus]     = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [inquiry, setInquiry]   = useState<InquiryType>('Distribution');
  const [vals, setVals]         = useState({ name: '', email: '', message: '' });

  const set = (k: keyof typeof vals) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setVals((v) => ({ ...v, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');
    setStatus('loading');
    try {
      // Sent via a small serverless function (/api/contact) backed by Resend: see api/contact.js.
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: vals.name, email: vals.email, inquiryType: inquiry, message: vals.message }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || result?.success === false) {
        throw new Error(result?.message || 'Something went wrong. Please try again.');
      }
      setStatus('success');
      setVals({ name: '', email: '', message: '' });
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="relative bg-bg2 border-t border-line">
      <div className={`${WRAP} ${BLOCK}`}>

        {/* heading */}
        <Reveal className="max-w-3xl">
          <Eyebrow>Contact</Eyebrow>
          <h2 className={`${H2} mt-5`}>
            Contact <span className="italic text-gold">Us</span>
          </h2>
          <p className={`${LEAD} mt-5 max-w-[56ch]`}>{CONTACT.intro}</p>
        </Reveal>

        <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14 items-start">

          {/* ── left: studio details ── */}
          <Reveal className="lg:col-span-2">
            <p className="font-editorial text-fg text-2xl leading-snug">{CONTACT.company}</p>
            <div className="mt-4 divide-y divide-line border-y border-line">
              <Detail icon={ICON.pin} label="Studio Office">
                <address className="not-italic">
                  {CONTACT.addressLines.map((l) => <span key={l} className="block">{l}</span>)}
                </address>
              </Detail>
              <Detail icon={ICON.mail} label="Email" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</Detail>
              <Detail icon={ICON.phone} label="Phone" href={CONTACT.phoneHref}>{CONTACT.phone}</Detail>
            </div>
            <a
              href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-2.5 label-caps text-xs tracking-[0.22em] text-fg/75 hover:text-gold transition-colors duration-300"
            >
              Get Directions
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </Reveal>

          {/* ── right: form ── */}
          <Reveal delay={0.08} className="lg:col-span-3">
            <div className="border border-line bg-bg p-6 md:p-9">
              <AnimatePresence mode="wait" initial={false}>
                {status === 'success' ? (
                  <motion.div
                    key="done" role="status"
                    initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
                    className="py-12 md:py-16 text-center"
                  >
                    <span className="mx-auto w-14 h-14 border border-gold text-gold flex items-center justify-center rounded-full">
                      <Svg d="M5 12.5l4.5 4.5L19 7.5" className="w-6 h-6" />
                    </span>
                    <h3 className="font-editorial text-fg text-3xl md:text-4xl mt-6">Message Sent</h3>
                    <p className="text-fg/75 text-base mt-3">Thank you. Our team will be in touch shortly.</p>
                    <button
                      type="button" onClick={() => setStatus('idle')}
                      className="mt-8 border border-gold/70 px-7 py-3 label-caps tracking-[0.22em] text-xs text-gold hover:bg-gold hover:text-on-gold transition-colors duration-300"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form" onSubmit={handleSubmit}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    {/* inquiry type */}
                    <fieldset>
                      <legend className={LABEL}>I am writing about</legend>
                      <div role="radiogroup" className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {CARDS.map((c) => {
                          const on = inquiry === c.type;
                          return (
                            <label key={c.type} className="relative block cursor-pointer">
                              <input type="radio" name="inquiryType" value={c.type} checked={on} onChange={() => setInquiry(c.type)} className="peer sr-only" />
                              <span className={`block border px-4 py-3 text-sm transition-colors duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-gold ${on ? 'border-gold bg-gold/10 text-fg' : 'border-line text-fg/75 hover:border-gold/60 hover:text-fg'}`}>
                                <span className="flex items-center gap-3">
                                  <span aria-hidden className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 transition-colors duration-300 ${on ? 'border-gold' : 'border-fg/40'}`}>
                                    <span className={`w-1.5 h-1.5 rounded-full bg-gold transition-transform duration-300 ${on ? 'scale-100' : 'scale-0'}`} />
                                  </span>
                                  {c.title}
                                </span>
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="cf-name" className={LABEL}>Name</label>
                        <input id="cf-name" required name="name" type="text" autoComplete="name" placeholder="Your name" value={vals.name} onChange={set('name')} className={FIELD} />
                      </div>
                      <div>
                        <label htmlFor="cf-email" className={LABEL}>Email</label>
                        <input id="cf-email" required name="email" type="email" autoComplete="email" placeholder="email@example.com" value={vals.email} onChange={set('email')} className={FIELD} />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="cf-message" className={LABEL}>Message</label>
                      <textarea id="cf-message" required name="message" rows={5} placeholder="Tell us about your project, screener request or inquiry…" value={vals.message} onChange={set('message')} className={`${FIELD} resize-none`} />
                    </div>

                    {status === 'error' && (
                      <p role="alert" className="text-red-400 [[data-theme=light]_&]:text-red-700 text-sm">{errorMsg}</p>
                    )}

                    <button
                      type="submit" disabled={status === 'loading'}
                      className="interactive-card w-full inline-flex items-center justify-center gap-2.5 label-caps text-xs tracking-[0.22em] px-7 py-4 bg-gold text-on-gold border border-gold hover:bg-gold-hi hover:border-gold-hi transition-colors duration-300 active:translate-y-px disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {status === 'loading' ? (
                        <>
                          <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24" aria-hidden><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" /></svg>
                          Sending…
                        </>
                      ) : 'Send Message'}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
