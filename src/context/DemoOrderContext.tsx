import { createContext, ReactNode, useContext, useMemo, useState } from 'react';
import { DEMO_ORDER_TAX_RATE, MenuItem } from '../data/cafeData';

export interface DemoOrderEntry {
  item: MenuItem;
  quantity: number;
}

interface DemoOrderContextValue {
  entries: DemoOrderEntry[];
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: MenuItem, quantity?: number) => void;
  incrementItem: (itemId: string) => void;
  decrementItem: (itemId: string) => void;
  removeItem: (itemId: string) => void;
  clearOrder: () => void;
  totalItems: number;
  subtotalInr: number;
  taxEstimateInr: number;
  totalInr: number;
}

const DemoOrderContext = createContext<DemoOrderContextValue | undefined>(undefined);

export function DemoOrderProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<DemoOrderEntry[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const addItem = (item: MenuItem, quantity = 1) => {
    setEntries((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id
            ? { ...entry, quantity: entry.quantity + quantity }
            : entry
        );
      }
      return [...prev, { item, quantity }];
    });
  };

  const incrementItem = (itemId: string) => {
    setEntries((prev) =>
      prev.map((entry) =>
        entry.item.id === itemId ? { ...entry, quantity: entry.quantity + 1 } : entry
      )
    );
  };

  const decrementItem = (itemId: string) => {
    setEntries((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId ? { ...entry, quantity: entry.quantity - 1 } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const removeItem = (itemId: string) => {
    setEntries((prev) => prev.filter((entry) => entry.item.id !== itemId));
  };

  const clearOrder = () => {
    setEntries([]);
  };

  const summary = useMemo(() => {
    const totalItems = entries.reduce((sum, entry) => sum + entry.quantity, 0);
    const subtotalInr = entries.reduce(
      (sum, entry) => sum + entry.item.priceInr * entry.quantity,
      0
    );
    const taxEstimateInr = Math.round(subtotalInr * DEMO_ORDER_TAX_RATE);
    const totalInr = subtotalInr + taxEstimateInr;
    return { totalItems, subtotalInr, taxEstimateInr, totalInr };
  }, [entries]);

  const value: DemoOrderContextValue = {
    entries,
    isDrawerOpen,
    openDrawer: () => setIsDrawerOpen(true),
    closeDrawer: () => setIsDrawerOpen(false),
    addItem,
    incrementItem,
    decrementItem,
    removeItem,
    clearOrder,
    ...summary,
  };

  return <DemoOrderContext.Provider value={value}>{children}</DemoOrderContext.Provider>;
}

export function useDemoOrder(): DemoOrderContextValue {
  const ctx = useContext(DemoOrderContext);
  if (!ctx) {
    throw new Error('useDemoOrder must be used within a DemoOrderProvider');
  }
  return ctx;
}
