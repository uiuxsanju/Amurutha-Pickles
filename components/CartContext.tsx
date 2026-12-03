'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { BY_ID, price, type Size } from '@/lib/products';

export type Line = { id: string; s: Size; q: number };

type Cart = {
  lines: Line[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (id: string, s: Size, q: number) => void;
  setQty: (i: number, q: number) => void;
  remove: (i: number) => void;
  clear: () => void;
  toast: string | null;
  showToast: (m: string) => void;
  query: string;
  setQuery: (q: string) => void;
};

const Ctx = createContext<Cart | null>(null);
const KEY = 'amurutha-cart';

export const lineTotal = (l: Line) => price(BY_ID[l.id], l.s) * l.q;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || '[]') as Line[];
      setLines(saved.filter((l) => BY_ID[l.id] && (l.s === 'h' || l.s === 'k') && l.q > 0));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {}
  }, [lines, loaded]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const add = useCallback((id: string, s: Size, q: number) => {
    setLines((prev) => {
      const i = prev.findIndex((l) => l.id === id && l.s === s);
      if (i < 0) return [...prev, { id, s, q }];
      return prev.map((l, j) => (j === i ? { ...l, q: l.q + q } : l));
    });
  }, []);
  const setQty = useCallback((i: number, q: number) => {
    setLines((prev) => prev.map((l, j) => (j === i ? { ...l, q: Math.max(1, Math.min(50, q)) } : l)));
  }, []);
  const clear = useCallback(() => setLines([]), []);
  const remove = useCallback((i: number) => setLines((prev) => prev.filter((_, j) => j !== i)), []);

  const value = useMemo<Cart>(
    () => ({
      lines,
      count: lines.reduce((a, l) => a + l.q, 0),
      total: lines.reduce((a, l) => a + lineTotal(l), 0),
      open,
      setOpen,
      add,
      setQty,
      remove,
      clear,
      toast,
      showToast: setToast,
      query,
      setQuery,
    }),
    [lines, open, add, setQty, remove, clear, toast, query]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useCart must be used inside CartProvider');
  return c;
}
