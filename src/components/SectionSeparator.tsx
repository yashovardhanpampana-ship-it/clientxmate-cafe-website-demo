import { motion, useReducedMotion } from 'motion/react';

interface SectionSeparatorProps {
  tone?: 'dark' | 'light';
}

export function SectionSeparator({ tone = 'dark' }: SectionSeparatorProps) {
  const prefersReducedMotion = useReducedMotion();

  const bgClass = tone === 'dark' ? 'bg-[#171411]' : 'bg-[#F8F5EF]';
  const diamondClass =
    tone === 'dark' ? 'border-[#C2A46D]/75 bg-[#171411]' : 'border-[#A47B50]/85 bg-[#F8F5EF]';

  return (
    <div aria-hidden="true" className={`relative py-2 ${bgClass}`}>
      <div className="mx-auto flex max-w-[1280px] items-center justify-center px-6 lg:px-10">
        <motion.div
          initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0.25 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="hairline-gold w-full origin-center"
        />
        <motion.span
          initial={prefersReducedMotion ? false : { scale: 0.2, rotate: -90, opacity: 0 }}
          whileInView={{ scale: 1, rotate: 45, opacity: 1 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className={`absolute h-2.5 w-2.5 border ${diamondClass}`}
        />
      </div>
    </div>
  );
}
