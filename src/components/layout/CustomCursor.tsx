import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export const CustomCursor = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible]   = useState(false);

  const mouseX = useSpring(0, { stiffness: 500, damping: 28 });
  const mouseY = useSpring(0, { stiffness: 500, damping: 28 });
  const ringX  = useSpring(0, { stiffness: 140, damping: 18, mass: 0.7 });
  const ringY  = useSpring(0, { stiffness: 140, damping: 18, mass: 0.7 });

  useEffect(() => {
    // Use clientX/clientY — these are always relative to viewport
    // so they work correctly regardless of which element is scrolling
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setIsHovering(
        target.tagName === 'BUTTON' ||
        target.tagName === 'A'      ||
        target.closest('.interactive-card') !== null ||
        target.closest('[role="dialog"]')   !== null ||
        getComputedStyle(target).cursor === 'pointer'
      );
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    // Use document instead of window to catch all elements including modals
    document.addEventListener('mousemove',   handleMouseMove, { passive: true });
    document.addEventListener('mouseover',   handleHover,     { passive: true });
    document.addEventListener('mouseleave',  handleMouseLeave);
    document.addEventListener('mouseenter',  handleMouseEnter);

    return () => {
      document.removeEventListener('mousemove',  handleMouseMove);
      document.removeEventListener('mouseover',  handleHover);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [mouseX, mouseY, ringX, ringY, isVisible]);

  // Hide on mobile — no cursor needed
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  return (
    <>
      {/* Main Cursor Dot */}
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 bg-gold rounded-full pointer-events-none z-[9999] mix-blend-difference cursor-dot"
        animate={{ opacity: isVisible ? 1 : 0 }}
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />

      {/* Outer Glow Ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 border border-gold/50 rounded-full pointer-events-none z-[9998]"
        animate={{
          scale:   isHovering ? 2.5 : 1,
          opacity: isVisible ? (isHovering ? 0.3 : 0.6) : 0,
        }}
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
    </>
  );
};