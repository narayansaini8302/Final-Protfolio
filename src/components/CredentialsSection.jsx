import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Award, Code2, Eye, Github, Linkedin, X } from 'lucide-react';
import SectionLabel from './SectionLabel';
import { CREDENTIALS, PROFILE } from '../data/portfolioData';
import { fadeUp, slideLeft, slideRight, staggerContainer, staggerItem, viewportOnce } from '../animations';

const FILTERS = [
  { id: 'all', label: 'All credentials' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
];

export default function CredentialsSection() {
  const [filter, setFilter] = useState('all');
  const [selectedCert, setSelectedCert] = useState(null);

  const visibleItems = filter === 'all' ? CREDENTIALS : CREDENTIALS.filter((item) => item.category === filter);
  const formattedCount = String(visibleItems.length).padStart(2, '0');

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e) => { if (e.key === 'Escape') setSelectedCert(null); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  return (
    <section id="credentials" className="chapter">
      <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
        <SectionLabel index="05" title="CERTIFICATIONS & ACHIEVEMENTS" descriptor="VERIFIED. RECOGNIZED. EARNED." />
      </motion.div>

      {/* Header */}
      <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <motion.h2
          variants={slideRight}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          custom={0.1}
          className="font-display font-normal text-[#f1eee8]"
          style={{ fontSize: 'clamp(42px, 4.5vw, 70px)', lineHeight: 1.02, letterSpacing: '-0.03em' }}
        >
          Credentials.
          <br />
          <em className="editorial-em text-[#e4d8c6]">Backed by practice.</em>
        </motion.h2>
        <motion.div
          variants={slideLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          custom={0.2}
          className="max-w-[340px] lg:text-right"
        >
          <p className="text-[14px] leading-[1.65] text-[#aaa9a4]">
            Google Cloud engineering foundations, C++ mastery, and national-level hackathon participation.
          </p>
          <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="editorial-link mt-4 text-[13px] text-[#f1eee8]">
            <span>Verify on LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </motion.div>
      </div>

      {/* Filter Bar */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        custom={0.1}
        className="mb-10 flex flex-wrap items-center justify-between gap-4 border-y border-[rgba(241,238,232,0.16)] py-4"
      >
        <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter credentials">
          {FILTERS.map((item) => {
            const isActive = filter === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setFilter(item.id)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`min-h-[44px] rounded-[40px] border px-[21px] text-[12px] font-medium transition-colors ${
                  isActive
                    ? 'border-[#e5daca] bg-[#e5daca] text-[#100c08]'
                    : 'border-[#4a443b] bg-transparent text-[#f1eee8] hover:border-[#ff8c59]'
                }`}
              >
                {item.label}
              </motion.button>
            );
          })}
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[1.6px] text-[#9d9d9d]">{formattedCount} SELECTED CREDENTIALS</span>
      </motion.div>

      {/* Credentials Grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
      >
        {visibleItems.map((item) => (
          <motion.article
            key={item.id}
            variants={staggerItem}
            className="flex flex-col"
            layout
          >
            {item.image ? (
              <motion.button
                type="button"
                onClick={() => setSelectedCert(item)}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="group relative aspect-video w-full overflow-hidden border border-[rgba(241,238,232,0.18)] bg-[#0b0b0b] text-left"
                aria-label={`Inspect ${item.title}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <span className="absolute left-3 top-3 border border-white/15 bg-black/70 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[1.4px] text-[#f1eee8] backdrop-blur-sm">
                  {item.badge}
                </span>
                <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/55 text-[#f1eee8] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#ff8c59] group-hover:bg-[#ff8c59] group-hover:text-[#0c0c0c]">
                  <Eye className="h-4 w-4" />
                </span>
              </motion.button>
            ) : (
              <div className="relative flex aspect-video w-full flex-col justify-between overflow-hidden border border-[rgba(241,238,232,0.18)] bg-[#090909] p-5">
                <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(circle at 82% 20%, rgba(255,140,89,0.14), transparent 55%)' }} />
                <div className="relative z-10 flex items-center justify-between">
                  <span className="border border-white/15 bg-black/60 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[1.4px] text-[#e5cbb0]">{item.badge}</span>
                  <Award className="h-4 w-4 text-[#ff8c59]" />
                </div>
                <div className="relative z-10">
                  <div className="font-display text-[48px] leading-none text-[#f1eee8]">{item.stat}</div>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[1.5px] text-[#9d9d9d]">{item.statLabel}</p>
                </div>
              </div>
            )}

            <div className="mt-5 flex flex-1 flex-col">
              <p className="font-mono text-[10px] uppercase tracking-[1.5px] text-[#e5cbb0]">{item.eyebrow}</p>
              <h3 className="mt-2 font-display text-[28px] leading-[1.15] text-[#f1eee8]">{item.title}</h3>
              <p className="mt-2.5 flex-1 text-[14px] leading-[1.65] text-[#aaa9a4]">{item.subtitle}</p>
              <div className="mt-5">
                {item.image ? (
                  <button type="button" onClick={() => setSelectedCert(item)} className="editorial-link text-[13px] text-[#f1eee8]">
                    <span>{item.ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                ) : item.externalUrl ? (
                  <a href={item.externalUrl} target="_blank" rel="noreferrer" className="editorial-link text-[13px] text-[#f1eee8]">
                    <span>{item.ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <a href={item.scrollTo || '#work'} className="editorial-link text-[13px] text-[#f1eee8]">
                    <span>{item.ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>

      {/* Platform Sub-Grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-20 border-t border-[rgba(241,238,232,0.16)] pt-12"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <motion.div variants={staggerItem}>
            <p className="font-mono text-[10px] uppercase tracking-[1.6px] text-[#9d9d9d]">PROFILES &amp; CODE</p>
            <h3 className="mt-3 font-display text-[34px] leading-[1.12] text-[#f1eee8]">
              Same curiosity.
              <br /><em className="editorial-em text-[#e4d8c6]">Across every platform.</em>
            </h3>
          </motion.div>

          {[
            {
              icon: <Github className="h-5 w-5 text-[#ff8c59]" />,
              eyebrow: 'GITHUB / @NARAYANSAINI8302',
              title: 'Code, commits & builds.',
              desc: 'Full-stack MERN, Django, and cloud projects structured for maintainability.',
              cta: 'Explore GitHub',
              href: PROFILE.githubUrl,
            },
            {
              icon: <Linkedin className="h-5 w-5 text-[#ff8c59]" />,
              eyebrow: 'LINKEDIN / NARAYAN LAL MALI',
              title: 'The journey behind the work.',
              desc: 'Open to internships, full-stack engineering roles, and collaborative projects.',
              cta: 'Connect on LinkedIn',
              href: PROFILE.linkedinUrl,
            },
          ].map((card) => (
            <motion.div key={card.cta} variants={staggerItem} className="border-l border-[rgba(113,97,76,0.35)] pl-7">
              {card.icon}
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[1.6px] text-[#e5cbb0]">{card.eyebrow}</p>
              <h4 className="mt-2 font-display text-[28px] leading-[1.15] text-[#f1eee8]">{card.title}</h4>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#aaa9a4]">{card.desc}</p>
              <a href={card.href} target="_blank" rel="noreferrer" className="editorial-link mt-4 text-[13px] text-[#f1eee8]">
                <span>{card.cta}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </motion.div>
          ))}
        </div>

        <motion.a
          variants={staggerItem}
          href={PROFILE.leetcodeUrl}
          target="_blank"
          rel="noreferrer"
          whileHover={{ borderColor: 'rgba(255,140,89,0.6)', x: 4 }}
          transition={{ duration: 0.25 }}
          className="group mt-10 flex items-center justify-between gap-4 border border-[rgba(241,238,232,0.18)] bg-[#080808] px-6 py-5"
        >
          <div className="flex items-center gap-3.5 text-[14px] text-[#f1eee8]">
            <Code2 className="h-5 w-5 text-[#ff8c59]" />
            <span>200+ algorithmic solutions &amp; problem solving on LeetCode (@narayansaini8302)</span>
          </div>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9d9d9d] transition-colors group-hover:text-[#ff8c59]" />
        </motion.a>
      </motion.div>

      {/* Certificate Lightbox Modal */}
      {selectedCert && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 24 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl border border-[rgba(241,238,232,0.22)] bg-[#0b0b0b] p-5 sm:p-7"
          >
            <div className="mb-4 flex items-start justify-between gap-4 border-b border-[rgba(241,238,232,0.14)] pb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[1.6px] text-[#e5cbb0]">{selectedCert.eyebrow}</p>
                <h3 className="mt-1 font-display text-[28px] leading-tight text-[#f1eee8]">{selectedCert.title}</h3>
              </div>
              <motion.button
                type="button"
                onClick={() => setSelectedCert(null)}
                whileHover={{ scale: 1.1, borderColor: '#ff8c59', color: '#ff8c59' }}
                aria-label="Close certificate preview"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[rgba(241,238,232,0.22)] text-[#f1eee8]"
              >
                <X className="h-4 w-4" />
              </motion.button>
            </div>
            <div className="overflow-hidden border border-[rgba(241,238,232,0.14)] bg-[#030303]">
              <img src={selectedCert.image} alt={selectedCert.title} className="max-h-[68vh] w-full object-contain" />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-[13px] text-[#aaa9a4]">
              <p className="max-w-xl">{selectedCert.subtitle}</p>
              {selectedCert.verifyUrl && (
                <a href={selectedCert.verifyUrl} target="_blank" rel="noreferrer" className="editorial-link text-[#f1eee8]">
                  <span>Verify credential</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
