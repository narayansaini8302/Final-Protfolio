import { lazy, Suspense, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProofStrip from './components/ProofStrip';
import AboutSection from './components/AboutSection';
import WorkSection from './components/WorkSection';
import SkillsSection from './components/SkillsSection';
import ImpactSection from './components/ImpactSection';
import CredentialsSection from './components/CredentialsSection';
import ContactFooter from './components/ContactFooter';
import SmoothScroll from './components/SmoothScroll';
import CustomCursor from './components/CustomCursor';
import Scroll3DDepth from './components/Scroll3DDepth';

const Ambient3D = lazy(() => import('./components/Ambient3D'));

// Page-load intro overlay
function IntroOverlay({ onDone }) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.9, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={onDone}
      className="fixed inset-0 z-[9000] flex items-center justify-center bg-[#030303]"
      style={{ pointerEvents: 'none' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-3"
      >
        <span
          className="font-display text-[clamp(42px,8vw,96px)] leading-none tracking-[-0.04em] text-[#f1eee8]"
          style={{ textShadow: '0 0 60px rgba(255,140,89,0.3)' }}
        >
          Narayan.
        </span>
        {/* Animated loading bar */}
        <div className="mt-4 h-[1px] w-32 overflow-hidden bg-[rgba(241,238,232,0.12)]">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full bg-[#ff8c59]"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [motionOn, setMotionOn] = useState(true);
  const [introVisible, setIntroVisible] = useState(true);

  useEffect(() => {
    document.documentElement.setAttribute('data-motion', motionOn ? 'on' : 'off');
  }, [motionOn]);

  useEffect(() => {
    const updateProgress = () => {
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) { setScrollProgress(0); return; }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <SmoothScroll>
      {/* Custom cursor — hidden on touch devices via CSS */}
      <CustomCursor />

      {/* Cinematic page-load intro */}
      <AnimatePresence>
        {introVisible && (
          <IntroOverlay onDone={() => setIntroVisible(false)} />
        )}
      </AnimatePresence>

      <div className="relative min-h-screen overflow-x-clip bg-[#030303] text-[#f1eee8]">
        {/* Skip link */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#ff8c59] focus:px-4 focus:py-2 focus:text-[12px] focus:font-medium focus:text-[#0c0c0c]"
        >
          Skip to content
        </a>

        {/* Scroll progress bar */}
        <motion.div
          aria-hidden="true"
          className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[#ff8c59]"
          style={{ scaleX: scrollProgress, transformOrigin: '0% 50%' }}
        />

        {/* Scroll-reactive 3D ambient backdrop */}
        <Suspense fallback={null}>
          <Ambient3D scrollProgress={scrollProgress} enabled={motionOn} />
        </Suspense>

        {/* Animated noise grain overlay */}
        <div className="noise-overlay pointer-events-none fixed inset-0 z-[1]" aria-hidden="true" />

        <Navbar />

        <main id="main" className="relative z-10">
          <Hero />
          <ProofStrip />
          <Scroll3DDepth><AboutSection /></Scroll3DDepth>
          <Scroll3DDepth><WorkSection /></Scroll3DDepth>
          <Scroll3DDepth><SkillsSection /></Scroll3DDepth>
          <Scroll3DDepth><ImpactSection /></Scroll3DDepth>
          <Scroll3DDepth><CredentialsSection /></Scroll3DDepth>
          <Scroll3DDepth><ContactFooter /></Scroll3DDepth>
        </main>

        {/* Motion toggle */}
        <motion.button
          type="button"
          onClick={() => setMotionOn((prev) => !prev)}
          aria-pressed={motionOn}
          whileHover={{ scale: 1.05, borderColor: '#ff8c59' }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-5 right-5 z-40 rounded-[3px] border border-[rgba(241,238,232,0.18)] bg-[#0e0e0ee8] px-3 py-2 font-mono text-[9px] uppercase tracking-[1.5px] text-[#c8c4bc] backdrop-blur-sm transition-colors hover:text-[#ff8c59]"
        >
          {motionOn ? '▷ MOTION ON' : '❚❚ MOTION OFF'}
        </motion.button>
      </div>
    </SmoothScroll>
  );
}
