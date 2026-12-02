import { motion } from 'framer-motion';
import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { FilmographySection } from '../components/sections/FilmographySection';
import { NewsSection } from '../components/sections/NewsSection';
import { ContactSection } from '../components/sections/ContactSection';

/**
 * The home page is one calm, consistent page:
 *   Hero -> About -> Films -> Press -> Contact: plain section changes (a hairline between them), no wipes.
 */
const Home = () => {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-bg"
    >
      <HeroSection />
      <div className="relative z-10">
        <AboutSection />
        <FilmographySection />
        <NewsSection />
        <ContactSection />
      </div>
    </motion.main>
  );
};

export default Home;
