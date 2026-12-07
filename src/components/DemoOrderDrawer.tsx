import { useEffect } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { formatInr } from '../data/cafeData';
import { useDemoOrder } from '../context/DemoOrderContext';
import { EditorialImage } from './EditorialImage';
import { EDITORIAL_EASE } from './Reveal';

export function DemoOrderDrawer() {
  const {
    entries,
    isDrawerOpen,
    closeDrawer,
    incrementItem,
    decrementItem,
    removeItem,
    clearOrder,
    totalItems,
    subtotalInr,
    taxEstimateInr,
    totalInr,
  } = useDemoOrder();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isDrawerOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeDrawer();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDrawerOpen, closeDrawer]);

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-order-title"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={closeDrawer}
          className="fixed inset-0 z-50 flex justify-end bg-[#171411]/85 backdrop-blur-sm"
        >
          <motion.aside
            initial={prefersReducedMotion ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col border-l border-[#C2A46D]/40 bg-[#171411] text-[#F8F5EF]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#EDE3D3]/14 px-6 py-5">
              <div>
                <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#C2A46D]">
                  Illustrative Simulation · No Payment
                </p>
                <h2 id="demo-order-title" className="mt-1 font-serif text-3xl text-[#F8F5EF]">
                  Demo Order Tray
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close demo order tray"
                className="btn-tactile inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#EDE3D3]/20 text-[#F8F5EF] hover:border-[#C2A46D] hover:text-[#C2A46D]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body with animated item layout */}
            <div className="flex-1 overflow-y-auto px-6 py-6" aria-live="polite">
              {entries.length === 0 ? (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  className="flex h-full flex-col items-center justify-center py-12 text-center"
                >
                  <ShoppingBag className="h-8 w-8 text-[#C2A46D]/80" aria-hidden="true" />
                  <p className="mt-4 font-serif text-2xl text-[#F8F5EF]">
                    Your Demo Tray Is Empty
                  </p>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#EDE3D3]/70">
                    Select any specialty coffee, laminated pastry, or seasonal tartine from the
                    menu to preview an itemized order estimate.
                  </p>
                  <a
                    href="#menu"
                    onClick={closeDrawer}
                    className="btn-tactile mt-6 inline-flex min-h-[44px] items-center justify-center border border-[#C2A46D] px-6 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#F8F5EF] hover:bg-[#A47B50] hover:text-[#171411]"
                  >
                    Browse the Menu
                  </a>
                </motion.div>
              ) : (
                <div className="divide-y divide-[#EDE3D3]/12">
                  <AnimatePresence initial={false}>
                    {entries.map(({ item, quantity }) => (
                      <motion.div
                        key={item.id}
                        layout={!prefersReducedMotion}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 24 }}
                        transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                        className="flex gap-4 py-5 first:pt-0"
                      >
                        <EditorialImage
                          src={item.image}
                          alt={item.imageAlt}
                          title={item.name}
                          className="h-20 w-20 shrink-0 border border-[#EDE3D3]/12"
                          imgClassName="h-full w-full object-cover"
                        />

                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="font-serif text-xl text-[#F8F5EF]">{item.name}</h3>
                              <p className="text-[11px] text-[#D6B287]">
                                {item.category} · {formatInr(item.priceInr)} each
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              aria-label={`Remove ${item.name} from demo order`}
                              className="inline-flex h-9 w-9 shrink-0 items-center justify-center text-[#EDE3D3]/55 transition-colors hover:text-[#F2B8B5]"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between gap-4">
                            <div className="inline-flex h-10 items-center border border-[#EDE3D3]/20 bg-[#211C18]">
                              <button
                                type="button"
                                onClick={() => decrementItem(item.id)}
                                aria-label={`Decrease quantity of ${item.name}`}
                                className="inline-flex h-full w-10 items-center justify-center text-[#EDE3D3] transition-colors hover:text-[#C2A46D]"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-8 text-center text-xs font-medium text-[#F8F5EF] tabular-nums">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => incrementItem(item.id)}
                                aria-label={`Increase quantity of ${item.name}`}
                                className="inline-flex h-full w-10 items-center justify-center text-[#EDE3D3] transition-colors hover:text-[#C2A46D]"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <span className="font-serif text-lg font-medium text-[#F8F5EF] tabular-nums">
                              {formatInr(item.priceInr * quantity)}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer Totals & Demo Controls */}
            {entries.length > 0 && (
              <div className="border-t border-[#EDE3D3]/14 bg-[#211C18] px-6 py-6">
                <dl className="space-y-2.5 text-sm">
                  <div className="flex items-center justify-between text-[#EDE3D3]/80">
                    <dt>
                      Subtotal ({totalItems} {totalItems === 1 ? 'item' : 'items'})
                    </dt>
                    <dd className="tabular-nums">{formatInr(subtotalInr)}</dd>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#EDE3D3]/68">
                    <dt>Illustrative Tax Estimate (5% GST Demo)</dt>
                    <dd className="tabular-nums">{formatInr(taxEstimateInr)}</dd>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-[#EDE3D3]/14 pt-3 text-base font-medium text-[#F8F5EF]">
                    <dt className="font-serif text-xl">Estimated Demo Total</dt>
                    <dd className="font-serif text-2xl text-[#C2A46D] tabular-nums">
                      {formatInr(totalInr)}
                    </dd>
                  </div>
                </dl>

                <p className="mt-4 border border-[#A47B50]/28 bg-[#171411] p-3 text-[11px] leading-relaxed text-[#EDE3D3]/75">
                  Demonstration Mode: This drawer illustrates café selection and pricing in INR. No
                  payments are processed and no live kitchen order is placed.
                </p>

                <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href="#reservations"
                    onClick={closeDrawer}
                    className="btn-tactile inline-flex min-h-[46px] flex-1 items-center justify-center bg-[#A47B50] px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#171411] hover:bg-[#EDE3D3]"
                  >
                    Reserve a Table
                  </a>
                  <button
                    type="button"
                    onClick={clearOrder}
                    className="btn-tactile inline-flex min-h-[46px] items-center justify-center border border-[#EDE3D3]/25 px-5 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#F8F5EF] hover:border-[#C2A46D] hover:text-[#C2A46D]"
                  >
                    Clear Order
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
