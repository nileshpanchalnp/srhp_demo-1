import { Variants } from 'framer-motion';

/**
 * 1. FADE UP STAGGER
 * Used for container elements to reveal children one by one.
 */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

/**
 * 2. FADE UP ITEM
 * The standard "entrance" for text blocks and cards.
 */
export const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1.0], // Custom cubic-bezier for a "weighted" feel
    },
  },
};

/**
 * 3. CINEMATIC LETTER REVEAL
 * Used in the Hero section for the Director's name.
 */
export const letterAnimation: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: "easeOut",
    },
  },
};

/**
 * 4. IMAGE PARALLAX SCALE
 * For hover effects on movie posters and portraits.
 */
export const imageHoverScale = {
  initial: { scale: 1, filter: "grayscale(100%)" },
  hover: { 
    scale: 1.05, 
    filter: "grayscale(0%)",
    transition: { duration: 0.7, ease: "easeOut" } 
  },
};

/**
 * 5. GLOW PULSE
 * For interactive gold elements like the Star Rating or "Live" status.
 */
export const glowPulse: Variants = {
  animate: {
    opacity: [0.4, 1, 0.4],
    scale: [0.98, 1.02, 0.98],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

/**
 * 6. PAGE TRANSITION
 * For smooth movement between Home and Admin pages.
 */
export const pageTransition: Variants = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 20 },
  transition: { duration: 0.5, ease: "easeInOut" }
};

/**
 * 7. LINE GROW
 * For the gold accent lines in section headings.
 */
export const lineGrow: Variants = {
  hidden: { width: 0 },
  visible: { 
    width: "3rem", 
    transition: { duration: 1, delay: 0.5, ease: "circOut" } 
  }
};