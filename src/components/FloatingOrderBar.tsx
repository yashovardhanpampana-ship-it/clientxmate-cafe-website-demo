import { ShoppingBag } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useDemoOrder } from '../context/DemoOrderContext';
import { formatInr } from '../data/cafeData';
import { EDITORIAL_EASE } from './Reveal';

export function FloatingOrderBar() {
  const { totalItems, totalInr, openDrawer, isDrawerOpen } = useDemoOrder();
  const prefersReducedMotion = useReducedMotion();

  const visible = totalItems > 0 && !isDrawerOpen;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
          className="fixed bottom-4 right-4 z-30 sm:bottom-6 sm:right-6"
        >
          <motion.button
            key={totalItems}
            initial={prefersReducedMotion ? false : { scale: 1.06 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 460, damping: 24 }}
            type="button"
            onClick={openDrawer}
            aria-label={`Open Demo Order Tray with ${totalItems} items totaling ${formatInr(totalInr)}`}
            className="btn-tactile inline-flex h-12 items-center gap-3 border border-[#C2A46D] bg-[#171411]/95 px-5 text-xs font-medium tracking-[0.12em] uppercase text-[#F8F5EF] shadow-xl backdrop-blur-md hover:bg-[#A47B50] hover:text-[#171411]"
          >
            <ShoppingBag className="h-4 w-4 shrink-0 text-[#C2A46D]" aria-hidden="true" />
            <span className="whitespace-nowrap tabular-nums">
              Demo Order · {totalItems} {totalItems === 1 ? 'Item' : 'Items'} ·{' '}
              {formatInr(totalInr)}
            </span>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
