import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

export function AnimatedCounter({ value, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.8 });
  const [display, setDisplay] = useState(0);

  const numericVal = parseFloat(String(value).replace(/[^0-9.]/g, ''));
  const hasDecimal = String(value).includes('.');

  useEffect(() => {
    if (!isInView) return;
    const start = performance.now();
    const duration = 1800;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = numericVal * eased;
      setDisplay(hasDecimal ? Math.round(current * 100) / 100 : Math.floor(current));
      if (progress < 1) requestAnimationFrame(tick);
      else setDisplay(numericVal);
    };
    requestAnimationFrame(tick);
  }, [isInView, numericVal, hasDecimal]);

  return (
    <span ref={ref}>
      {hasDecimal ? display.toFixed(2) : display}
    </span>
  );
}
