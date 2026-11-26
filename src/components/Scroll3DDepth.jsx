import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

export default function Scroll3DDepth({ children, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start 0.35'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
  });

  const rotateX = useTransform(smoothProgress, [0, 1], [5, 0]);
  const scale   = useTransform(smoothProgress, [0, 1], [0.97, 1]);
  const y       = useTransform(smoothProgress, [0, 1], [28, 0]);
  const opacity = useTransform(smoothProgress, [0, 0.7], [0.55, 1]);

  return (
    <div ref={ref} style={{ perspective: '1200px' }} className={className}>
      <motion.div
        style={{
          rotateX,
          scale,
          y,
          opacity,
          transformStyle: 'preserve-3d',
          transformOrigin: 'center top',
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
