import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Minus, Plus } from 'lucide-react';
import SectionLabel from './SectionLabel';
import { EXPERIENCE, FEATURED_PROJECTS, MORE_WORK_ROWS, PROFILE } from '../data/portfolioData';
import { fadeUp, slideLeft, slideRight, staggerContainer, staggerItem, viewportOnce } from '../animations';

function RVisionPreview() {
  return (
    <div className="flex h-full flex-col justify-between bg-[#090909] p-5 sm:p-6">
      <div className="flex items-center justify-between border-b border-[rgba(241,238,232,0.1)] pb-3">
        <span className="font-mono text-[10px] uppercase tracking-[1.5px] text-[#e5cbb0]">
          RVISIONAI · OPENAI RESUME ENGINE
        </span>
        <span className="rounded-full border border-[#ff8c59]/40 bg-[#ff8c59]/10 px-2.5 py-0.5 font-mono text-[9px] text-[#ff8c59]">
          ATS READY
        </span>
      </div>
      <div className="my-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { label: 'MATCH SCORE', val: '92%', sub: 'Resume vs. JD alignment' },
          { label: 'SKILL GAPS', val: 'Identified', sub: 'Missing keywords & topics' },
          { label: 'INTERVIEW PREP', val: 'AI Q&A', sub: 'Role-tailored prompts' },
        ].map((item) => (
          <div key={item.label} className="border border-[rgba(241,238,232,0.12)] bg-[#0f0f0f] p-3.5">
            <p className="font-mono text-[9px] uppercase tracking-[1.4px] text-[#9d9d9d]">{item.label}</p>
            <p className="mt-2 font-display text-[32px] leading-none text-[#f1eee8]">{item.val}</p>
            <p className="mt-1.5 text-[11px] text-[#aaa9a4]">{item.sub}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {['React.js', 'Node.js', 'Express.js', 'MongoDB', 'OpenAI API'].map((tag) => (
          <span key={tag} className="border border-[rgba(241,238,232,0.14)] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[1.2px] text-[#c8c4bc]">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function NexoraPreview() {
  return (
    <div className="flex h-full flex-col justify-between bg-[#090909] p-5">
      <div className="flex items-center justify-between border-b border-[rgba(241,238,232,0.1)] pb-3">
        <span className="font-mono text-[9px] uppercase tracking-[1.4px] text-[#e5cbb0]">NEXORA · CHART.JS ANALYTICS</span>
        <span className="font-mono text-[9px] uppercase tracking-[1.4px] text-[#9d9d9d]">JWT + JSPDF</span>
      </div>
      <div className="my-5 space-y-3">
        {[
          { label: 'Multi-Category Budgeting', pct: '78%', color: '#ff8c59' },
          { label: 'PostgreSQL Persistence', pct: '92%', color: '#e4d8c6' },
          { label: 'PDF Statement Exports', pct: '64%', color: '#9d9d9d' },
        ].map((bar) => (
          <div key={bar.label}>
            <div className="mb-1.5 flex justify-between font-mono text-[9px] uppercase tracking-[1.2px] text-[#b4b0a8]">
              <span>{bar.label}</span>
              <span>{bar.pct}</span>
            </div>
            <div className="h-1.5 w-full bg-white/[0.06]">
              <div className="h-full" style={{ width: bar.pct, backgroundColor: bar.color }} />
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {['React.js', 'Django', 'PostgreSQL', 'JWT', 'Chart.js'].map((tag) => (
          <span key={tag} className="border border-[rgba(241,238,232,0.14)] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[1px] text-[#b8b4ac]">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function StaffSyncPreview() {
  return (
    <div className="flex h-full flex-col justify-between bg-[#090909] p-5">
      <div className="flex items-center justify-between border-b border-[rgba(241,238,232,0.1)] pb-3">
        <span className="font-mono text-[9px] uppercase tracking-[1.4px] text-[#e5cbb0]">STAFFSYNC · WORKFORCE &amp; PAYROLL</span>
        <span className="rounded-full border border-[#ff8c59]/40 bg-[#ff8c59]/10 px-2.5 py-0.5 font-mono text-[9px] text-[#ff8c59]">
          VERCEL + RAILWAY
        </span>
      </div>
      <div className="my-5 space-y-2.5">
        {[
          { label: 'Employees & Attendance', status: 'Manual Tracking', accent: '#ff8c59' },
          { label: 'Payroll & Client Billing', status: 'Auto Invoices', accent: '#e4d8c6' },
          { label: 'Payslips, Annexures & Letters', status: 'Puppeteer PDF', accent: '#9d9d9d' },
        ].map((row) => (
          <div key={row.label} className="flex items-center justify-between border border-[rgba(241,238,232,0.1)] bg-[#0f0f0f] px-3 py-2.5">
            <span className="font-mono text-[10px] tracking-[0.8px] text-[#d4d0c8]">{row.label}</span>
            <span className="font-mono text-[9px] uppercase tracking-[1.2px]" style={{ color: row.accent }}>{row.status}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {['React.js', 'TypeScript', 'Express.js', 'Prisma', 'PostgreSQL', 'Redis'].map((tag) => (
          <span key={tag} className="border border-[rgba(241,238,232,0.14)] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[1px] text-[#b8b4ac]">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function WorkSection() {
  const [notesOpen, setNotesOpen] = useState(false);
  const primary = FEATURED_PROJECTS[0];
  const secondary = FEATURED_PROJECTS[1];
  const tertiary = FEATURED_PROJECTS[2];

  return (
    <section id="work" className="chapter">
      <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} custom={0}>
        <SectionLabel index="02" title="SELECTED WORK" descriptor="BUILT. DEPLOYED. PUT INTO THE WORLD." />
      </motion.div>

      {/* Header Row */}
      <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <motion.h2
          variants={slideRight}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          custom={0.1}
          className="font-display font-normal text-[#f1eee8]"
          style={{ fontSize: 'clamp(42px, 4.6vw, 72px)', lineHeight: 1.01, letterSpacing: '-0.03em' }}
        >
          Ideas are a start.
          <br />
          <em className="editorial-em text-[#e4d8c6]">This is the work.</em>
        </motion.h2>
        <motion.p
          variants={slideLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          custom={0.2}
          className="max-w-[340px] text-[14px] leading-[1.65] text-[#aaa9a4] lg:text-right"
        >
          From AI-powered career tooling<br />to full-stack financial analytics.<br />
          Products I've built and shipped to production.
        </motion.p>
      </div>

      {/* Featured Card 01 */}
      <article className="grid grid-cols-1 items-center gap-9 border-t border-[rgba(241,238,232,0.16)] pt-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
        <motion.a
          variants={slideRight}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          custom={0.1}
          href={primary.liveUrl}
          target="_blank"
          rel="noreferrer"
          whileHover={{ borderColor: 'rgba(255,140,89,0.5)' }}
          className="group relative block border border-[rgba(241,238,232,0.18)] bg-[#0b0b0b]"
          style={{ transition: 'border-color 0.3s ease' }}
        >
          <div className="flex items-center justify-between border-b border-[rgba(241,238,232,0.14)] px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              {[0,1,2].map(i => <span key={i} className="h-2 w-2 rounded-full bg-white/20" />)}
            </div>
            <span className="font-mono text-[10px] tracking-[1px] text-[#9d9d9d]">{primary.domain}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#9d9d9d] transition-colors group-hover:text-[#ff8c59]" />
          </div>
          <RVisionPreview />
          <div className="flex items-center justify-between border-t border-[rgba(241,238,232,0.12)] px-4 py-2.5 font-mono text-[9px] uppercase tracking-[1.5px] text-[#9d9d9d]">
            <span>{primary.footerCaption}</span>
          </div>
          <motion.span
            aria-hidden="true"
            whileHover={{ scale: 1.1, backgroundColor: '#ff8c59', color: '#0c0c0c' }}
            transition={{ duration: 0.25 }}
            className="absolute -bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#f1eee8] text-[#0c0c0c] shadow-lg"
          >
            <ArrowRight className="h-5 w-5" />
          </motion.span>
        </motion.a>

        <motion.div
          variants={slideLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          custom={0.2}
          className="pt-2 lg:pt-0"
        >
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[1.6px]">
            <span className="text-[#ff8c59]">{primary.number}</span>
            <span className="text-[#9d9d9d]">{primary.category}</span>
          </div>
          <h3 className="mt-3 font-display text-[38px] leading-[1.08] tracking-[-0.02em] text-[#f1eee8] sm:text-[46px]">
            {primary.title}
          </h3>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#b4b1aa]">{primary.description}</p>
          <div className="mt-6">
            <a href={primary.liveUrl} target="_blank" rel="noreferrer" className="editorial-link text-[14px] text-[#f1eee8]">
              <span>{primary.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </article>

      {/* Cards 02 & 03 */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-16 grid grid-cols-1 gap-12 border-t border-[rgba(241,238,232,0.16)] pt-12 lg:grid-cols-2 lg:gap-10"
      >
        {/* Card 02: Nexora */}
        <motion.article variants={staggerItem} className="flex flex-col">
          <a
            href={secondary.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="group relative block border border-[rgba(241,238,232,0.18)] bg-[#0b0b0b] transition-colors hover:border-[#ff8c59]/50"
          >
            <div className="flex items-center justify-between border-b border-[rgba(241,238,232,0.14)] px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                {[0,1,2].map(i => <span key={i} className="h-2 w-2 rounded-full bg-white/20" />)}
              </div>
              <span className="font-mono text-[10px] tracking-[1px] text-[#9d9d9d]">{secondary.domain}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#9d9d9d] transition-colors group-hover:text-[#ff8c59]" />
            </div>
            <NexoraPreview />
            <div className="border-t border-[rgba(241,238,232,0.12)] px-4 py-2.5 font-mono text-[9px] uppercase tracking-[1.5px] text-[#9d9d9d]">{secondary.footerCaption}</div>
            <motion.span
              aria-hidden="true"
              whileHover={{ scale: 1.1, backgroundColor: '#ff8c59', color: '#0c0c0c' }}
              transition={{ duration: 0.25 }}
              className="absolute -bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#f1eee8] text-[#0c0c0c] shadow-lg"
            >
              <ArrowRight className="h-4 w-4" />
            </motion.span>
          </a>
          <div className="mt-8">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[1.6px]">
              <span className="text-[#ff8c59]">{secondary.number}</span>
              <span className="text-[#9d9d9d]">{secondary.category}</span>
            </div>
            <h3 className="mt-3 font-display text-[34px] leading-[1.1] tracking-[-0.02em] text-[#f1eee8]">{secondary.title}</h3>
            <p className="mt-3 text-[14px] leading-[1.65] text-[#b4b1aa]">{secondary.description}</p>
            <div className="mt-5">
              <a href={secondary.liveUrl} target="_blank" rel="noreferrer" className="editorial-link text-[13px] text-[#f1eee8]">
                <span>{secondary.ctaLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </motion.article>

        {/* Card 03: StaffSync */}
        <motion.article variants={staggerItem} className="flex flex-col">
          <a
            href={tertiary.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="group relative block border border-[rgba(241,238,232,0.18)] bg-[#0b0b0b] transition-colors hover:border-[#ff8c59]/50"
          >
            <div className="flex items-center justify-between border-b border-[rgba(241,238,232,0.14)] px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                {[0,1,2].map(i => <span key={i} className="h-2 w-2 rounded-full bg-white/20" />)}
              </div>
              <span className="font-mono text-[10px] tracking-[1px] text-[#9d9d9d]">{tertiary.domain}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#9d9d9d] transition-colors group-hover:text-[#ff8c59]" />
            </div>
            <StaffSyncPreview />
            <div className="border-t border-[rgba(241,238,232,0.12)] px-4 py-2.5 font-mono text-[9px] uppercase tracking-[1.5px] text-[#9d9d9d]">{tertiary.footerCaption}</div>
            <motion.span
              aria-hidden="true"
              whileHover={{ scale: 1.1, backgroundColor: '#ff8c59', color: '#0c0c0c' }}
              transition={{ duration: 0.25 }}
              className="absolute -bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#f1eee8] text-[#0c0c0c] shadow-lg"
            >
              <ArrowRight className="h-4 w-4" />
            </motion.span>
          </a>
          <div className="mt-8">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[1.6px]">
              <span className="text-[#ff8c59]">{tertiary.number}</span>
              <span className="text-[#9d9d9d]">{tertiary.category}</span>
            </div>
            <h3 className="mt-3 font-display text-[34px] leading-[1.1] tracking-[-0.02em] text-[#f1eee8]">{tertiary.title}</h3>
            <p className="mt-3 text-[14px] leading-[1.65] text-[#b4b1aa]">{tertiary.description}</p>
            <div className="mt-5 flex flex-wrap items-center gap-6">
              <a href={tertiary.liveUrl} target="_blank" rel="noreferrer" className="editorial-link text-[13px] text-[#f1eee8]">
                <span>{tertiary.ctaLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a href={tertiary.repoUrl} target="_blank" rel="noreferrer" className="editorial-link text-[13px] text-[#c8c4bc]">
                <span>GitHub repository</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </motion.article>
      </motion.div>

      {/* Card 04: InternPe */}
      <motion.article
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        custom={0.15}
        className="mt-16 grid grid-cols-1 items-center gap-9 border-t border-[rgba(241,238,232,0.16)] pt-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14"
      >
        <a
          href="#experience"
          className="group relative flex min-h-[260px] flex-col justify-between overflow-hidden border border-[rgba(241,238,232,0.18)] bg-[#0b0b0b] p-6 transition-colors hover:border-[#ff8c59]/50"
        >
          <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(circle at 80% 25%, rgba(255,140,89,0.11), transparent 55%)' }} />
          <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[1.5px] text-[#e5cbb0]">
            <span>INDUSTRY INTERNSHIP</span>
            <span>{EXPERIENCE.period}</span>
          </div>
          <div className="relative z-10 my-6">
            <p className="font-mono text-[10px] uppercase tracking-[1.6px] text-[#9d9d9d]">{EXPERIENCE.company}</p>
            <p className="mt-2 font-display text-[34px] leading-[1.08] text-[#f1eee8]">{EXPERIENCE.role}</p>
            <p className="mt-3 max-w-[460px] text-[13px] leading-[1.6] text-[#aaa9a4]">{EXPERIENCE.bullets[0]}.</p>
          </div>
          <div className="relative z-10 flex items-center justify-between border-t border-[rgba(241,238,232,0.12)] pt-3 font-mono text-[9px] uppercase tracking-[1.5px] text-[#9d9d9d]">
            <span>VERCEL · RENDER · TEAM DELIVERY</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(241,238,232,0.28)] text-[#f1eee8] transition-colors group-hover:border-[#ff8c59] group-hover:bg-[#ff8c59] group-hover:text-[#0c0c0c]">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </a>
        <div>
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[1.6px]">
            <span className="text-[#ff8c59]">04</span>
            <span className="text-[#9d9d9d]">Professional experience</span>
          </div>
          <h3 className="mt-3 font-display text-[34px] leading-[1.1] tracking-[-0.02em] text-[#f1eee8]">{EXPERIENCE.company} — {EXPERIENCE.role}</h3>
          <p className="mt-3 text-[14px] leading-[1.65] text-[#b4b1aa]">{EXPERIENCE.bullets[1]}. {EXPERIENCE.bullets[2]}.</p>
          <div className="mt-5">
            <a href="#experience" className="editorial-link text-[13px] text-[#f1eee8]">
              <span>Read full experience &amp; timeline</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </motion.article>

      {/* MORE WAYS I BUILD */}
      <div className="mt-20">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[1.6px] text-[#9d9d9d]">MORE WAYS I BUILD</p>
        <div className="border-t border-[rgba(241,238,232,0.16)]">
          {MORE_WORK_ROWS.map((row) => (
            <motion.a
              key={row.index}
              href={row.href}
              target={row.external ? '_blank' : undefined}
              rel={row.external ? 'noreferrer' : undefined}
              whileHover={{ paddingLeft: '8px' }}
              transition={{ duration: 0.2 }}
              className="group flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(241,238,232,0.16)] py-6 transition-colors hover:border-[#ff8c59]/50"
            >
              <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-8">
                <span className="font-mono text-[10px] uppercase tracking-[1.5px] text-[#9d9d9d]">{row.index}</span>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-display text-[#f1eee8] transition-colors group-hover:text-[#ff8c59]" style={{ fontSize: 'clamp(26px, 3vw, 42px)', lineHeight: 1.1 }}>
                    {row.title}
                  </span>
                  <span className="rounded-full border border-[rgba(241,238,232,0.22)] px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[1.2px] text-[#e5cbb0]">
                    {row.badge}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5 text-[#9d9d9d] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ff8c59]" />
            </motion.a>
          ))}

          {/* Expandable disclosure */}
          <div className="border-b border-[rgba(241,238,232,0.16)]">
            <button
              type="button"
              aria-expanded={notesOpen}
              onClick={() => setNotesOpen((prev) => !prev)}
              className="flex w-full items-center justify-between py-5 text-left text-[14px] text-[#d4d0c8] transition-colors hover:text-[#ff8c59]"
            >
              <span>Inside the engineering architecture</span>
              <motion.span animate={{ rotate: notesOpen ? 45 : 0 }} transition={{ duration: 0.25 }}>
                {notesOpen ? <Minus className="h-4 w-4 text-[#ff8c59]" /> : <Plus className="h-4 w-4 text-[#9d9d9d]" />}
              </motion.span>
            </button>
            {notesOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden pb-6 pr-6 text-[14px] leading-[1.7] text-[#aaa9a4]"
              >
                <p>
                  <strong className="font-medium text-[#f1eee8]">RVisionAI</strong> pairs a React.js frontend with Node.js + Express.js backend, MongoDB persistence, and OpenAI API pipelines to parse resumes against job descriptions, surface skill gaps, generate interview questions, and export ATS-friendly resumes.{' '}
                  <strong className="font-medium text-[#f1eee8]">Nexora</strong> combines React.js with a Django REST backend, PostgreSQL database, JWT auth, Chart.js analytics, and client-side jsPDF financial reporting.{' '}
                  <strong className="font-medium text-[#f1eee8]">StaffSync</strong> pairs a React.js, Vite, and Tailwind CSS frontend (deployed on Vercel) with a Node.js, Express.js, TypeScript, PostgreSQL, and Prisma ORM backend (hosted on Railway), using Redis caching and Puppeteer to power manual attendance tracking, salary &amp; payroll processing, multi-client billing, and automated PDF generation for invoices, annexures, payslips, and joining letters.
                </p>
                <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="editorial-link mt-4 text-[13px] text-[#f1eee8]">
                  <span>Browse source repositories on GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </motion.div>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <motion.a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="hero-pill-cta inline-flex w-fit items-center gap-3 rounded-[40px] px-7 py-3.5 text-[13px] font-medium text-[#f1eee8]"
          >
            <span>Explore GitHub repositories</span>
            <ArrowRight className="h-4 w-4" />
          </motion.a>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[13px] text-[#c8c4bc]">
            {[
              { label: 'Featured projects', href: '#work' },
              { label: 'Technical stack', href: '#skills' },
              { label: 'Certifications', href: '#credentials' },
              { label: 'LeetCode profile', href: PROFILE.leetcodeUrl, external: true },
            ].map((link) => (
              <a key={link.label} href={link.href} target={link.external ? '_blank' : undefined} rel={link.external ? 'noreferrer' : undefined} className="editorial-link">
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
