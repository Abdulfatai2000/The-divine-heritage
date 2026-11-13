'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from 'react';

export interface CartLine {
  slug: string;
  qty: number;
}

interface CartContextType {
  lines: CartLine[];
  count: number;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextType | null>(null);
const CART_STORAGE_KEY = 'tdh-cart';
const MAX_QTY_PER_TITLE = 20;

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        setLines(JSON.parse(stored));
      }
    } catch {
      // Ignore localStorage read errors in SSR/sandboxed mode
    }
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (isReady) {
      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lines));
      } catch {
        // Ignore storage write issues
      }
    }
  }, [lines, isReady]);

  const clamp = (n: number) => Math.max(1, Math.min(MAX_QTY_PER_TITLE, n));

  const add = useCallback((slug: string, qty = 1) => {
    setLines((prev) => {
      const existing = prev.find((item) => item.slug === slug);
      if (existing) {
        return prev.map((item) =>
          item.slug === slug ? { ...item, qty: clamp(item.qty + qty) } : item
        );
      }
      return [...prev, { slug, qty: clamp(qty) }];
    });
  }, []);

  const setQty = useCallback((slug: string, qty: number) => {
    setLines((prev) =>
      prev.map((item) =>
        item.slug === slug ? { ...item, qty: clamp(qty) } : item
      )
    );
  }, []);

  const remove = useCallback((slug: string) => {
    setLines((prev) => prev.filter((item) => item.slug !== slug));
  }, []);

  const clear = useCallback(() => {
    setLines([]);
  }, []);

  const count = useMemo(
    () => lines.reduce((total, item) => total + item.qty, 0),
    [lines]
  );

  const value = useMemo(
    () => ({ lines, count, add, setQty, remove, clear }),
    [lines, count, add, setQty, remove, clear]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    // Return a graceful fallback if used outside CartProvider
    return {
      lines: [],
      count: 0,
      add: () => {},
      setQty: () => {},
      remove: () => {},
      clear: () => {},
    };
  }
  return context;
}
