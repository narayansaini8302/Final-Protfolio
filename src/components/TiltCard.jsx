import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';

// 3D tilt wrapper component
export function TiltCard({ children, className = '', factor = 8 }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 180, damping: 30 });
  const springY = useSpring(y, { stiffness: 180, damping: 30 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [factor, -factor]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-factor, factor]);
  const glowX   = useTransform(springX, [-0.5, 0.5], ['0%', '100%']);
  const glowY   = useTransform(springY, [-0.5, 0.5], ['0%', '100%']);

  const onMouseMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', transformPerspective: 900 }}
      className={`tilt-card ${className}`}
    >
      {/* Dynamic spotlight */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(180px circle at ${glowX} ${glowY}, rgba(255,140,89,0.08), transparent 70%)`,
        }}
      />
      {children}
    </motion.div>
  );
}
