import { useState } from 'react';
import { Check, ChevronDown, ChevronUp, Plus, ShoppingBag } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useDemoOrder } from '../context/DemoOrderContext';
import { formatInr, MENU_ITEMS, MenuCategory, MenuItem } from '../data/cafeData';
import { EditorialImage } from './EditorialImage';
import { ProductDetailModal } from './ProductDetailModal';
import { EDITORIAL_EASE, MaskedLine, Reveal } from './Reveal';

const CATEGORIES: MenuCategory[] = [
  'All',
  'Signature Coffee',
  'Artisan Patisserie',
  'Seasonal Brunch',
];

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [expandedItemId, setExpandedItemId] = useState<string | null>('velvet-cortado');
  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const { addItem, openDrawer, totalItems, totalInr } = useDemoOrder();
  const prefersReducedMotion = useReducedMotion();

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesFeatured = !featuredOnly || Boolean(item.featured);
    return matchesCategory && matchesFeatured;
  });

  const cortadoItem = MENU_ITEMS.find((i) => i.id === 'velvet-cortado') ?? MENU_ITEMS[0];
  const tartineItem = MENU_ITEMS.find((i) => i.id === 'fig-ricotta-tartine') ?? MENU_ITEMS[8];

  const toggleItem = (id: string) => {
    setExpandedItemId((prev) => (prev === id ? null : id));
  };

  const handleQuickAdd = (item: MenuItem) => {
    addItem(item, 1);
    setRecentlyAddedId(item.id);
    window.setTimeout(() => {
      setRecentlyAddedId((current) => (current === item.id ? null : current));
    }, 1400);
  };

  return (
    <section
      id="menu"
      className="relative bg-[#211C18] py-24 text-[#F8F5EF] lg:py-32"
    >
      <div
        aria-hidden="true"
        className="ambient-espresso-glow pointer-events-none absolute inset-x-0 top-0 h-80"
      />
      <div className="relative z-10 mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Chapter Header & Interactive Category Filter */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#EDE3D3]/14 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <Reveal className="flex items-center gap-4">
              <span className="font-serif text-xl italic text-[#D6B287] tabular-nums">02</span>
              <span aria-hidden="true" className="h-px w-8 bg-[#A47B50]" />
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#D6B287]">
                Seasonal Ledger
              </p>
            </Reveal>
            <h2 className="mt-4 font-display text-balance text-4xl font-normal leading-[1.08] text-[#F8F5EF] sm:text-5xl">
              <MaskedLine>Curated Coffee, Patisserie &amp;</MaskedLine>
              <MaskedLine delay={0.1}>
                <em className="font-normal italic text-[#EDE3D3]">Morning Fare</em>
              </MaskedLine>
            </h2>
          </div>

          {/* Interactive Filter Tabs with spring-gliding active pill */}
          <Reveal delay={0.12}>
            <div
              role="tablist"
              aria-label="Menu Categories"
              className="flex flex-wrap items-center gap-1.5 border border-[#EDE3D3]/15 bg-[#171411] p-1.5"
            >
              {CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(category)}
                    className={`relative min-h-[42px] px-4 py-2 text-xs font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      isSelected
                        ? 'text-[#171411]'
                        : 'text-[#EDE3D3]/80 hover:text-[#F8F5EF]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="menu-category-pill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 400, damping: 32 }
                        }
                        aria-hidden="true"
                        className="absolute inset-0 bg-[#C2A46D]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Asymmetrical Featured Culinary Pairing */}
        <div className="mt-14 grid grid-cols-1 items-start gap-8 md:grid-cols-12">
          <Reveal className="group border border-[#EDE3D3]/12 bg-[#171411] transition-colors duration-300 hover:border-[#C2A46D]/60 md:col-span-7">
            <div className="aspect-[16/10] overflow-hidden">
              <EditorialImage
                src={cortadoItem.image}
                alt={cortadoItem.imageAlt}
                title={cortadoItem.name}
                curtainReveal
                className="h-full w-full"
                imgClassName="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
              />
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex items-baseline justify-between gap-4 border-b border-[#EDE3D3]/10 pb-3">
                <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#D6B287]">
                  House Espresso Recommendation
                </p>
                <span className="font-serif text-xl text-[#EDE3D3] tabular-nums">
                  {formatInr(cortadoItem.priceInr)}
                </span>
              </div>
              <h3 className="mt-4 font-serif text-2xl font-normal text-[#F8F5EF] transition-colors duration-200 group-hover:text-[#D6B287] sm:text-3xl">
                {cortadoItem.name}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-[1.75] text-[#EDE3D3]/80">
                {cortadoItem.description}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProduct(cortadoItem)}
                  className="btn-tactile inline-flex min-h-[44px] items-center justify-center border border-[#EDE3D3]/25 px-5 py-2 text-xs font-medium tracking-[0.12em] uppercase text-[#F8F5EF] hover:border-[#C2A46D] hover:text-[#D6B287]"
                >
                  Inspect Tasting Notes
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickAdd(cortadoItem)}
                  className="btn-tactile inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#A47B50] px-5 py-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#171411] hover:bg-[#EDE3D3]"
                >
                  {recentlyAddedId === cortadoItem.id ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Added to Demo</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Add to Demo Order</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal
            delay={0.12}
            className="group border border-[#EDE3D3]/12 bg-[#171411] transition-colors duration-300 hover:border-[#C2A46D]/60 md:col-span-5 md:mt-10"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <EditorialImage
                src={tartineItem.image}
                alt={tartineItem.imageAlt}
                title={tartineItem.name}
                curtainReveal
                className="h-full w-full"
                imgClassName="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
              />
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex items-baseline justify-between gap-4 border-b border-[#EDE3D3]/10 pb-3">
                <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#D6B287]">
                  Seasonal Kitchen Recommendation
                </p>
                <span className="font-serif text-xl text-[#EDE3D3] tabular-nums">
                  {formatInr(tartineItem.priceInr)}
                </span>
              </div>
              <h3 className="mt-4 font-serif text-2xl font-normal text-[#F8F5EF] transition-colors duration-200 group-hover:text-[#D6B287] sm:text-[1.75rem]">
                {tartineItem.name}
              </h3>
              <p className="mt-3 text-sm leading-[1.75] text-[#EDE3D3]/80">
                {tartineItem.description}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProduct(tartineItem)}
                  className="btn-tactile inline-flex min-h-[44px] items-center justify-center border border-[#EDE3D3]/25 px-5 py-2 text-xs font-medium tracking-[0.12em] uppercase text-[#F8F5EF] hover:border-[#C2A46D] hover:text-[#D6B287]"
                >
                  Inspect Ingredients
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickAdd(tartineItem)}
                  className="btn-tactile inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#A47B50] px-5 py-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#171411] hover:bg-[#EDE3D3]"
                >
                  {recentlyAddedId === tartineItem.id ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Added to Demo</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Add to Demo Order</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Interactive Menu Ledger & Controls */}
        <div className="mt-16">
          <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#EDE3D3]/14 pb-5 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#EDE3D3]/75">
              <span>
                Showing {filteredItems.length} seasonal{' '}
                {filteredItems.length === 1 ? 'selection' : 'selections'} · Prices in INR (₹)
              </span>
              <button
                type="button"
                onClick={() => setFeaturedOnly((prev) => !prev)}
                aria-pressed={featuredOnly}
                className={`btn-tactile min-h-[38px] border px-3.5 py-1.5 text-xs font-medium ${
                  featuredOnly
                    ? 'border-[#C2A46D] bg-[#C2A46D]/20 text-[#C2A46D]'
                    : 'border-[#EDE3D3]/20 text-[#EDE3D3]/75 hover:border-[#C2A46D] hover:text-[#F8F5EF]'
                }`}
              >
                {featuredOnly ? 'Showing Featured Only' : 'Filter Featured Recommendations'}
              </button>
            </div>

            <motion.button
              type="button"
              key={totalItems}
              initial={prefersReducedMotion ? false : { scale: 0.97 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 450, damping: 24 }}
              onClick={openDrawer}
              className="btn-tactile inline-flex min-h-[44px] items-center justify-center gap-2.5 border border-[#C2A46D]/75 bg-[#171411] px-5 py-2 text-xs font-medium tracking-[0.12em] uppercase text-[#F8F5EF] whitespace-nowrap shrink-0 hover:bg-[#A47B50] hover:text-[#171411]"
            >
              <ShoppingBag className="h-4 w-4 text-[#C2A46D]" aria-hidden="true" />
              <span className="tabular-nums">
                Demo Order Tray ({totalItems})
                {totalItems > 0 ? ` · ${formatInr(totalInr)}` : ''}
              </span>
            </motion.button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCategory}-${featuredOnly}`}
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 gap-x-12 md:grid-cols-2"
            >
              {filteredItems.map((item, idx) => {
                const isExpanded = expandedItemId === item.id;
                const isAdded = recentlyAddedId === item.id;
                return (
                  <motion.div
                    key={item.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.48,
                      delay: Math.min(idx * 0.045, 0.35),
                      ease: EDITORIAL_EASE,
                    }}
                    className="group border-b border-[#EDE3D3]/12 py-6 transition-colors duration-200 hover:border-[#C2A46D]/45"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(item)}
                        className="text-left"
                      >
                        <h3 className="font-serif text-2xl font-normal text-[#F8F5EF] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#D6B287]">
                          {item.name}
                        </h3>
                      </button>
                      <span className="font-serif text-xl font-medium text-[#EDE3D3] tabular-nums shrink-0 transition-colors duration-200 group-hover:text-[#C2A46D]">
                        {formatInr(item.priceInr)}
                      </span>
                    </div>

                    <p className="mt-1.5 text-xs tracking-[0.04em] text-[#D6B287]">
                      {item.category}
                      {item.featured ? ' · Recommended' : ''} · {item.notes}
                    </p>

                    <p className="mt-3 text-sm leading-[1.7] text-[#EDE3D3]/78">
                      {item.description}
                    </p>

                    {/* Action Row per Menu Item */}
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(item)}
                        className="btn-tactile inline-flex min-h-[40px] items-center border border-[#EDE3D3]/22 px-3.5 py-1.5 text-xs font-medium text-[#F8F5EF] hover:border-[#C2A46D] hover:text-[#D6B287]"
                      >
                        View Details
                      </button>

                      <button
                        type="button"
                        onClick={() => handleQuickAdd(item)}
                        className="btn-tactile inline-flex min-h-[40px] items-center gap-1.5 border border-[#A47B50]/65 bg-[#A47B50]/12 px-3.5 py-1.5 text-xs font-medium text-[#D6B287] hover:bg-[#A47B50] hover:text-[#171411]"
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Add to Demo</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex min-h-[40px] items-center gap-1.5 px-2 py-1.5 text-xs text-[#EDE3D3]/75 transition-colors hover:text-[#D6B287]"
                      >
                        <span>Pairing Note</span>
                        {isExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5 text-[#C2A46D]" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5 text-[#EDE3D3]/50" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                          transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                          className="mt-4 border-t border-[#EDE3D3]/10 pt-3 text-xs leading-relaxed text-[#EDE3D3]/90"
                        >
                          <span className="font-medium text-[#D6B287]">Sommelier Note: </span>
                          {item.pairing}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Editorial Menu Footer Callout */}
        <Reveal className="mt-14 flex flex-col items-start justify-between gap-6 border border-[#A47B50]/28 bg-[#171411] p-7 sm:flex-row sm:items-center sm:p-9">
          <div>
            <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#D6B287]">
              Counter Flights
            </p>
            <p className="mt-1.5 font-serif text-2xl text-[#F8F5EF] sm:text-[1.7rem]">
              Hosting a Morning Tasting or Private Brunch?
            </p>
            <p className="mt-1 text-sm text-[#EDE3D3]/75">
              Reserve our travertine espresso counter for guided single-origin flights.
            </p>
          </div>
          <a
            href="#reservations"
            className="btn-tactile inline-flex min-h-[46px] items-center justify-center border border-[#C2A46D] px-7 py-3 text-xs font-medium tracking-[0.16em] uppercase text-[#F8F5EF] whitespace-nowrap shrink-0 hover:bg-[#A47B50] hover:text-[#171411]"
          >
            Book Tasting Seat
          </a>
        </Reveal>
      </div>

      {/* Product Detail Modal */}
      <ProductDetailModal
        item={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
}
