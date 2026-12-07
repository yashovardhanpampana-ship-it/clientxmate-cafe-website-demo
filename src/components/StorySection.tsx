import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { CAFE_IMAGES, STORY_MILESTONES } from '../data/cafeData';
import { useIsDesktop } from '../hooks/useIsDesktop';
import { EditorialImage } from './EditorialImage';
import { EDITORIAL_EASE, MaskedLine, Reveal, StaggerItem, StaggerList } from './Reveal';

export function StorySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useIsDesktop(1024);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const portraitDriftY = useTransform(scrollYProgress, [0, 1], [-20, 20]);
  const enableParallax = isDesktop && !prefersReducedMotion;

  return (
    <section
      ref={sectionRef}
      id="story"
      className="bg-[#F8F5EF] py-24 text-[#171411] lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Editorial Chapter Header */}
        <Reveal className="mb-14 flex flex-col justify-between gap-4 border-b border-[#171411]/12 pb-6 sm:flex-row sm:items-end">
          <div className="flex items-center gap-4">
            <span className="font-serif text-xl italic text-[#785430] tabular-nums">01</span>
            <motion.span
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
              className="h-px w-8 origin-left bg-[#A47B50]"
            />
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#785430]">
              Our Story
            </p>
          </div>
          <p className="text-xs tracking-[0.12em] uppercase text-[#211C18]/60">
            Roastery &amp; Boulangerie Heritage
          </p>
        </Reveal>

        <div className="grid grid-cols-1 items-stretch gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <h2 className="font-display text-balance text-4xl font-normal leading-[1.08] tracking-[-0.01em] text-[#171411] sm:text-5xl lg:text-[3.35rem]">
                <MaskedLine>Born from a Quiet Rebellion</MaskedLine>
                <MaskedLine delay={0.1}>
                  Against <em className="font-normal italic text-[#785430]">Rushed Coffee</em>
                </MaskedLine>
              </h2>

              <Reveal delay={0.14} className="mt-9 max-w-[62ch] space-y-6 text-base leading-[1.82] text-[#211C18]/85">
                <p>
                  NOIR &amp; BEAN began in 2019 as a small roasting studio where producers, pastry
                  makers, and architects gathered around a single travertine table. We set out to
                  restore coffee service to the cadence of a fine dining room—where water chemistry,
                  fermentation patience, and room acoustics matter as much as the bean itself.
                </p>
                <p>
                  Every morning at five, our bakers turn seventy-two-hour laminated pastry dough while
                  our head roaster calibrates espresso extractions to the ambient humidity. Nothing is
                  pre-pulled, rushed, or masked by syrup.
                </p>
              </Reveal>

              {/* Editorial pull-quote with animated gold hairlines */}
              <Reveal delay={0.2} className="mt-12">
                <blockquote className="relative py-8">
                  <motion.div
                    aria-hidden="true"
                    initial={prefersReducedMotion ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
                    className="absolute inset-x-0 top-0 h-px origin-left bg-[#A47B50]/45"
                  />
                  <span
                    aria-hidden="true"
                    className="block font-serif text-4xl leading-none text-[#A47B50]"
                  >
                    &ldquo;
                  </span>
                  <p className="mt-1 font-serif text-2xl italic leading-[1.35] text-[#171411] sm:text-[1.75rem]">
                    Luxury is not excess; it is the rare permission to take twenty uninterrupted
                    minutes with a warm cup and a quiet room.
                  </p>
                  <footer className="mt-4 flex items-center gap-3 text-xs font-medium tracking-[0.16em] uppercase text-[#785430]">
                    <span aria-hidden="true" className="h-px w-6 bg-[#A47B50]" />
                    <span>Henri Moreau &amp; Clara Vance — Co-Founders</span>
                  </footer>
                  <motion.div
                    aria-hidden="true"
                    initial={prefersReducedMotion ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.85, delay: 0.15, ease: EDITORIAL_EASE }}
                    className="absolute inset-x-0 bottom-0 h-px origin-right bg-[#A47B50]/45"
                  />
                </blockquote>
              </Reveal>
            </div>

            {/* Staggered Milestones Row */}
            <StaggerList className="mt-12 grid grid-cols-1 gap-8 pt-2 sm:grid-cols-3" staggerDelay={0.09}>
              {STORY_MILESTONES.map((milestone) => (
                <StaggerItem key={milestone.year} className="border-t border-[#A47B50]/50 pt-5">
                  <p className="font-serif text-3xl font-normal text-[#785430] tabular-nums">
                    {milestone.year}
                  </p>
                  <h3 className="mt-1.5 font-sans text-sm font-semibold tracking-[0.02em] text-[#171411]">
                    {milestone.title}
                  </h3>
                  <p className="mt-2 text-xs leading-[1.7] text-[#211C18]/75">
                    {milestone.detail}
                  </p>
                </StaggerItem>
              ))}
            </StaggerList>
          </div>

          {/* Right Documentary Portrait Column with curtain reveal & desktop scroll drift */}
          <Reveal delay={0.12} className="lg:col-span-5 lg:pt-6">
            <motion.figure
              style={enableParallax ? { y: portraitDriftY } : undefined}
              className="flex h-full flex-col will-change-transform"
            >
              <div className="relative flex-1 border border-[#A47B50]/30 bg-[#EDE3D3]/45 p-2 transition-colors duration-300 hover:border-[#A47B50]/65">
                <div className="relative h-full overflow-hidden bg-[#211C18]">
                  <EditorialImage
                    src={CAFE_IMAGES.storyPour}
                    alt="Artisan barista pouring precision hot water into a ceramic pour-over dripper in natural window light"
                    title="Hand-Poured Single-Origin Extraction"
                    curtainReveal
                    className="h-full min-h-[430px] w-full lg:min-h-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04]"
                  />
                </div>
              </div>
              <figcaption className="mt-4 flex items-center justify-between border-b border-[#171411]/12 pb-3 text-xs text-[#211C18]/70">
                <span>Filter Bar · Precision V60 Service</span>
                <span className="font-medium text-[#785430] tabular-nums">93°C · 1:16 Ratio</span>
              </figcaption>
            </motion.figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
