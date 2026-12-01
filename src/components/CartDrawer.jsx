import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ShoppingBag, Trash2, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useOverlay } from '../hooks/useOverlay';
import { FREE_SHIPPING_THRESHOLD } from '../data/products';
import { formatPrice } from '../utils/format';
import SmartImage from './SmartImage';
import QuantitySelector from './QuantitySelector';
import Button from './Button';
import { EASE } from './Motion';

export default function CartDrawer() {
  const { items, count, subtotal, remainingForFreeShipping, isOpen, closeCart, updateQty, removeItem, maxQty } = useCart();
  const ref = useOverlay(isOpen, closeCart);
  const navigate = useNavigate();
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const goToCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="cart"
          className="fixed inset-0 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="absolute inset-0 bg-espresso/35" onClick={closeCart} aria-hidden="true" />
          <motion.aside
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            className="absolute inset-y-0 right-0 flex w-full max-w-[460px] flex-col bg-ivory"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <header className="flex items-center justify-between border-b border-line px-6 py-5">
              <h2 id="cart-title" className="font-display text-2xl">
                Your bag <span className="align-super font-sans text-xs text-taupe tabular-nums">({count})</span>
              </h2>
              <button type="button" onClick={closeCart} className="-mr-2 flex h-11 w-11 items-center justify-center" aria-label="Close bag">
                <X size={20} strokeWidth={1.25} />
              </button>
            </header>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-line text-gold-deep">
                  <ShoppingBag size={22} strokeWidth={1} />
                </span>
                <p className="mt-6 font-display text-2xl">Your bag is empty</p>
                <p className="mt-2 max-w-xs text-sm text-taupe">Explore the collections and add the pieces that speak to you.</p>
                <Button to="/collections" onClick={closeCart} className="mt-8" data-autofocus>
                  Explore jewelry
                </Button>
              </div>
            ) : (
              <>
                <div className="border-b border-line px-6 py-4">
                  <p className="flex items-center gap-2 text-sm text-cocoa">
                    <Truck size={15} strokeWidth={1.25} className="text-gold-deep" />
                    {remainingForFreeShipping > 0 ? (
                      <span>
                        Add <strong className="font-normal">{formatPrice(remainingForFreeShipping)}</strong> for complimentary shipping
                      </span>
                    ) : (
                      <span>Your order ships complimentary</span>
                    )}
                  </p>
                  <div className="mt-3 h-px w-full bg-line" aria-hidden="true">
                    <div className="h-px bg-gold transition-[width] duration-700 ease-[var(--ease-luxe)]" style={{ width: `${progress}%` }} />
                  </div>
                </div>

                <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
                  <AnimatePresence initial={false}>
                    {items.map((line) => (
                      <motion.li
                        key={line.key}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, x: 40 }}
                        transition={{ duration: 0.4, ease: EASE }}
                        className="flex gap-4 py-5"
                      >
                        <Link to={`/product/${line.id}`} onClick={closeCart} className="w-24 shrink-0">
                          <SmartImage photo={line.product.images[0]} alt={line.product.name} sizes="96px" width={300} className="aspect-[4/5]" />
                        </Link>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-3">
                            <Link to={`/product/${line.id}`} onClick={closeCart} className="font-display text-lg leading-snug hover:text-gold-deep">
                              {line.product.name}
                            </Link>
                            <p className="shrink-0 text-sm tabular-nums">{formatPrice(line.product.price * line.qty)}</p>
                          </div>
                          {Object.keys(line.options).length > 0 && (
                            <p className="mt-1 text-xs leading-relaxed text-taupe">
                              {Object.entries(line.options)
                                .map(([k, v]) => `${k}: ${v}`)
                                .join(' · ')}
                            </p>
                          )}
                          <div className="mt-auto flex items-center justify-between pt-4">
                            <QuantitySelector
                              size="sm"
                              value={line.qty}
                              min={1}
                              max={maxQty}
                              onChange={(q) => updateQty(line.key, q)}
                              label={`Quantity of ${line.product.name}`}
                            />
                            <button
                              type="button"
                              onClick={() => removeItem(line.key)}
                              className="flex items-center gap-1.5 text-xs text-taupe transition-colors hover:text-danger"
                              aria-label={`Remove ${line.product.name} from bag`}
                            >
                              <Trash2 size={13} strokeWidth={1.25} /> Remove
                            </button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                <footer className="border-t border-line bg-ivory px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5">
                  <div className="flex items-baseline justify-between">
                    <span className="eyebrow">Subtotal</span>
                    <span className="font-display text-2xl tabular-nums">{formatPrice(subtotal)}</span>
                  </div>
                  <p className="mt-1 text-xs text-taupe">Shipping and taxes are shown at checkout.</p>
                  <Button onClick={goToCheckout} className="mt-5 w-full">
                    Continue to checkout
                  </Button>
                  <button type="button" onClick={closeCart} className="mt-3 w-full py-2 text-sm text-taupe underline-offset-4 hover:text-espresso hover:underline">
                    Keep shopping
                  </button>
                </footer>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
