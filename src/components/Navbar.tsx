import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenCommandMenu: () => void;
}

const NAV_LINKS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'credentials', label: 'Credentials', href: '#credentials' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar({ theme, onToggleTheme, onOpenCommandMenu }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    let frameId = 0;

    const detectActiveSection = () => {
      const marker = window.innerHeight * 0.35;
      let current = 'about';

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= marker) {
          current = link.id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48) {
        current = 'contact';
      }

      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(detectActiveSection);
    };

    detectActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      {/* Thin Page Reading-Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0%' }}
        className="fixed top-0 inset-x-0 h-[2px] z-50 bg-[#0F766E] dark:bg-[#2DD4BF] pointer-events-none"
      />

      <header className="fixed top-3.5 sm:top-5 inset-x-0 z-40 px-4 sm:px-6 pointer-events-none">
        <div className="max-w-5xl mx-auto pointer-events-auto">
          <div className="flex items-center justify-between gap-3 sm:gap-5 lg:gap-8 rounded-full bg-[#F8F7F3]/85 dark:bg-[#0E1726]/85 backdrop-blur-md border border-[#161922]/10 dark:border-white/10 px-3.5 sm:px-5 py-1.5 sm:py-2 shadow-sm">
            {/* Personal Brand Identity: Geometric Growth Symbol + Animated Name & Location */}
            <a
              href="#about"
              className="group inline-flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:focus-visible:ring-[#2DD4BF] rounded-xl pr-2 mr-1"
            >
              <motion.div
                key={`symbol-${theme}`}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl border border-[#0F766E]/20 dark:border-[#2DD4BF]/25 bg-[#0F766E]/[0.07] dark:bg-[#2DD4BF]/[0.09] text-[#0F766E] dark:text-[#2DD4BF] flex items-center justify-center shrink-0 will-change-transform"
                animate={
                  prefersReduced
                    ? undefined
                    : {
                        scale: [1, 1.05, 1],
                        filter:
                          theme === 'light'
                            ? [
                                'drop-shadow(0 0 0px rgba(15, 118, 110, 0))',
                                'drop-shadow(0 0 7px rgba(15, 118, 110, 0.34))',
                                'drop-shadow(0 0 0px rgba(15, 118, 110, 0))',
                              ]
                            : [
                                'drop-shadow(0 0 0px rgba(45, 212, 191, 0))',
                                'drop-shadow(0 0 9px rgba(45, 212, 191, 0.44))',
                                'drop-shadow(0 0 0px rgba(45, 212, 191, 0))',
                              ],
                      }
                }
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-[19px] h-[19px] sm:w-5 sm:h-5"
                  aria-hidden="true"
                >
                  {/* Curved ascending growth path */}
                  <path
                    d="M5 19C8 13.5 12.5 9.5 18.5 5.5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                  {/* Minimal upward arrow */}
                  <path
                    d="M14 5.5H18.5V10"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Subtle botanical leaf branching from the path */}
                  <path
                    d="M9.3 13C6.3 12.8 5.2 10.5 5.5 7.8C8.2 7.8 9.5 10 9.3 13Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.div>

              <span className="flex flex-col leading-none">
                <motion.span
                  key={`name-${theme}`}
                  className="inline-block origin-left will-change-transform text-[15.5px] sm:text-[18px] lg:text-[19px] font-semibold tracking-tight text-[#17324D] dark:text-[#F1F5F9] group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF] transition-colors duration-200"
                  animate={
                    prefersReduced
                      ? undefined
                      : {
                          scale: [1, 1.05, 1],
                          textShadow:
                            theme === 'light'
                              ? [
                                  '0 0 0px rgba(15, 118, 110, 0)',
                                  '0 1px 12px rgba(15, 118, 110, 0.34), 0 0 22px rgba(37, 99, 235, 0.18)',
                                  '0 0 0px rgba(15, 118, 110, 0)',
                                ]
                              : [
                                  '0 0 0px rgba(45, 212, 191, 0)',
                                  '0 0 14px rgba(45, 212, 191, 0.48), 0 0 26px rgba(56, 189, 248, 0.28)',
                                  '0 0 0px rgba(45, 212, 191, 0)',
                                ],
                        }
                  }
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  {PROFILE.name}
                </motion.span>
                <span className="hidden sm:block text-[11px] lg:text-[12px] font-normal text-[#5C6270] dark:text-[#9CA3AF] mt-0.5">
                  {PROFILE.location}
                </span>
              </span>
            </a>

            {/* Primary Navigation with Animated Underline */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-4 lg:gap-6 text-[14px] font-medium text-[#5C6270] dark:text-[#9CA3AF]"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative whitespace-nowrap shrink-0 py-1.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:focus-visible:ring-[#2DD4BF] rounded ${
                      isActive
                        ? 'text-[#161922] dark:text-[#F1F2F4]'
                        : 'hover:text-[#161922] dark:hover:text-[#F1F2F4]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-[#0F766E] dark:bg-[#2DD4BF]"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Controls: Command Search, Theme Toggle, Primary Contact */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onOpenCommandMenu}
                aria-label="Open quick search and command menu"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#161922]/10 dark:border-white/10 bg-[#161922]/[0.03] dark:bg-white/[0.04] hover:bg-[#161922]/[0.07] dark:hover:bg-white/[0.08] px-3 py-1.5 text-xs text-[#5C6270] dark:text-[#9CA3AF] hover:text-[#161922] dark:hover:text-[#F1F2F4] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:focus-visible:ring-[#2DD4BF]"
              >
                <Search className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline text-[11px] tabular-nums">Ctrl K</span>
              </button>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#161922]/10 dark:border-white/10 bg-[#161922]/[0.03] dark:bg-white/[0.04] hover:bg-[#161922]/[0.07] dark:hover:bg-white/[0.08] text-[#5C6270] dark:text-[#9CA3AF] hover:text-[#161922] dark:hover:text-[#F1F2F4] transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:focus-visible:ring-[#2DD4BF]"
              >
                {theme === 'dark' ? (
                  <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>

              <a
                href="#contact"
                className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#0F766E] dark:bg-[#14B8A6] text-white dark:text-[#0B1320] hover:opacity-90 px-4 py-1.5 text-xs font-medium transition-opacity duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:focus-visible:ring-[#2DD4BF]"
              >
                Contact
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#161922]/10 dark:border-white/10 text-[#161922] dark:text-[#F1F2F4] hover:bg-[#161922]/[0.05] dark:hover:bg-white/[0.08] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:focus-visible:ring-[#2DD4BF]"
              >
                {mobileOpen ? (
                  <X className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Menu className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Animated Mobile Navigation Drawer */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.nav
                aria-label="Mobile navigation"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="md:hidden mt-2 rounded-2xl bg-[#FCFCFA]/95 dark:bg-[#101A29]/95 backdrop-blur-md border border-[#161922]/10 dark:border-white/10 p-2.5 shadow-lg flex flex-col gap-1"
              >
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`px-3.5 py-2.5 rounded-xl text-sm transition-colors flex items-center justify-between ${
                        isActive
                          ? 'bg-[#0F766E]/10 dark:bg-[#2DD4BF]/10 text-[#0F766E] dark:text-[#2DD4BF] font-medium'
                          : 'text-[#161922] dark:text-[#F1F2F4] hover:bg-[#161922]/[0.04] dark:hover:bg-white/[0.05]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="text-xs font-normal text-[#0F766E] dark:text-[#2DD4BF]">
                          Current
                        </span>
                      )}
                    </a>
                  );
                })}
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}
