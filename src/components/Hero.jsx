import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { fadeIn, fadeUp, staggerContainer, staggerItem } from '../animations';
import { RESUME_URL } from './Navbar';

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  // Smooth scroll-driven parallax for 3D depth
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const fadeOutOnScroll = useTransform(scrollYProgress, [0, 0.7], [1, 0.15]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#030303] px-[var(--gutter)] pb-8 pt-24 sm:pb-10 sm:pt-28"
    >
      {/* Background ambient lighting & vertical guides */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(241, 238, 232, 0.03) 1px, transparent 1px)',
          backgroundSize: '25% 100%',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[10%] -translate-x-1/2 h-[500px] w-[500px] rounded-full blur-[120px] opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(255,140,89,0.35) 0%, transparent 70%)',
        }}
      />

      {/* TOP META BAR */}
      <motion.div
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        custom={0.2}
        className="relative z-20 mx-auto flex w-full max-w-[1400px] items-center justify-between font-mono text-[9px] uppercase tracking-[2px] text-[#8e8a83] sm:text-[10px]"
      >
        <div className="flex items-center gap-2.5">
          <motion.span
            animate={{ opacity: [1, 0.25, 1], scale: [1, 1.3, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="h-[5px] w-[5px] rounded-full bg-[#ff8c59]"
            aria-hidden="true"
          />
          <span>ENGINEER · DEVELOPER · BUILDER</span>
        </div>
        <div className="text-right tracking-[1.8px] text-[#a09c95]">
          <span>BASED IN INDIA · THINKING BEYOND</span>
        </div>
      </motion.div>

      {/* LEFT MARGINALIA (Editorial detail matching reference) */}
      <motion.aside
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        custom={0.4}
        aria-hidden="true"
        className="pointer-events-none absolute left-[var(--gutter)] top-[34%] z-20 hidden flex-col items-start gap-4 font-mono text-[9px] uppercase tracking-[2px] text-[#7a766f] lg:flex"
      >
        <span className="text-[#ff8c59]">01 / PRESENCE</span>
        <span className="text-base text-[#e5cbb0] font-light leading-none">+</span>
        <div className="flex flex-col gap-1 text-[8.5px] tracking-[1.8px] text-[#6b6760]">
          <span>ENGINEERING</span>
          <span>DEVELOPMENT</span>
          <span>HUMAN CONNECTION</span>
        </div>
      </motion.aside>

      {/* RIGHT MARGINALIA (Quick stats / context) */}
      <motion.aside
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        custom={0.45}
        aria-hidden="true"
        className="pointer-events-none absolute right-[var(--gutter)] top-[34%] z-20 hidden flex-col items-end gap-3 font-mono text-[9px] uppercase tracking-[1.8px] text-[#7a766f] lg:flex"
      >
        <span className="text-[#a09c95]">B.TECH CSE &apos;27</span>
        <span className="text-[8.5px] text-[#6b6760]">CGPA {PROFILE.education.cgpa}</span>
        <span className="text-[8.5px] text-[#6b6760]">200+ DSA PROBLEMS</span>
      </motion.aside>

      {/* CENTERED BLENDED B&W PORTRAIT (NO CARD, NO BOX - SEAMLESS MERGE INTO BG) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-start justify-center overflow-hidden"
      >
        <motion.div
          style={{ y: portraitY, scale: portraitScale, opacity: fadeOutOnScroll }}
          className="relative mt-8 sm:mt-6 h-[72vh] sm:h-[78vh] max-h-[820px] w-full max-w-[540px] sm:max-w-[620px] md:max-w-[680px] lg:max-w-[740px]"
        >
          {/* Black & White portrait with edge vignette mask */}
          <img
            src="/narayan-portrait.jpg"
            alt=""
            draggable="false"
            className="h-full w-full object-cover object-top"
            style={{
              filter: 'grayscale(100%) contrast(1.15) brightness(0.85)',
              WebkitMaskImage:
                'radial-gradient(ellipse 72% 64% at 50% 36%, black 35%, rgba(0,0,0,0.7) 58%, transparent 78%)',
              maskImage:
                'radial-gradient(ellipse 72% 64% at 50% 36%, black 35%, rgba(0,0,0,0.7) 58%, transparent 78%)',
            }}
          />

          {/* Deep bottom gradient to ensure seamless fade into #030303 background */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[65%]"
            style={{
              background:
                'linear-gradient(to top, #030303 0%, #030303 18%, rgba(3,3,3,0.85) 45%, rgba(3,3,3,0.3) 75%, transparent 100%)',
            }}
          />

          {/* Soft side edge fades to ensure zero visible borders */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-36"
            style={{
              background: 'linear-gradient(to right, #030303 0%, rgba(3,3,3,0.6) 50%, transparent 100%)',
            }}
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-24 sm:w-36"
            style={{
              background: 'linear-gradient(to left, #030303 0%, rgba(3,3,3,0.6) 50%, transparent 100%)',
            }}
          />

          {/* Top hairline dissolve */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-20"
            style={{
              background: 'linear-gradient(to bottom, #030303 0%, transparent 100%)',
            }}
          />
        </motion.div>
      </div>

      {/* FOREGROUND CONTENT: TYPOGRAPHY & CTAs OVERLAYING LOWER PORTRAIT */}
      <motion.div
        style={{ y: contentY }}
        className="relative z-20 mx-auto my-auto flex w-full max-w-[1100px] flex-col items-center justify-center pt-[28vh] sm:pt-[34vh] md:pt-[38vh] text-center"
      >
        {/* Eyebrow tag above name / over lower chest */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.3}
          className="mb-3 font-mono text-[9px] uppercase tracking-[2.4px] text-[#b2aca3] sm:text-[11px]"
        >
          A HUMAN PERSPECTIVE ON TECHNOLOGY
        </motion.p>

        {/* Large Signature Name (Upright First Name + Italic Last Name matching Sarthak Sharma) */}
        <motion.h1
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="font-display font-normal text-[#f1eee8]"
          style={{
            fontSize: 'clamp(54px, 9.2vw, 138px)',
            lineHeight: 0.94,
            letterSpacing: '-0.035em',
            textShadow: '0 4px 40px rgba(0,0,0,0.85)',
          }}
        >
          <motion.span variants={staggerItem} className="inline-block mr-3 sm:mr-5">
            {PROFILE.firstName}
          </motion.span>
          <motion.em
            variants={staggerItem}
            className="hero-em inline-block not-italic font-normal italic"
          >
            {PROFILE.lastName}
          </motion.em>
        </motion.h1>

        {/* Concise editorial subtitle */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.55}
          className="mt-6 max-w-[560px] px-4 text-[14px] leading-[1.65] text-[#b8b3aa] sm:text-[16px]"
          style={{ textShadow: '0 2px 20px rgba(0,0,0,0.9)' }}
        >
          I build products, architect cloud-native web systems,
          <br className="hidden sm:inline" /> and help engineering ideas come to life.
        </motion.p>

        {/* CTAs matching the reference design */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.7}
          className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-2.5 rounded-full border border-[rgba(241,238,232,0.22)] bg-[#0c0c0c]/85 px-6 py-3 text-[13px] font-medium text-[#f1eee8] backdrop-blur-md transition-all duration-300 hover:border-[#ff8c59] hover:bg-[#ff8c59]/10 hover:shadow-[0_0_24px_rgba(255,140,89,0.2)]"
          >
            <span>Explore my work</span>
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>

          <a
            href={RESUME_URL}
            download="NarayanLalMali-Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-[rgba(241,238,232,0.14)] bg-transparent px-5 py-3 text-[13px] font-medium text-[#c8c4bc] backdrop-blur-sm transition-all duration-300 hover:border-[#e5cbb0] hover:text-[#f1eee8]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          <a
            href="#contact"
            className="editorial-link inline-flex items-center gap-1.5 px-3 py-2 text-[13px] text-[#e5e2dc] transition-colors hover:text-[#ff8c59]"
          >
            <span>Start a conversation</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </motion.div>
      </motion.div>

      {/* BOTTOM STATUS BAR */}
      <motion.div
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        custom={0.85}
        className="relative z-20 mx-auto flex w-full max-w-[1400px] flex-wrap items-end justify-between gap-4 font-mono text-[8.5px] uppercase tracking-[1.8px] text-[#8e8a83] sm:text-[9.5px]"
      >
        <a
          href="#about"
          className="flex items-center gap-2.5 transition-colors hover:text-[#f1eee8]"
        >
          <motion.span
            animate={{ scaleY: [1, 1.4, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="block h-5 w-px origin-top bg-[#ff8c59]"
            aria-hidden="true"
          />
          <span>SCROLL TO DISCOVER ↓</span>
        </a>

        <span className="hidden md:inline tracking-[2px] text-[#736f68]">
          BUILDING &amp; SOLVING SINCE 2023
        </span>

        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="glow-on-hover transition-colors hover:text-[#ff8c59]"
        >
          AN ONGOING EXPLORATION ↗
        </a>
      </motion.div>
    </section>
  );
}
