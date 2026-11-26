import { ArrowUp, ArrowUpRight, Download, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionLabel from './SectionLabel';
import { PROFILE } from '../data/portfolioData';
import { fadeUp, slideLeft, slideRight, staggerContainer, staggerItem, viewportOnce } from '../animations';
import { RESUME_URL } from './Navbar';

export default function ContactFooter() {
  return (
    <>
      <section id="contact" className="chapter relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/3 h-[420px] w-[420px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(255,140,89,0.1), transparent 65%)' }}
        />

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          <SectionLabel index="06" title="THE NEXT CHAPTER" descriptor="LET'S MAKE IT MATTER" />
        </motion.div>

        <div className="relative z-10 max-w-[980px]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            custom={0.1}
            className="mb-6 flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[1.6px] text-[#b0aaa2]"
          >
            <motion.span
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="h-2 w-2 rounded-full bg-[#ff8c59]"
              aria-hidden="true"
            />
            <span>OPEN TO FULL-STACK, SOFTWARE &amp; CLOUD OPPORTUNITIES</span>
          </motion.div>

          <motion.h2
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            custom={0.15}
            className="font-display font-normal text-[#f1eee8]"
            style={{ fontSize: 'clamp(56px, 8.2vw, 134px)', lineHeight: 0.98, letterSpacing: '-0.04em' }}
          >
            Something great
            <br />
            starts with <em className="editorial-em text-[#e4d8c6]">a hello.</em>
          </motion.h2>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-10 flex flex-wrap items-center gap-8"
          >
            <motion.a
              variants={staggerItem}
              href={PROFILE.gmailUrl}
              target="_blank"
              rel="noreferrer"
              whileHover={{ x: 4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="editorial-link font-display text-[28px] text-[#f1eee8] sm:text-[32px]"
            >
              <span>Email Me</span>
              <ArrowUpRight className="h-5 w-5" />
            </motion.a>

            <motion.a
              variants={staggerItem}
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              whileHover={{ x: 4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="editorial-link font-display text-[28px] text-[#d5d0c7] sm:text-[32px]"
            >
              <span>Connect on LinkedIn</span>
              <ArrowUpRight className="h-5 w-5" />
            </motion.a>
          </motion.div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            custom={0.4}
            className="mt-8 font-mono text-[10px] uppercase tracking-[1.6px] text-[#e5cbb0]"
          >
            {PROFILE.location.toUpperCase()} · {PROFILE.phone} · {PROFILE.email.toUpperCase()}
          </motion.p>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            custom={0.5}
            className="mt-4 max-w-[460px] text-[15px] leading-[1.7] text-[#9d9d9d]"
          >
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </motion.p>

          {/* Resume Download Card */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            custom={0.6}
            className="mt-10"
          >
            <motion.a
              href={RESUME_URL}
              download="NarayanLalMali-Resume.pdf"
              whileHover={{ x: 4, borderColor: 'rgba(255,140,89,0.7)' }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="group inline-flex items-center gap-5 border border-[rgba(241,238,232,0.2)] bg-[#070707] px-7 py-5 transition-colors hover:bg-[#0e0e0e]"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[rgba(241,238,232,0.2)] text-[#ff8c59] transition-colors group-hover:border-[#ff8c59] group-hover:bg-[#ff8c59] group-hover:text-[#0c0c0c]">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[1.6px] text-[#e5cbb0]">
                  RÉSUMÉ · PDF · AVAILABLE NOW
                </p>
                <p className="mt-1 font-display text-[22px] leading-tight text-[#f1eee8]">
                  Download My Resume
                </p>
              </div>
              <Download className="ml-auto h-5 w-5 shrink-0 text-[#9d9d9d] transition-colors group-hover:text-[#ff8c59]" />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="gutter-x border-t border-[rgba(241,238,232,0.16)] py-10">
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-[rgba(241,238,232,0.12)] pb-8">
          <motion.a
            href="#top"
            whileHover={{ color: '#ff8c59' }}
            transition={{ duration: 0.2 }}
            className="font-display text-[24px] tracking-[-0.02em] text-[#f1eee8]"
          >
            {PROFILE.name}.
          </motion.a>

          <div className="flex flex-wrap items-center gap-6 text-[13px] text-[#b4b1aa]">
            {[
              { label: 'GitHub', href: PROFILE.githubUrl },
              { label: 'LinkedIn', href: PROFILE.linkedinUrl },
              { label: 'LeetCode', href: PROFILE.leetcodeUrl },
              { label: 'Email', href: PROFILE.gmailUrl },
            ].map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                whileHover={{ color: '#ff8c59', y: -2 }}
                transition={{ duration: 0.2 }}
                className="inline-flex items-center gap-1"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </motion.a>
            ))}

            <motion.a
              href="#top"
              aria-label="Back to top"
              whileHover={{ scale: 1.1, borderColor: '#ff8c59', color: '#ff8c59' }}
              transition={{ duration: 0.2 }}
              className="ml-2 flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(241,238,232,0.2)] text-[#f1eee8]"
            >
              <ArrowUp className="h-4 w-4" />
            </motion.a>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[1.6px] text-[#8d8a83] sm:text-[10px]">
          <span>© 2026 {PROFILE.name.toUpperCase()}</span>
          <span>BUILT WITH REACT, VITE, TAILWIND CSS &amp; FRAMER MOTION.</span>
          <span>JAIPUR, INDIA ↗ THE WORLD</span>
        </div>
      </footer>
    </>
  );
}
