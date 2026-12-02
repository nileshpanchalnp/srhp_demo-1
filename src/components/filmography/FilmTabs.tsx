import { motion } from 'framer-motion';

interface FilmTabsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  tabs: string[];
}

export const FilmTabs = ({ activeTab, setActiveTab, tabs }: FilmTabsProps) => {
  return (
    <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 border-b border-line/50 pb-6">
      {tabs.map((tab) => {
        const isActive = activeTab === tab;
        
        return (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="relative group py-2 px-1 focus:outline-none"
          >
            {/* Tab Label */}
            <span
              className={`label-caps text-lg md:text-xl tracking-[0.2em] transition-colors duration-500 ${
                isActive ? 'text-gold' : 'text-muted group-hover:text-fg'
              }`}
            >
              {tab.toUpperCase()}
            </span>

            {/* Cinematic Underline/Pill */}
            {isActive && (
              <motion.div
                layoutId="activeTabUnderline"
                className="absolute -bottom-[25px] left-0 right-0 h-[3px] bg-gold shadow-[0_0_15px_rgb(var(--c-gold)/0.6)]"
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 30
                }}
              />
            )}
            
            {/* Subtle Hover Indicator */}
            {!isActive && (
              <div className="absolute -bottom-[25px] left-0 w-0 h-[1px] bg-muted/30 transition-all duration-300 group-hover:w-full" />
            )}
          </button>
        );
      })}
      
      {/* Decorative Tab Metadata */}
      <div className="hidden lg:flex items-center ml-auto gap-4 opacity-30">
        <div className="w-16 h-[1px] bg-line" />
        <span className="label-caps text-[9px] tracking-[0.4em] text-muted">
          ARCHIVE_SELECT_V1.0
        </span>
      </div>
    </div>
  );
};