import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROOF_STATS } from '../data/portfolioData';
import { staggerContainer, staggerItem, viewportOnce } from '../animations';
import { AnimatedCounter } from './AnimatedCounter';

export default function ProofStrip() {
  return (
    <section
      aria-label="Key milestones"
      className="gutter-x border-y border-[rgba(241,238,232,0.16)] bg-[#080808] py-9 md:py-11"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-1 gap-7 md:grid-cols-[1.2fr_1.4fr_1.1fr_1fr] md:gap-9"
      >
        {PROOF_STATS.map((stat) => (
          <motion.div
            key={stat.label}
            variants={staggerItem}
            className="border-b border-[rgba(241,238,232,0.12)] pb-5 md:border-b-0 md:border-r md:border-[rgba(241,238,232,0.16)] md:pb-0 md:pr-8"
          >
            <div className="font-display text-[40px] leading-none tracking-[-1.6px] text-[#f1eee8]">
              <AnimatedCounter value={stat.value} />
              {stat.suffix && <span className="text-[#ff8c59]">{stat.suffix}</span>}
            </div>
            <p className="mt-2.5 max-w-[240px] text-[12px] leading-[1.5] text-[#9d9d9d]">
              {stat.label}
            </p>
          </motion.div>
        ))}

        <motion.a
          variants={staggerItem}
          href="#impact"
          whileHover={{ x: 4 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="group flex items-center justify-between gap-4 font-mono text-[10px] uppercase leading-[1.6] tracking-[1.6px] text-[#d6d3cc] transition-colors hover:text-[#ff8c59]"
        >
          <span>THE CODE.<br />THE REAL-WORLD IMPACT.</span>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-[#ff8c59] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </motion.a>
      </motion.div>
    </section>
  );
}
