import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EDITORIAL_EASE } from './Reveal';

const BRAND_LETTERS = ['N', 'O', 'I', 'R', ' ', '&', ' ', 'B', 'E', 'A', 'N'];

export function BrandIntro() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1250);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setVisible(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading NOIR & BEAN"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.96 }}
          transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center bg-[#171411] px-6 text-center"
        >
          {/* Ambient warm glow */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1.05 }}
            transition={{ duration: 1.1, ease: EDITORIAL_EASE }}
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(194,164,109,0.16)_0%,rgba(23,20,17,0)_60%)]"
          />

          <div className="relative flex flex-col items-center">
            {/* Animated geometric diamond emblem */}
            <svg
              aria-hidden="true"
              viewBox="0 0 40 40"
              className="mb-5 h-9 w-9 text-[#C2A46D]"
              fill="none"
            >
              <motion.path
                d="M20 3 L37 20 L20 37 L3 20 Z"
                stroke="currentColor"
                strokeWidth="1.2"
                initial={{ pathLength: 0, opacity: 0.3 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
              />
              <motion.circle
                cx="20"
                cy="20"
                r="4.5"
                stroke="currentColor"
                strokeWidth="1.2"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.25, ease: EDITORIAL_EASE }}
              />
            </svg>

            {/* Staggered letterform reveal */}
            <p className="flex items-center justify-center overflow-hidden font-serif text-3xl font-medium tracking-[0.22em] text-[#F8F5EF] sm:text-5xl">
              {BRAND_LETTERS.map((char, index) => (
                <motion.span
                  key={`${char}-${index}`}
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.08 + index * 0.032,
                    ease: EDITORIAL_EASE,
                  }}
                  className={char === ' ' ? 'inline-block w-3 sm:w-4' : 'inline-block'}
                >
                  {char}
                </motion.span>
              ))}
            </p>

            {/* Expanding champagne-gold rule */}
            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.28, ease: EDITORIAL_EASE }}
              className="mt-5 h-px w-36 origin-center bg-gradient-to-r from-transparent via-[#C2A46D] to-transparent"
            />

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42, ease: EDITORIAL_EASE }}
              className="mt-4 font-serif text-base italic tracking-[0.08em] text-[#C2A46D] sm:text-lg"
            >
              The Art of Slowing Down
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
