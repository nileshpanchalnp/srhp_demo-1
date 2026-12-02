import { motion, AnimatePresence } from 'framer-motion';

interface StarRatingFilterProps {
  currentRating: number;
  setRating: (rating: number) => void;
}

export const StarRatingFilter = ({ currentRating, setRating }: StarRatingFilterProps) => {
  return (
    <div className="flex flex-col md:flex-row items-center gap-4 bg-bg2 border border-line px-6 py-3 rounded-sm shadow-2xl">
      <div className="flex items-center gap-2">
        <span className="label-caps text-xs text-muted tracking-[0.2em]">
          MIN_RATING:
        </span>
        <span className="heading-serif text-gold text-xl w-6">
          {currentRating > 0 ? currentRating : '--'}
        </span>
      </div>

      <div className="h-4 w-[1px] bg-line hidden md:block" />

      <div className="flex gap-1">
        {[...Array(10)].map((_, i) => {
          const starValue = i + 1;
          const isActive = starValue <= currentRating;

          return (
            <motion.button
              key={i}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setRating(starValue)}
              className="relative group focus:outline-none p-1"
            >
              {/* The Star Icon */}
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                className={`transition-all duration-300 ${
                  isActive ? 'fill-gold stroke-gold drop-shadow-[0_0_5px_rgb(var(--c-gold)/0.8)]' : 'fill-none stroke-line group-hover:stroke-muted'
                }`}
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>

              {/* Hover Tooltip */}
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gold text-on-gold text-[10px] label-caps px-2 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                {starValue}
              </div>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {currentRating > 0 && (
          <motion.button
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            onClick={() => setRating(0)}
            className="label-caps text-[10px] text-red-800 hover:text-red-600 tracking-widest ml-2 transition-colors"
          >
            RESET_FILTER
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};