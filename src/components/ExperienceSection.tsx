import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  ARCHITECTURAL_MATERIALS,
  CAFE_IMAGES,
  EXPERIENCE_PILLARS,
} from '../data/cafeData';
import { useIsDesktop } from '../hooks/useIsDesktop';
import { EditorialImage } from './EditorialImage';
import { EDITORIAL_EASE, MaskedLine, Reveal, StaggerItem, StaggerList } from './Reveal';

export function ExperienceSection() {
  const showcaseRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useIsDesktop(1024);

  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ['start end', 'end start'],
  });

  const leftCardY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const rightCardY = useTransform(scrollYProgress, [0, 1], [-14, 22]);
  const enableParallax = isDesktop && !prefersReducedMotion;

  return (
    <section
      id="experience"
      className="border-t border-[#171411]/10 bg-[#EDE3D3] py-24 text-[#171411] lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Top Asymmetrical Editorial Tier: Header Left + Numbered Pillars Right */}
        <div className="grid grid-cols-1 gap-12 border-b border-[#171411]/15 pb-16 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal className="flex items-center gap-4">
              <span className="font-serif text-xl italic text-[#785430] tabular-nums">03</span>
              <span aria-hidden="true" className="h-px w-8 bg-[#A47B50]" />
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#785430]">
                The Experience
              </p>
            </Reveal>
            <h2 className="mt-4 font-display text-balance text-4xl font-normal leading-[1.08] text-[#171411] sm:text-5xl">
              <MaskedLine>Craftsmanship Measured in</MaskedLine>
              <MaskedLine delay={0.1}>
                <em className="font-normal italic text-[#785430]">Patience</em>, Texture &amp;
                Warmth
              </MaskedLine>
            </h2>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-md text-base leading-[1.78] text-[#211C18]/80">
                Every detail inside NOIR &amp; BEAN is calibrated to invite presence—from the first
                crackle of cooling single-origin beans to the hush of linen-draped morning light.
              </p>
            </Reveal>
          </div>

          {/* Editorial Numbered Sequence with staggered motion */}
          <StaggerList
            staggerDelay={0.1}
            className="divide-y divide-[#171411]/14 border-t border-[#171411]/14 lg:col-span-7 lg:border-t-0"
          >
            {EXPERIENCE_PILLARS.map((pillar) => (
              <StaggerItem
                key={pillar.number}
                className="group grid grid-cols-1 gap-4 py-7 first:lg:pt-0 sm:grid-cols-12 sm:gap-6"
              >
                <div className="sm:col-span-2">
                  <span className="inline-block font-serif text-3xl text-[#785430] tabular-nums transition-transform duration-300 group-hover:translate-x-1">
                    {pillar.number}.
                  </span>
                </div>
                <div className="sm:col-span-10">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-2xl font-normal text-[#171411] transition-colors duration-200 group-hover:text-[#785430] sm:text-[1.75rem]">
                      {pillar.title}
                    </h3>
                    <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#785430]">
                      {pillar.subtitle}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-[1.75] text-[#211C18]/82">
                    {pillar.description}
                  </p>
                  <p className="mt-3 text-xs font-medium text-[#211C18]/65">{pillar.detail}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerList>
        </div>

        {/* Staggered Dual Photographic Atelier Showcase with opposing desktop scroll parallax */}
        <div
          ref={showcaseRef}
          className="mt-16 grid grid-cols-1 items-start gap-8 lg:grid-cols-12"
        >
          <motion.div
            style={enableParallax ? { y: leftCardY } : undefined}
            className="group will-change-transform lg:col-span-7"
          >
            <Reveal>
              <div className="overflow-hidden border border-[#171411]/12 bg-[#F8F5EF] transition-colors duration-300 group-hover:border-[#A47B50]/60">
                <div className="aspect-[16/10] overflow-hidden bg-[#211C18]">
                  <EditorialImage
                    src={CAFE_IMAGES.galleryBeans}
                    alt="Freshly roasted single-origin Arabica coffee beans resting in a hammered copper cooling tray"
                    title="Cast-Iron Drum Roasting"
                    curtainReveal
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                  />
                </div>
                <div className="flex flex-col justify-between gap-2 p-6 sm:flex-row sm:items-center sm:px-8">
                  <div>
                    <h3 className="font-serif text-2xl text-[#171411]">
                      Copper Cooling &amp; Daily Cupping
                    </h3>
                    <p className="mt-1 text-xs text-[#211C18]/75">
                      Small-batch roasting profiles verified each dawn before the doors open.
                    </p>
                  </div>
                  <span className="text-xs font-medium tracking-[0.14em] uppercase text-[#785430] whitespace-nowrap">
                    12 kg Drum Batches
                  </span>
                </div>
              </div>
            </Reveal>
          </motion.div>

          <motion.div
            style={enableParallax ? { y: rightCardY } : undefined}
            className="group will-change-transform lg:col-span-5 lg:mt-12"
          >
            <Reveal delay={0.12}>
              <div className="overflow-hidden border border-[#171411]/12 bg-[#F8F5EF] transition-colors duration-300 group-hover:border-[#A47B50]/60">
                <div className="aspect-[4/3] overflow-hidden bg-[#211C18]">
                  <EditorialImage
                    src={CAFE_IMAGES.experiencePastry}
                    alt="Freshly baked butter croissants and pain au chocolat on a brushed brass rack"
                    title="Laminated Viennoiserie Atelier"
                    curtainReveal
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                  />
                </div>
                <div className="p-6 sm:px-8">
                  <h3 className="font-serif text-2xl text-[#171411]">The Boulangerie Table</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#211C18]/75">
                    Hand-laminated croissants, pain au chocolat, and kouign-amann baked in small trays
                    throughout the morning.
                  </p>
                </div>
              </div>
            </Reveal>
          </motion.div>
        </div>

        {/* Architectural Materiality Strip */}
        <Reveal variant="scale-in" className="mt-14 border border-[#A47B50]/35 bg-[#F8F5EF] p-7 sm:p-9">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-sm">
              <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#785430]">
                Material Palette
              </p>
              <p className="mt-2 font-serif text-2xl text-[#171411]">
                Tactile Surfaces Built to Age with Grace
              </p>
            </div>
            <StaggerList staggerDelay={0.07} className="grid flex-1 grid-cols-2 gap-6 sm:grid-cols-4">
              {ARCHITECTURAL_MATERIALS.map((mat) => (
                <StaggerItem key={mat.name} className="group flex items-start gap-3">
                  <motion.span
                    aria-hidden="true"
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.12, rotate: 4 }}
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                    className="mt-0.5 h-7 w-7 shrink-0 border border-[#171411]/25 ring-1 ring-[#A47B50]/25 ring-offset-2 ring-offset-[#F8F5EF]"
                    style={{ backgroundColor: mat.swatch }}
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#171411]">{mat.name}</p>
                    <p className="mt-0.5 text-[11px] text-[#211C18]/70">{mat.origin}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerList>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
