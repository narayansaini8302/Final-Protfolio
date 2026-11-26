import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionLabel from './SectionLabel';
import PerspectiveArt from './PerspectiveArt';
import { EXPERIENCE, PERSPECTIVES, PROFILE, TIMELINE_MILESTONES } from '../data/portfolioData';
import { fadeUp, slideLeft, slideRight, staggerContainer, staggerItem, viewportOnce } from '../animations';

export default function ImpactSection() {
  const [impactTab, setImpactTab] = useState(1);
  const activePerspective = PERSPECTIVES[impactTab];

  return (
    <section id="impact" className="chapter">
      <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
        <SectionLabel index="04" title="IMPACT & EXPERIENCE" descriptor="PROBLEM SOLVING. ENGINEERING. DELIVERY." />
      </motion.div>

      {/* Header */}
      <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <motion.h2
          variants={slideRight}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          custom={0.1}
          className="font-display font-normal text-[#f1eee8]"
          style={{ fontSize: 'clamp(42px, 4.5vw, 70px)', lineHeight: 1.02, letterSpacing: '-0.03em' }}
        >
          Practice is a habit.
          <br />
          <em className="editorial-em text-[#e4d8c6]">Impact is shipped.</em>
        </motion.h2>
        <motion.p
          variants={slideLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          custom={0.2}
          className="max-w-[330px] text-[14px] leading-[1.65] text-[#aaa9a4] lg:text-right"
        >
          Every algorithm, backend API, and cloud deployment is built for real-world reliability.
        </motion.p>
      </div>

      {/* Hero Stat */}
      <div className="grid grid-cols-1 items-center gap-10 border-t border-[rgba(241,238,232,0.16)] py-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          custom={0.1}
          className="font-display font-normal text-[#f1eee8]"
          style={{ fontSize: 'clamp(92px, 15vw, 230px)', lineHeight: 0.88, letterSpacing: '-0.045em' }}
        >
          200<span className="text-[#ff8c59]">+</span>
        </motion.div>

        <motion.div
          variants={slideLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          custom={0.2}
        >
          <h3 className="font-display text-[32px] leading-[1.12] text-[#f1eee8] sm:text-[38px]">DSA problems solved. Foundations sharpened.</h3>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#aaa9a4]">
            Consistent algorithmic problem solving on LeetCode and GeeksforGeeks across Arrays, Strings, Linked Lists, Trees, Graphs, Dynamic Programming, Recursion, Stacks, Queues, and Hash Tables.
          </p>
          <a href={PROFILE.leetcodeUrl} target="_blank" rel="noreferrer" className="editorial-link mt-5 text-[13px] text-[#f1eee8]">
            <span>The practice behind the number</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </motion.div>
      </div>

      {/* 3-Column Sub-Metrics */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-1 gap-8 border-y border-[rgba(241,238,232,0.16)] py-10 md:grid-cols-3"
      >
        <motion.div variants={staggerItem} className="border-b border-[rgba(241,238,232,0.12)] pb-6 md:border-b-0 md:border-r md:border-[rgba(241,238,232,0.16)] md:pb-0 md:pr-8">
          <div className="font-display text-[52px] leading-none tracking-[-0.03em] text-[#f1eee8]">2<span className="text-[#ff8c59]">×</span></div>
          <p className="mt-3 text-[15px] font-medium text-[#f1eee8]">Google Cloud Certified</p>
          <p className="mt-1.5 text-[13px] leading-[1.6] text-[#9d9d9d]">Google Cloud Computing Foundations &amp; Cloud Engineering via Google / Credly (2025).</p>
        </motion.div>

        <motion.div variants={staggerItem} className="border-b border-[rgba(241,238,232,0.12)] pb-6 md:border-b-0 md:border-r md:border-[rgba(241,238,232,0.16)] md:pb-0 md:pr-8">
          <div className="font-display text-[52px] leading-none tracking-[-0.03em] text-[#f1eee8]">8.63</div>
          <p className="mt-3 text-[15px] font-medium text-[#f1eee8]">B.Tech CSE @ JECRC University</p>
          <p className="mt-1.5 text-[13px] leading-[1.6] text-[#9d9d9d]">Jaipur, Rajasthan — strong core foundation in Data Structures, Algorithms, and OOP.</p>
        </motion.div>

        <motion.div variants={staggerItem} className="border-l-2 border-[#ff8c59] pl-6">
          <p className="font-mono text-[10px] uppercase tracking-[1.6px] text-[#e5cbb0]">THE ENGINEERING ETHOS</p>
          <blockquote className="mt-3 font-display text-[28px] italic leading-[1.2] text-[#f1eee8]">
            Think clearly.<br />Write clean code.<br />Ship to the cloud.
          </blockquote>
        </motion.div>
      </motion.div>

      {/* Experience + Timeline */}
      <div id="experience" className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <motion.div
          variants={slideRight}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          custom={0.1}
        >
          <p className="font-mono text-[10px] uppercase tracking-[1.6px] text-[#e5cbb0]">WORK EXPERIENCE / {EXPERIENCE.company.toUpperCase()}</p>
          <h3 className="mt-3 font-display text-[42px] leading-[1.06] tracking-[-0.02em] text-[#f1eee8]">
            {EXPERIENCE.role}<br /><em className="editorial-em text-[#e4d8c6]">in production.</em>
          </h3>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[1.5px] text-[#ff8c59]">{EXPERIENCE.period}</p>
          <ul className="mt-7 space-y-4 text-[15px] leading-[1.7] text-[#b8b5ad]">
            {EXPERIENCE.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#ff8c59]" aria-hidden="true" />
                <span>{bullet}.</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <a href="#work" className="editorial-link text-[13px] text-[#f1eee8]">
              <span>See deployed applications</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={slideLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          custom={0.15}
          className="relative border-l border-[rgba(241,238,232,0.18)] pl-7"
        >
          <div className="space-y-9">
            {TIMELINE_MILESTONES.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.5, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <span aria-hidden="true" className="absolute -left-[33px] top-1.5 h-2.5 w-2.5 border border-[#ff8c59] bg-[#030303]" />
                <span className="font-mono text-[10px] uppercase tracking-[1.6px] text-[#ff8c59]">{item.year}</span>
                <h4 className="mt-1.5 font-display text-[26px] leading-[1.15] text-[#f1eee8]">{item.title}</h4>
                <p className="mt-2 text-[14px] leading-[1.65] text-[#aaa9a4]">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Boxed Interactive Panel */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        custom={0.1}
        className="mt-16 border border-[rgba(241,238,232,0.18)] bg-[#070707] p-6 sm:p-10"
      >
        <div className="mb-8 flex items-center justify-between font-mono text-[10px] uppercase tracking-[1.6px] text-[#9d9d9d]">
          <span>HOW THE CRAFT SCALES</span>
          <span className="text-[#e5cbb0]">{activePerspective.index}</span>
        </div>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="flex flex-wrap gap-2.5">
              {PERSPECTIVES.map((item, idx) => {
                const isActive = idx === impactTab;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setImpactTab(idx)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className={`inline-flex min-h-[42px] items-center gap-2 border px-4 text-[12px] font-medium transition-colors ${
                      isActive
                        ? 'border-[#e4d8c6] bg-[#e4d8c6] text-[#17120d]'
                        : 'border-[#5f503e] text-[#f1eee8] hover:border-[#ff8c59] hover:text-[#ff8c59]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </motion.button>
                );
              })}
            </div>
            <motion.div
              key={activePerspective.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="mt-7 font-display text-[36px] leading-[1.1] text-[#f1eee8]">{activePerspective.headline}</h3>
              <p className="mt-3 max-w-[460px] text-[15px] leading-[1.7] text-[#aaa9a4]">{activePerspective.description}</p>
            </motion.div>
          </div>
          <div className="mx-auto w-full max-w-[300px] border border-[rgba(241,238,232,0.14)]">
            <motion.div
              key={activePerspective.id + '-art'}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <PerspectiveArt mode={activePerspective.art} caption={activePerspective.artCaption} />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
