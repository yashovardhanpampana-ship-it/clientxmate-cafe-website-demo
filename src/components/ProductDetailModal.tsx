import { useEffect, useState } from 'react';
import { Check, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { formatInr, MenuItem } from '../data/cafeData';
import { useDemoOrder } from '../context/DemoOrderContext';
import { EditorialImage } from './EditorialImage';
import { EDITORIAL_EASE } from './Reveal';

interface ProductDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export function ProductDetailModal({ item, onClose }: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const { addItem, openDrawer } = useDemoOrder();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setQuantity(1);
    setJustAdded(false);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  const handleAddToDemoOrder = () => {
    if (!item) return;
    addItem(item, quantity);
    setJustAdded(true);
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171411]/90 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.975 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-y-auto border border-[#C2A46D]/45 bg-[#211C18] text-[#F8F5EF] md:grid-cols-12"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="btn-tactile absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center border border-[#EDE3D3]/25 bg-[#171411]/85 text-[#F8F5EF] hover:border-[#C2A46D] hover:text-[#C2A46D]"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Left Visual Presentation */}
            <div className="relative aspect-[4/3] bg-[#171411] md:col-span-5 md:aspect-auto md:min-h-[460px]">
              <EditorialImage
                src={item.image}
                alt={item.imageAlt}
                title={item.name}
                curtainReveal
                className="h-full w-full"
                imgClassName="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171411]/78 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#C2A46D]">
                  Preparation
                </p>
                <p className="mt-1 text-xs text-[#EDE3D3]/90">{item.originOrPrep}</p>
              </div>
            </div>

            {/* Right Editorial Breakdown & Demo Ordering */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.08, ease: EDITORIAL_EASE }}
              className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7"
            >
              <div>
                <p className="pr-12 text-xs font-medium tracking-[0.16em] uppercase text-[#D6B287]">
                  {item.category}
                  {item.featured ? ' · Chef & Barista Recommendation' : ''}
                </p>

                <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#EDE3D3]/14 pb-4">
                  <h2
                    id="product-modal-title"
                    className="font-serif text-3xl font-normal text-[#F8F5EF] sm:text-4xl"
                  >
                    {item.name}
                  </h2>
                  <span className="font-serif text-2xl font-medium text-[#C2A46D] tabular-nums">
                    {formatInr(item.priceInr)}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-[1.75] text-[#EDE3D3]/85">
                  {item.description}
                </p>

                {/* Tasting Notes & Dietary Metadata */}
                <div className="mt-5 border-t border-[#EDE3D3]/10 pt-4">
                  <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#D6B287]">
                    Tasting Notes
                  </p>
                  <p className="mt-1 text-sm text-[#F8F5EF]">
                    {item.tastingNotes.join(' · ')}
                  </p>
                  <p className="mt-1.5 text-xs text-[#EDE3D3]/68">{item.dietary}</p>
                </div>

                {/* Ingredients Breakdown */}
                <div className="mt-5 border-t border-[#EDE3D3]/10 pt-4">
                  <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#D6B287]">
                    Key Ingredients
                  </p>
                  <ul className="mt-2 grid grid-cols-1 gap-1.5 text-xs text-[#EDE3D3]/85 sm:grid-cols-2">
                    {item.ingredients.map((ingredient) => (
                      <li key={ingredient} className="flex items-start gap-2">
                        <span aria-hidden="true" className="text-[#A47B50]">
                          —
                        </span>
                        <span>{ingredient}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Barista / Sommelier Pairing */}
                <div className="mt-5 border-t border-[#EDE3D3]/10 pt-4 text-xs leading-relaxed text-[#EDE3D3]/85">
                  <span className="font-medium text-[#D6B287]">Pairing Recommendation: </span>
                  {item.pairing}
                </div>
              </div>

              {/* Quantity Selector & Demo Order CTA */}
              <div className="mt-8 border-t border-[#EDE3D3]/14 pt-6">
                <div className="flex flex-wrap items-center gap-4">
                  <div
                    aria-label="Select quantity"
                    className="inline-flex h-12 items-center border border-[#EDE3D3]/22 bg-[#171411]"
                  >
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="inline-flex h-full w-11 items-center justify-center text-[#EDE3D3] transition-colors hover:text-[#C2A46D]"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <motion.span
                      key={quantity}
                      initial={prefersReducedMotion ? false : { scale: 1.2 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 480, damping: 24 }}
                      className="w-10 text-center text-sm font-medium text-[#F8F5EF] tabular-nums"
                    >
                      {quantity}
                    </motion.span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(12, q + 1))}
                      aria-label="Increase quantity"
                      className="inline-flex h-full w-11 items-center justify-center text-[#EDE3D3] transition-colors hover:text-[#C2A46D]"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddToDemoOrder}
                    className="btn-tactile inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#A47B50] px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#171411] whitespace-nowrap hover:bg-[#EDE3D3]"
                  >
                    {justAdded ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Added to Demo Order</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                        <span>
                          Add to Demo Order · {formatInr(item.priceInr * quantity)}
                        </span>
                      </>
                    )}
                  </button>
                </div>

                {justAdded && (
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                    className="mt-3 flex items-center justify-between text-xs text-[#C2A46D]"
                  >
                    <span>Item added to your illustrative café order tray.</span>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        openDrawer();
                      }}
                      className="font-medium underline underline-offset-4 hover:text-[#F8F5EF]"
                    >
                      Open Demo Order Tray
                    </button>
                  </motion.div>
                )}

                <p className="mt-3 text-[11px] text-[#EDE3D3]/55">
                  Demo menu preview · No real payment or order dispatch occurs
                </p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
