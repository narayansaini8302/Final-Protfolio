import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionLabel from './SectionLabel';
import PerspectiveArt from './PerspectiveArt';
import { PERSPECTIVES, PROFILE } from '../data/portfolioData';
import { fadeUp, slideLeft, slideRight, staggerContainer, staggerItem, viewportOnce } from '../animations';

export default function AboutSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PERSPECTIVES[activeIndex];

  return (
    <section id="about" className="chapter">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={fadeUp}
        custom={0}
      >
        <SectionLabel
          index="01"
          title="THE PERSON BEHIND THE WORK"
          descriptor="A CONNECTED PERSPECTIVE"
        />
      </motion.div>

      <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-[0.86fr_1.14fr] lg:gap-[10%]">
        {/* Left: Interactive Perspective Visualizer */}
        <motion.div
          variants={slideRight}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          custom={0.1}
        >
          <div className="mb-3 flex items-center justify-between border-b border-[rgba(241,238,232,0.16)] pb-3 font-mono text-[10px] uppercase tracking-[1.6px] text-[#9d9d9d]">
            <span>THREE DISCIPLINES. ONE PERSPECTIVE.</span>
            <motion.span
              key={current.index}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="text-[#e5cbb0]"
            >
              {current.index}
            </motion.span>
          </div>

          <div className="border border-[rgba(241,238,232,0.16)] overflow-hidden">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <PerspectiveArt mode={current.art} caption={current.artCaption} />
            </motion.div>
          </div>

          {/* 3 Interactive Tab Buttons */}
          <div
            role="group"
            aria-label="Choose a perspective"
            className="mt-4 grid grid-cols-3 gap-2.5"
          >
            {PERSPECTIVES.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(idx)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className={`flex min-h-[48px] items-center justify-between border px-3.5 text-[12px] font-medium transition-colors duration-200 ${
                    isActive
                      ? 'border-[#e4d8c6] bg-[#e4d8c6] text-[#17120d]'
                      : 'border-[#5f503e] bg-transparent text-[#f1eee8] hover:border-[#ff8c59] hover:text-[#ff8c59]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </motion.button>
              );
            })}
          </div>

          {/* Live region content */}
          <motion.div
            key={current.id + '-content'}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            aria-live="polite"
            className="mt-6 border-t border-[rgba(241,238,232,0.12)] pt-5"
          >
            <h3 className="font-display text-[28px] leading-[1.15] text-[#f1eee8]">
              {current.headline}
            </h3>
            <p className="mt-2.5 text-[14px] leading-[1.65] text-[#aaa9a4]">
              {current.description}
            </p>
            <a href={current.href} className="editorial-link mt-4 text-[13px] text-[#f1eee8]">
              <span>{current.linkLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </motion.div>

          <p className="mt-6 font-mono text-[9px] uppercase tracking-[1.6px] text-[#7f7c75]">
            Choose a perspective.
          </p>
        </motion.div>

        {/* Right: Editorial Bio */}
        <motion.div
          variants={slideLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          custom={0.2}
          className="lg:pt-6"
        >
          <h2
            className="font-display font-normal text-[#f1eee8]"
            style={{
              fontSize: 'clamp(40px, 4.1vw, 64px)',
              lineHeight: 1.03,
              letterSpacing: '-0.03em',
            }}
          >
            Technology is
            <br />
            the starting point.
            <br />
            <em className="editorial-em text-[#e4d8c6]">Clean code is the craft.</em>
          </h2>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-9 space-y-5 text-[16px] leading-[1.72] text-[#b9b6af] sm:text-[17px]"
          >
            {PROFILE.aboutParagraphs.map((p, i) => (
              <motion.p key={i} variants={staggerItem} className={i === 0 ? 'text-[#f1eee8]' : ''}>
                {p}
              </motion.p>
            ))}
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            custom={0.3}
            className="mt-9"
          >
            <a href="#experience" className="editorial-link text-[14px] text-[#f1eee8]">
              <span>Explore my experience</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>

          <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-[rgba(241,238,232,0.16)] pt-6 font-mono text-[10px] uppercase tracking-[1.6px] text-[#9d9d9d]">
            {['FULL-STACK BUILDER.', '200+ DSA SOLVER.', '2× GCP CERTIFIED.'].map((tag) => (
              <motion.span
                key={tag}
                whileHover={{ color: '#e5cbb0' }}
                transition={{ duration: 0.2 }}
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
