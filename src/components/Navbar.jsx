import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const RESUME_URL = '/NarayanLalMali-Resume.pdf';

const NAV_ITEMS = [
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'credentials', label: 'Credentials', href: '#credentials' },
];

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [activeId, setActiveId] = useState('about');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > 120 && currentY > lastScrollY + 6) {
        setHidden(true);
        setMobileOpen(false);
      } else if (currentY < lastScrollY - 6 || currentY <= 80) {
        setHidden(false);
      }
      lastScrollY = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-38% 0px -48% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      data-hidden={hidden ? 'true' : 'false'}
      className={`fixed left-4 right-4 top-4 z-40 mx-auto max-w-[1120px] transition-all duration-300 sm:left-8 sm:right-8 ${
        hidden ? '-translate-y-24 opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}
    >
      <div className="glass-navigation flex h-[68px] items-center justify-between rounded-[22px] pl-6 pr-4 sm:pl-7 sm:pr-[22px]">
        {/* Wordmark */}
        <a
          href="#top"
          className="font-display text-[20px] tracking-[-0.3px] text-[#f1eee8] transition-colors hover:text-[#ff8c59]"
        >
          {PROFILE.name}
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative rounded-xl px-3 py-2 text-[12px] tracking-[0.2px] transition-colors ${
                  isActive
                    ? 'bg-white/[0.06] text-[#f1eee8]'
                    : 'text-[#b6b4ae] hover:text-[#f1eee8]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#ff8c59]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}

          {/* Resume download button */}
          <a
            href={RESUME_URL}
            download="NarayanLalMali-Resume.pdf"
            className="inline-flex items-center gap-2 rounded-[30px] border border-[#5f503e] px-4 py-[10px] text-[12px] text-[#e5cbb0] transition-all duration-300 hover:border-[#ff8c59] hover:bg-[#ff8c59] hover:text-[#0c0c0c]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          {/* Let's talk CTA */}
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-[30px] border border-[#4c4c4c] px-[18px] py-[10px] text-[12px] text-[#f1eee8] transition-all duration-300 hover:border-[#ff8c59] hover:bg-[#ff8c59] hover:text-[#0c0c0c]"
          >
            <span>Let&apos;s talk</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center gap-2 rounded-full border border-[#4c4c4c] px-4 py-2 text-[12px] text-[#f1eee8] transition-colors hover:border-[#ff8c59] lg:hidden"
        >
          <span>{mobileOpen ? 'Close' : 'Menu'}</span>
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile glass menu drawer */}
      {mobileOpen && (
        <div className="glass-navigation mt-3 rounded-[22px] p-6 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between border-b border-[rgba(241,238,232,0.16)] py-4 font-display text-[28px] text-[#f1eee8] transition-colors hover:text-[#ff8c59]"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-5 w-5 text-[#9d9d9d]" />
              </a>
            ))}
          </nav>

          {/* Mobile CTA row: Resume + Let's talk */}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <a
              href={RESUME_URL}
              download="NarayanLalMali-Resume.pdf"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 rounded-[30px] border border-[#5f503e] py-3.5 text-[13px] font-medium text-[#e5cbb0] transition-colors hover:bg-[#ff8c59] hover:text-[#0c0c0c]"
            >
              <Download className="h-4 w-4" />
              <span>Resume</span>
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 rounded-[30px] bg-[#e4d8c6] py-3.5 text-[13px] font-medium text-[#17120d] transition-colors hover:bg-[#ff8c59] hover:text-[#0c0c0c]"
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
