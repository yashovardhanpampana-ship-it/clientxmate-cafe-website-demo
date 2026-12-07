import { useEffect, useRef, useState } from 'react';
import { Coffee } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

interface EditorialImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  revealOnScroll?: boolean;
  curtainReveal?: boolean;
}

export function EditorialImage({
  src,
  alt,
  title,
  className = '',
  imgClassName = '',
  priority = false,
  revealOnScroll = false,
  curtainReveal = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(priority);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setHasError(false);
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
    } else if (!priority) {
      setIsLoaded(false);
    }
  }, [src, priority]);

  const shouldAnimateReveal = (revealOnScroll || curtainReveal) && !prefersReducedMotion;
  const loadedOpacityClass =
    prefersReducedMotion || isLoaded ? 'opacity-100' : 'opacity-0';

  return (
    <div className={`relative overflow-hidden bg-[#211C18] ${className}`}>
      {hasError ? (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#211C18] via-[#171411] to-[#2A221C] p-6 text-center"
          role="img"
          aria-label={alt}
        >
          <Coffee className="h-6 w-6 text-[#A47B50]" aria-hidden="true" />
          <p className="font-serif text-lg text-[#EDE3D3]">{title || alt}</p>
        </div>
      ) : shouldAnimateReveal ? (
        <motion.div
          initial={
            curtainReveal
              ? { clipPath: 'inset(12% 0% 12% 0%)', opacity: 0.7 }
              : { opacity: 0.85 }
          }
          whileInView={
            curtainReveal
              ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
              : { opacity: 1 }
          }
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full"
        >
          <motion.img
            ref={imgRef}
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            referrerPolicy="no-referrer"
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            initial={{ scale: 1.07 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            className={`h-full w-full object-cover ${imgClassName}`}
          />
        </motion.div>
      ) : (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-opacity duration-500 ${loadedOpacityClass} ${imgClassName}`}
        />
      )}
    </div>
  );
}
