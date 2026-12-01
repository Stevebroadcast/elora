import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { getProduct, FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING } from '../data/products';
import { lineKey } from '../utils/format';

const CartContext = createContext(null);
const MAX_QTY = 10;

export function CartProvider({ children }) {
  const [lines, setLines] = useLocalStorage('elora:cart', []);
  const [isOpen, setIsOpen] = useState(false);

  // Drop lines for products that no longer exist in the catalogue.
  const items = useMemo(
    () =>
      lines
        .map((line) => ({ ...line, product: getProduct(line.id) }))
        .filter((line) => line.product),
    [lines],
  );

  const addItem = useCallback(
    (id, options = {}, qty = 1, { open = true } = {}) => {
      const key = lineKey(id, options);
      setLines((prev) => {
        const existing = prev.find((l) => l.key === key);
        if (existing) {
          return prev.map((l) => (l.key === key ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l));
        }
        return [...prev, { key, id, options, qty: Math.min(MAX_QTY, qty) }];
      });
      if (open) setIsOpen(true);
    },
    [setLines],
  );

  const updateQty = useCallback(
    (key, qty) => {
      setLines((prev) =>
        qty <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty: Math.min(MAX_QTY, qty) } : l)),
      );
    },
    [setLines],
  );

  const removeItem = useCallback((key) => setLines((prev) => prev.filter((l) => l.key !== key)), [setLines]);
  const clearCart = useCallback(() => setLines([]), [setLines]);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const count = items.reduce((sum, l) => sum + l.qty, 0);
  const subtotal = items.reduce((sum, l) => sum + l.qty * l.product.price, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const value = {
    items,
    count,
    subtotal,
    shipping,
    remainingForFreeShipping,
    maxQty: MAX_QTY,
    addItem,
    updateQty,
    removeItem,
    clearCart,
    isOpen,
    openCart,
    closeCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
