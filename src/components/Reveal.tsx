import { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  variant?: 'rise' | 'clip-up' | 'fade' | 'scale-in';
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  yOffset = 24,
  variant = 'rise',
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initial =
    variant === 'clip-up'
      ? { opacity: 0, y: yOffset, clipPath: 'inset(0% 0% 100% 0%)' }
      : variant === 'fade'
      ? { opacity: 0 }
      : variant === 'scale-in'
      ? { opacity: 0, scale: 0.96, y: 12 }
      : { opacity: 0, y: yOffset };

  const animate =
    variant === 'clip-up'
      ? { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }
      : variant === 'fade'
      ? { opacity: 1 }
      : variant === 'scale-in'
      ? { opacity: 1, scale: 1, y: 0 }
      : { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, margin: '-48px' }}
      transition={{
        duration: 0.78,
        delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MaskedLineProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function MaskedLine({
  children,
  className = '',
  delay = 0,
  immediate = false,
}: MaskedLineProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '108%', opacity: 0.35 }}
        {...(immediate
          ? { animate: { y: '0%', opacity: 1 } }
          : {
              whileInView: { y: '0%', opacity: 1 },
              viewport: { once: true, margin: '-40px' },
            })}
        transition={{
          duration: 0.85,
          delay,
          ease: EDITORIAL_EASE,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface StaggerListProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function StaggerList({
  children,
  className = '',
  staggerDelay = 0.06,
}: StaggerListProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.68, ease: EDITORIAL_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
