import { useTheme } from '../../context/ThemeContext';

/**
 * Light / dark switch.
 * A real switch (role="switch") - keyboard + screen-reader friendly. The gold knob sits over the
 * active mode, so the current theme is always obvious. All colours come from the theme tokens,
 * so it looks right on top of the hero photo, the paper-coloured header and the mobile menu.
 */
const Moon = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
  </svg>
);

const Sun = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
  </svg>
);

export const ThemeToggle = ({ className = '' }: { className?: string }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={!isDark}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Light theme' : 'Dark theme'}
      onClick={toggleTheme}
      className={`group relative shrink-0 w-[58px] h-[30px] rounded-full border border-gold/60 bg-bg/40 backdrop-blur-sm hover:border-gold hover:bg-gold/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-bg transition-[background-color,border-color] duration-300 ${className}`}
    >
      {/* sliding knob */}
      <span
        aria-hidden
        className={`absolute top-[3px] left-[3px] h-[22px] w-[22px] rounded-full bg-gold shadow-[0_1px_6px_rgb(var(--c-gold)/0.45)] transition-transform duration-300 ease-[cubic-bezier(.76,0,.24,1)] ${isDark ? 'translate-x-0' : 'translate-x-[28px]'}`}
      />
      {/* icons: the one under the knob is drawn in "on-gold", the other is muted */}
      <span aria-hidden className="absolute inset-0 flex items-center justify-between px-[7px]">
        <Moon className={`transition-colors duration-300 ${isDark ? 'text-on-gold' : 'text-muted'}`} />
        <Sun className={`transition-colors duration-300 ${isDark ? 'text-muted' : 'text-on-gold'}`} />
      </span>
    </button>
  );
};

export default ThemeToggle;
