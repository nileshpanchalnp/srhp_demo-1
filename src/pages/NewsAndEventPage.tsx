import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getAllNews } from '../data/newsData';
import { PageBanner } from '../components/layout/PageBanner';
import { PressContent } from '../components/press/PressContent';
import { Reveal } from '../components/ui/Reveal';
import { SectionHead, WRAP, BLOCK } from '../components/ui/layout';
import { PRESS_INTRO } from '../data/pressData';

interface NewsItem {
  id: number;
  year: string;
  publication: string;
  title: string;
  link: string;
  img: string | null;
  tag: string;
}

const ITEMS_PER_PAGE = 10;

const getPageNumbers = (currentPage: number, totalPages: number): (number | '...')[] => {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
  if (currentPage <= 4) return [1, 2, 3, 4, 5, '...', totalPages];
  if (currentPage >= totalPages - 3) return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
  return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
};

/** One article in the archive: thumbnail, outlet + year, headline, tag, arrow. */
const NewsRow = ({ news }: { news: NewsItem }) => (
  <li className="border-b border-line">
    <Reveal>
      <a
        href={news.link}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center gap-4 md:gap-6 py-4 md:py-5 px-2 md:px-4 hover:bg-gold/[0.06] transition-colors duration-300"
      >
        <span aria-hidden className="absolute left-0 inset-y-0 w-[3px] bg-gold scale-y-0 group-hover:scale-y-100 transition-transform duration-300" />
        <span className="relative shrink-0 w-16 h-14 sm:w-24 sm:h-[4.5rem] overflow-hidden bg-deep border border-line">
          {news.img ? (
            <img src={news.img} alt="" loading="lazy" draggable={false} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          ) : (
            <span className="absolute inset-0 flex items-center justify-center font-display text-gold/70 text-lg">{news.publication.charAt(0)}</span>
          )}
        </span>

        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-3 label-caps tracking-[0.2em] text-[11px] text-gold">
            {news.publication}
            <span aria-hidden className="w-4 h-px bg-gold/50" />
            <span className="text-fg/60 tabular-nums">{news.year}</span>
          </span>
          <span className="block font-editorial text-fg group-hover:text-gold transition-colors duration-300 text-[15px] sm:text-lg leading-snug mt-1.5">{news.title}</span>
        </span>

        {news.tag && (
          <span className="hidden md:inline-block shrink-0 label-caps tracking-[0.16em] text-[10px] text-gold border border-gold/50 group-hover:bg-gold group-hover:text-on-gold group-hover:border-gold px-3 py-1.5 transition-colors duration-300 whitespace-nowrap">
            {news.tag}
          </span>
        )}
        <span aria-hidden className="shrink-0 w-9 h-9 rounded-full border border-line group-hover:border-gold text-fg/60 group-hover:text-gold flex items-center justify-center transition-colors duration-300">
          <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      </a>
    </Reveal>
  </li>
);

const pageBtn = 'interactive-card inline-flex items-center justify-center min-w-[2.5rem] h-10 px-2 label-caps text-xs tracking-[0.1em] border transition-colors duration-300 disabled:opacity-30 disabled:pointer-events-none';

const NewsAndEventPage = () => {
  const navigate = useNavigate();
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    window.scrollTo(0, 0);
    getAllNews()
      .then(({ data }) => setNewsItems(data.data))
      .catch(() => setNewsItems([]))
      .finally(() => setLoading(false));
  }, []);

  const totalPages = Math.ceil(newsItems.length / ITEMS_PER_PAGE);
  const paginated = newsItems.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    /* back to the top of the archive list, not the top of the page */
    document.getElementById('press-archive')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-bg min-h-screen"
    >
      <PageBanner
        eyebrow="Press Room"
        title={<>Press &amp; <span className="italic text-gold-hi">Festivals</span></>}
        lead={PRESS_INTRO}
        back={
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="interactive-card group inline-flex items-center gap-2.5 label-caps text-xs tracking-[0.22em] text-fg/75 hover:text-gold-hi transition-colors duration-300"
          >
            <ArrowLeft size={15} className="transition-transform duration-300 group-hover:-translate-x-1" /> Back to Site
          </button>
        }
      />

      <PressContent />

      {/* ───────── the complete archive ───────── */}
      <section id="press-archive" className="bg-bg border-t border-line scroll-mt-24">
        <div className={`${WRAP} ${BLOCK}`}>
          <SectionHead eyebrow="The Archive" title={<>Complete Press <span className="italic text-gold">Archive</span></>} />

          <div className="mt-10 md:mt-12 border-t border-line">
            {loading ? (
              <div aria-hidden>
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="flex items-center gap-5 py-5 border-b border-line animate-pulse">
                    <div className="w-20 h-16 bg-bg2" />
                    <div className="flex-1 space-y-2.5">
                      <div className="h-3 w-1/4 bg-bg2" />
                      <div className="h-4 w-3/4 bg-bg2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : newsItems.length === 0 ? (
              <p className="py-16 text-center text-muted label-caps tracking-[0.2em]">No news items found.</p>
            ) : (
              <ul>{paginated.map((n) => <NewsRow key={n.id} news={n} />)}</ul>
            )}
          </div>

          {!loading && totalPages > 1 && (
            <nav aria-label="Archive pages" className="mt-12 flex flex-col items-center gap-4">
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                <button type="button" className={`${pageBtn} border-line text-fg/70 hover:border-gold hover:text-gold`} onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1} aria-label="Previous page">←</button>
                {getPageNumbers(currentPage, totalPages).map((page, idx) =>
                  page === '...' ? (
                    <span key={`dots-${idx}`} aria-hidden className="min-w-[2rem] text-center text-muted">···</span>
                  ) : (
                    <button
                      key={page}
                      type="button"
                      onClick={() => goToPage(page)}
                      aria-label={`Page ${page}`}
                      aria-current={currentPage === page ? 'page' : undefined}
                      className={`${pageBtn} ${currentPage === page ? 'bg-gold border-gold text-on-gold' : 'border-line text-fg/70 hover:border-gold hover:text-gold'}`}
                    >
                      {page}
                    </button>
                  )
                )}
                <button type="button" className={`${pageBtn} border-line text-fg/70 hover:border-gold hover:text-gold`} onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages} aria-label="Next page">→</button>
              </div>
              <p className="label-caps tracking-[0.22em] text-[11px] text-muted">
                Page {currentPage} of {totalPages} · {newsItems.length} Articles
              </p>
            </nav>
          )}
        </div>
      </section>
    </motion.main>
  );
};

export default NewsAndEventPage;
