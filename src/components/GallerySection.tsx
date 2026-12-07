import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { GALLERY_PLATES, GalleryPlate } from '../data/cafeData';
import { EditorialImage } from './EditorialImage';
import { EDITORIAL_EASE, MaskedLine, Reveal } from './Reveal';

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 48 : -48,
    opacity: 0,
    scale: 0.985,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -48 : 48,
    opacity: 0,
    scale: 0.985,
  }),
};

export function GallerySection() {
  const [selectedPlateIndex, setSelectedPlateIndex] = useState<number | null>(null);
  const [slideDirection, setSlideDirection] = useState<number>(1);
  const prefersReducedMotion = useReducedMotion();

  const selectedPlate: GalleryPlate | null =
    selectedPlateIndex !== null ? GALLERY_PLATES[selectedPlateIndex] : null;

  useEffect(() => {
    if (selectedPlateIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedPlateIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSlideDirection(1);
        setSelectedPlateIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PLATES.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSlideDirection(-1);
        setSelectedPlateIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PLATES.length) % GALLERY_PLATES.length
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedPlateIndex]);

  const showPrevious = () => {
    setSlideDirection(-1);
    setSelectedPlateIndex((prev) =>
      prev === null ? 0 : (prev - 1 + GALLERY_PLATES.length) % GALLERY_PLATES.length
    );
  };

  const showNext = () => {
    setSlideDirection(1);
    setSelectedPlateIndex((prev) =>
      prev === null ? 0 : (prev + 1) % GALLERY_PLATES.length
    );
  };

  const jumpToPlate = (idx: number) => {
    if (selectedPlateIndex !== null) {
      setSlideDirection(idx >= selectedPlateIndex ? 1 : -1);
    }
    setSelectedPlateIndex(idx);
  };

  return (
    <section
      id="gallery"
      className="relative bg-[#171411] py-24 text-[#F8F5EF] lg:py-32"
    >
      {/* Subtle atmospheric radial warmth */}
      <div
        aria-hidden="true"
        className="ambient-espresso-glow pointer-events-none absolute inset-x-0 top-0 h-80"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[#EDE3D3]/14 pb-10 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <Reveal className="flex items-center gap-4">
              <span className="font-serif text-xl italic text-[#D6B287] tabular-nums">04</span>
              <span aria-hidden="true" className="h-px w-8 bg-[#A47B50]" />
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#D6B287]">
                Visual Monograph
              </p>
            </Reveal>
            <h2 className="mt-4 font-display text-balance text-4xl font-normal leading-[1.08] text-[#F8F5EF] sm:text-5xl">
              <MaskedLine>Atmosphere in</MaskedLine>
              <MaskedLine delay={0.1}>
                <em className="font-normal italic text-[#EDE3D3]">Six Plates</em>
              </MaskedLine>
            </h2>
          </div>
          <Reveal delay={0.14}>
            <p className="max-w-sm text-sm leading-relaxed text-[#EDE3D3]/75">
              Select any frame to inspect the morning light, patina, and quiet daily rituals inside
              our salon.
            </p>
          </Reveal>
        </div>

        {/* Asymmetric Bento Gallery Grid with Curtain Reveals & Corner Framing */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:auto-rows-[280px]">
          {GALLERY_PLATES.map((plate, index) => (
            <Reveal key={plate.id} delay={index * 0.06} className={plate.spanClass}>
              <button
                type="button"
                onClick={() => {
                  setSlideDirection(1);
                  setSelectedPlateIndex(index);
                }}
                aria-label={`View ${plate.plate}: ${plate.title}`}
                className={`group relative block w-full overflow-hidden border border-[#EDE3D3]/14 bg-[#211C18] text-left transition-colors duration-300 hover:border-[#C2A46D]/80 ${plate.aspectClass}`}
              >
                <EditorialImage
                  src={plate.src}
                  alt={plate.alt}
                  title={plate.title}
                  curtainReveal
                  className="h-full w-full"
                  imgClassName={`h-full w-full object-cover ${
                    prefersReducedMotion
                      ? ''
                      : 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]'
                  }`}
                />

                {/* Contrast Scrim & Editorial Caption */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#171411]/92 via-[#171411]/28 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Animated subtle inner gold frame lines on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 border border-[#C2A46D]/0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:inset-4 group-hover:border-[#C2A46D]/40"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 sm:p-7">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#D6B287]">
                      {plate.plate} · {plate.moment}
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl font-normal text-[#F8F5EF] sm:text-2xl">
                      {plate.title}
                    </h3>
                  </div>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#EDE3D3]/25 bg-[#171411]/65 text-[#F8F5EF] transition-all duration-300 group-hover:scale-105 group-hover:border-[#C2A46D] group-hover:bg-[#C2A46D] group-hover:text-[#171411]">
                    <Maximize2 className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" aria-hidden="true" />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Animated Interactive Lightbox Modal with Directional Slide */}
      <AnimatePresence>
        {selectedPlate && selectedPlateIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedPlate.plate}: ${selectedPlate.title}`}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={() => setSelectedPlateIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#171411]/95 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-full w-full max-w-5xl flex-col border border-[#C2A46D]/40 bg-[#211C18]"
            >
              {/* Top Bar inside Lightbox */}
              <div className="flex items-center justify-between border-b border-[#EDE3D3]/12 px-5 py-4 sm:px-6">
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C2A46D] tabular-nums">
                  {selectedPlate.plate} of {GALLERY_PLATES.length} · {selectedPlate.moment}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedPlateIndex(null)}
                  aria-label="Close lightbox"
                  className="btn-tactile inline-flex h-10 w-10 items-center justify-center border border-[#EDE3D3]/20 text-[#F8F5EF] hover:border-[#C2A46D] hover:text-[#C2A46D]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Directional Sliding Image Frame */}
              <div className="relative flex h-[54vh] min-h-[280px] max-h-[66vh] items-center justify-center overflow-hidden bg-[#171411] sm:h-[62vh]">
                <AnimatePresence mode="wait" custom={slideDirection}>
                  <motion.img
                    key={selectedPlate.id}
                    custom={slideDirection}
                    variants={prefersReducedMotion ? undefined : slideVariants}
                    initial={prefersReducedMotion ? false : 'enter'}
                    animate="center"
                    exit={prefersReducedMotion ? { opacity: 0 } : 'exit'}
                    transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                    src={selectedPlate.src}
                    alt={selectedPlate.alt}
                    referrerPolicy="no-referrer"
                    className="max-h-full w-auto max-w-full object-contain"
                  />
                </AnimatePresence>
              </div>

              {/* Caption, Direct Plate Switcher & Arrow Controls */}
              <div className="flex flex-col justify-between gap-4 border-t border-[#EDE3D3]/12 p-5 sm:flex-row sm:items-center sm:px-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedPlate.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                  >
                    <h3 className="font-serif text-2xl text-[#F8F5EF]">{selectedPlate.title}</h3>
                    <p className="mt-1 text-sm text-[#EDE3D3]/78">{selectedPlate.caption}</p>
                  </motion.div>
                </AnimatePresence>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <div className="flex items-center gap-1" role="group" aria-label="Jump to plate">
                    {GALLERY_PLATES.map((plate, idx) => {
                      const active = idx === selectedPlateIndex;
                      return (
                        <button
                          key={plate.id}
                          type="button"
                          onClick={() => jumpToPlate(idx)}
                          aria-label={`Jump to ${plate.plate}`}
                          aria-pressed={active}
                          className={`relative h-9 w-9 border text-[11px] font-medium tabular-nums transition-colors duration-150 ${
                            active
                              ? 'border-[#C2A46D] text-[#171411]'
                              : 'border-[#EDE3D3]/18 text-[#EDE3D3]/75 hover:border-[#C2A46D] hover:text-[#F8F5EF]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="lightbox-plate-pill"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              aria-hidden="true"
                              className="absolute inset-0 bg-[#C2A46D]"
                            />
                          )}
                          <span className="relative z-10">{idx + 1}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={showPrevious}
                      aria-label="Previous photograph"
                      className="btn-tactile inline-flex h-11 w-11 items-center justify-center border border-[#EDE3D3]/20 text-[#F8F5EF] hover:border-[#C2A46D] hover:text-[#C2A46D]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next photograph"
                      className="btn-tactile inline-flex h-11 w-11 items-center justify-center border border-[#EDE3D3]/20 text-[#F8F5EF] hover:border-[#C2A46D] hover:text-[#C2A46D]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
