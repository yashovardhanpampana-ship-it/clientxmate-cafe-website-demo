import { useRef } from 'react';
import { ArrowDown, ArrowDownRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { CAFE_IMAGES, HERO_PROVENANCE } from '../data/cafeData';
import { useIsDesktop } from '../hooks/useIsDesktop';
import { EditorialImage } from './EditorialImage';
import { EDITORIAL_EASE, MaskedLine } from './Reveal';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useIsDesktop(1024);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.25]);
  const enableParallax = isDesktop && !prefersReducedMotion;

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#171411] pt-16 lg:pt-[74px]"
    >
      {/* Background Cinematic Salon Photography with multi-plane desktop scroll parallax */}
      <motion.div
        style={enableParallax ? { y: parallaxY, scale: bgScale } : undefined}
        initial={prefersReducedMotion ? false : { scale: 1.08, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: EDITORIAL_EASE }}
        className="absolute inset-0 will-change-transform"
      >
        <EditorialImage
          src={CAFE_IMAGES.heroSalon}
          alt="NOIR & BEAN flagship coffee salon with roasted walnut paneling, travertine bar, and morning sunlight"
          title="NOIR & BEAN Flagship Salon"
          priority
          className="h-full w-full"
          imgClassName="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Multi-layered editorial scrims & breathing champagne ambient warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171411] via-[#171411]/55 to-[#171411]/58"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#171411]/92 via-[#171411]/48 to-transparent"
      />
      <div
        aria-hidden="true"
        className="animate-glow-drift pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_38%,rgba(194,164,109,0.14)_0%,rgba(23,20,17,0.58)_100%)]"
      />

      {/* Primary Hero Content with subtle scroll lift */}
      <motion.div
        style={enableParallax ? { y: contentY, opacity: contentOpacity } : undefined}
        className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-center px-6 py-16 lg:px-10 lg:py-24"
      >
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
          <div className="max-w-2xl lg:col-span-8">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: EDITORIAL_EASE }}
              className="mb-6 flex items-center gap-4"
            >
              <motion.span
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.75, delay: 0.25, ease: EDITORIAL_EASE }}
                className="h-px w-10 origin-left bg-[#C2A46D]"
              />
              <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#D6B287]">
                Specialty Coffee Roastery &amp; Artisan Boulangerie
              </p>
            </motion.div>

            <h1 className="font-display text-balance text-5xl font-normal leading-[1.03] tracking-[-0.015em] text-[#F8F5EF] sm:text-6xl lg:text-[5.25rem]">
              <MaskedLine immediate delay={0.22}>
                The Art of
              </MaskedLine>
              <MaskedLine immediate delay={0.34}>
                <em className="font-normal italic text-[#EDE3D3]">Slowing Down</em>
              </MaskedLine>
            </h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.45, ease: EDITORIAL_EASE }}
              className="mt-7 max-w-xl text-base leading-[1.75] text-[#EDE3D3]/90 sm:text-[1.08rem]"
            >
              Single-origin micro-lot extractions, seventy-two-hour laminated viennoiserie, and an
              intimate walnut-and-travertine salon crafted for unhurried mornings.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.56, ease: EDITORIAL_EASE }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#reservations"
                className="group btn-tactile inline-flex min-h-[50px] items-center justify-center gap-2.5 bg-[#A47B50] px-8 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#171411] whitespace-nowrap shrink-0 hover:bg-[#EDE3D3]"
              >
                <span>Reserve a Table</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>

              <a
                href="#menu"
                className="btn-tactile inline-flex min-h-[50px] items-center justify-center border border-[#EDE3D3]/35 bg-[#171411]/45 px-8 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-[#F8F5EF] whitespace-nowrap shrink-0 backdrop-blur-sm hover:border-[#C2A46D] hover:text-[#D6B287]"
              >
                Explore the Menu
              </a>
            </motion.div>
          </div>

          {/* Editorial Right-Side Salon Note & Kinetic Scroll Cue */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.48, ease: EDITORIAL_EASE }}
            className="hidden flex-col items-end justify-end text-right lg:col-span-4 lg:flex"
          >
            <div className="border-r border-[#C2A46D]/65 pr-5">
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#D6B287]">
                Salon Quarter · Est. 2019
              </p>
              <p className="mt-1.5 font-serif text-xl italic text-[#EDE3D3]/90">
                Twenty-eight walnut &amp; travertine seats
              </p>
            </div>

            <a
              href="#story"
              aria-label="Scroll to Our Story"
              className="group mt-10 inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.22em] uppercase text-[#EDE3D3]/75 transition-colors duration-150 hover:text-[#C2A46D]"
            >
              <span>Scroll to Explore</span>
              <span className="inline-flex h-10 w-10 items-center justify-center border border-[#EDE3D3]/25 transition-colors duration-200 group-hover:border-[#C2A46D]">
                <motion.span
                  animate={prefersReducedMotion ? undefined : { y: [-2, 3, -2] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-flex"
                >
                  <ArrowDown className="h-3.5 w-3.5 text-[#C2A46D]" aria-hidden="true" />
                </motion.span>
              </span>
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Subtle Studio Signature near bottom of Hero */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.68, ease: EDITORIAL_EASE }}
        className="relative z-10 mx-auto flex w-full max-w-[1280px] justify-start px-6 pb-4 lg:justify-end lg:px-10"
      >
        <p className="inline-flex items-baseline gap-2">
          <span className="font-sans text-[10px] font-normal tracking-[0.18em] uppercase text-[#EDE3D3]/55">
            A demo by
          </span>
          <span className="font-serif text-[15px] font-medium tracking-[0.08em] text-[#C2A46D]">
            ClientXMate
          </span>
        </p>
      </motion.div>

      {/* Full-Width Staggered Provenance Strip anchored below Hero Fold */}
      <div className="relative z-10 border-t border-[#EDE3D3]/15 bg-[#171411]/92 backdrop-blur-md">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 divide-y divide-[#EDE3D3]/12 px-6 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4 lg:px-10">
          {HERO_PROVENANCE.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 + idx * 0.08, ease: EDITORIAL_EASE }}
              className="py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0"
            >
              <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#D6B287]">
                {item.label}
              </p>
              <p className="mt-1.5 text-sm text-[#EDE3D3]/90 tabular-nums">{item.value}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
