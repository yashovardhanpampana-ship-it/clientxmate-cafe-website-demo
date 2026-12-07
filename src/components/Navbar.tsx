import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/cafeData';
import { EDITORIAL_EASE } from './Reveal';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('#home');
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'story', 'menu', 'experience', 'gallery', 'reservations', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <motion.header
      initial={prefersReducedMotion ? false : { y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-[#EDE3D3]/12 bg-[#171411]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-[#171411]/85 via-[#171411]/42 to-transparent'
      }`}
    >
      {/* Subtle compositor-only reading progress hairline */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-[#A47B50]/65 via-[#C2A46D] to-[#F8F5EF]/90"
        />
      )}

      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-6 lg:h-[74px] lg:px-10">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#home"
          onClick={handleNavClick}
          className="font-serif text-xl font-medium tracking-[0.16em] text-[#F8F5EF] whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-85 sm:text-2xl"
        >
          NOIR &amp; BEAN
        </a>

        {/* Zone 2: 5 concise single-line navigation links with gliding layoutId underline */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`group relative py-1.5 text-[13px] font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive ? 'text-[#F8F5EF]' : 'text-[#EDE3D3]/75 hover:text-[#F8F5EF]'
                }`}
              >
                {link.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 360, damping: 30 }
                    }
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#C2A46D]"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#A47B50]/75 transition-transform duration-200 group-hover:scale-x-100"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA on desktop + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#reservations"
            className="btn-tactile hidden items-center justify-center border border-[#A47B50]/85 bg-[#A47B50]/14 px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#F8F5EF] whitespace-nowrap shrink-0 hover:bg-[#A47B50] hover:text-[#171411] md:inline-flex"
          >
            Reserve a Table
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="btn-tactile inline-flex h-11 w-11 items-center justify-center border border-[#EDE3D3]/20 text-[#F8F5EF] hover:border-[#A47B50] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer with Staggered Links */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile Navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="border-t border-[#EDE3D3]/10 bg-[#171411]/96 px-6 pb-8 pt-4 backdrop-blur-lg md:hidden"
          >
            <div className="flex flex-col divide-y divide-[#EDE3D3]/10">
              {NAV_LINKS.map((link, index) => {
                const isActive = activeHref === link.href;
                return (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={handleNavClick}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.28,
                      delay: index * 0.045,
                      ease: EDITORIAL_EASE,
                    }}
                    className={`flex min-h-[48px] items-center justify-between py-3 font-serif text-2xl transition-colors duration-150 ${
                      isActive ? 'text-[#C2A46D]' : 'text-[#F8F5EF] hover:text-[#C2A46D]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="text-[11px] font-sans tracking-[0.16em] uppercase text-[#A47B50]">
                      {isActive ? 'Viewing' : 'Explore'}
                    </span>
                  </motion.a>
                );
              })}
            </div>
            <div className="mt-6">
              <a
                href="#reservations"
                onClick={handleNavClick}
                className="btn-tactile flex min-h-[48px] w-full items-center justify-center bg-[#A47B50] px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#171411] hover:bg-[#EDE3D3]"
              >
                Reserve a Table
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
