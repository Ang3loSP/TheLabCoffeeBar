import { useCallback, useEffect, useState } from 'react';

export interface TrayItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

const STORAGE_KEY = 'thelab_tray_v1';

function loadInitialTray(): TrayItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is TrayItem =>
        typeof item?.id === 'string' &&
        typeof item?.name === 'string' &&
        typeof item?.price === 'number' &&
        typeof item?.qty === 'number' &&
        item.qty > 0,
    );
  } catch {
    return [];
  }
}

export function useTray() {
  const [tray, setTray] = useState<TrayItem[]>(loadInitialTray);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tray));
    } catch {
      // Ignore storage quota errors
    }
  }, [tray]);

  const addItem = useCallback((item: Omit<TrayItem, 'qty'>) => {
    setTray((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i,
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
  }, []);

  const updateQty = useCallback((id: string, delta: number) => {
    setTray((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0),
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setTray((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const clearTray = useCallback(() => {
    setTray([]);
  }, []);

  const totalQty = tray.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = tray.reduce((sum, item) => sum + item.price * item.qty, 0);
  const hasLabBreakfast = tray.some((item) => item.id === 'br-02');

  return {
    tray,
    addItem,
    updateQty,
    removeItem,
    clearTray,
    totalQty,
    totalPrice,
    hasLabBreakfast,
  };
}
