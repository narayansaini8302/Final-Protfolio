import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import SectionLabel from './SectionLabel';
import { SKILL_DISCIPLINES } from '../data/portfolioData';
import { fadeUp, slideLeft, slideRight, viewportOnce } from '../animations';

export default function SkillsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SKILL_DISCIPLINES[activeIdx];

  return (
    <section id="skills" className="chapter">
      <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
        <SectionLabel index="03" title="TECHNICAL SKILLS & APPROACH" descriptor="DEPTH MEETS PERSPECTIVE" />
      </motion.div>

      <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.88fr_1.12fr] lg:gap-[8%]">
        {/* Left: Heading + Synced Vertical Stepper */}
        <motion.div
          variants={slideRight}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          custom={0.1}
        >
          <h2
            className="font-display font-normal text-[#f1eee8]"
            style={{ fontSize: 'clamp(40px, 4.2vw, 66px)', lineHeight: 1.03, letterSpacing: '-0.03em' }}
          >
            How I build.
            <br />
            <em className="editorial-em text-[#e4d8c6]">From logic to deployment.</em>
          </h2>
          <p className="mt-4 text-[15px] text-[#aaa9a4]">Choose a discipline. Follow the engineering workflow.</p>

          <div className="mt-10 border-t border-[rgba(241,238,232,0.16)] pt-8">
            <motion.p
              key={current.id + '-label'}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="font-mono text-[10px] uppercase tracking-[1.6px] text-[#e5cbb0]"
            >
              {current.index}
            </motion.p>

            <div className="relative mt-7 space-y-6 pl-1">
              <div aria-hidden="true" className="absolute bottom-4 left-[19px] top-4 w-px bg-[rgba(241,238,232,0.18)]" />
              {current.steps.map((step, i) => (
                <motion.div
                  key={step.num + current.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex items-center gap-5"
                >
                  <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[rgba(241,238,232,0.28)] bg-[#030303] font-mono text-[10px] text-[#ff8c59]">
                    {step.num}
                  </span>
                  <span className="text-[14px] text-[#e5e2dc]">{step.label}</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-8">
              <a href={current.href} target={current.external ? '_blank' : undefined} rel={current.external ? 'noreferrer' : undefined} className="editorial-link text-[13px] text-[#f1eee8]">
                <span>{current.linkLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right: Accordion */}
        <motion.div
          variants={slideLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          custom={0.2}
          className="border-t border-[rgba(241,238,232,0.16)]"
        >
          {SKILL_DISCIPLINES.map((discipline, idx) => {
            const isOpen = idx === activeIdx;
            return (
              <div key={discipline.id} className="border-b border-[rgba(241,238,232,0.16)]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setActiveIdx(idx)}
                  className="flex w-full items-start justify-between gap-6 py-7 text-left transition-colors"
                >
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[1.6px] text-[#9d9d9d]">{discipline.index}</span>
                    <span
                      className={`mt-2 block font-display transition-colors ${isOpen ? 'text-[#f1eee8]' : 'text-[#c2beb6] hover:text-[#f1eee8]'}`}
                      style={{ fontSize: 'clamp(28px, 3vw, 40px)', lineHeight: 1.08, letterSpacing: '-0.02em' }}
                    >
                      {discipline.title}
                    </span>
                  </div>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-2 shrink-0 text-[#9d9d9d]"
                  >
                    {isOpen ? <Minus className="h-5 w-5 text-[#ff8c59]" /> : <Plus className="h-5 w-5" />}
                  </motion.span>
                </button>

                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden pb-8 pr-4"
                  >
                    <p className="text-[15px] leading-[1.7] text-[#aaa9a4]">{discipline.summary}</p>
                    <div className="mt-5 flex items-stretch gap-4 border-l-2 border-[#ff8c59] pl-4">
                      <p className="text-[13px] leading-[1.8] text-[#e4d8c6]">{discipline.items.join(' · ')}</p>
                    </div>
                  </motion.div>
                )}
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
