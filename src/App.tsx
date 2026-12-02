// App.tsx
import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Lenis from '@studio-freight/lenis';
import { AnimatePresence } from 'framer-motion';
import Home from './pages/Home';
import NewsAndEventPage from './pages/NewsAndEventPage';
import { Navbar } from './components/layout/Navbar';
import { LegalPage } from './pages/LegalPage';
import { Footer } from './components/layout/Footer';
import { CustomCursor } from './components/layout/CustomCursor';
import { AllFilmsPage } from './pages/Allfilmspage';
import { ScrollProgress } from './components/cinema/ScrollProgress';
import { Preloader } from './components/cinema/Preloader';
import { PageTransition } from './components/cinema/PageTransition';

function App() {
  const location = useLocation();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '100vh', transition: 'background-color 0.4s ease' }}>
      <Preloader />
      <PageTransition />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/newsandevent" element={<NewsAndEventPage />} />
          <Route path="/films" element={<AllFilmsPage />} />
          <Route path="/terms" element={<LegalPage type="terms" />} />
          <Route path="/privacy" element={<LegalPage type="privacy" />} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </div>
  );
}

export default App;