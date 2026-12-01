import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Truck, RefreshCcw, ShieldCheck, ChevronDown } from 'lucide-react';
import SmartImage from './SmartImage';
import QuantitySelector from './QuantitySelector';
import Button from './Button';
import { EASE } from './Motion';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useUI } from '../context/UIContext';
import { categoryLabel, FREE_SHIPPING_THRESHOLD } from '../data/products';
import { getCollection } from '../data/collections';
import { formatPrice } from '../utils/format';
import { defaultOptions } from './ProductCard';

function Gallery({ product }) {
  const [active, setActive] = useState(0);
  return (
    <div className="flex flex-col-reverse gap-4 md:flex-row">
      <div className="flex gap-3 md:w-20 md:flex-col" role="tablist" aria-label="Product images">
        {product.images.map((id, i) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={active === i}
            aria-label={`Show image ${i + 1} of ${product.images.length}`}
            onClick={() => setActive(i)}
            className={`w-16 border transition-colors md:w-full ${active === i ? 'border-espresso' : 'border-transparent opacity-60 hover:opacity-100'}`}
          >
            <SmartImage photo={id} alt="" sizes="80px" width={240} className="aspect-[4/5]" />
          </button>
        ))}
      </div>
      <div className="relative flex-1 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <SmartImage
              photo={product.images[active]}
              alt={`${product.name}, view ${active + 1}`}
              priority={active === 0}
              sizes="(min-width: 1024px) 50vw, 100vw"
              width={1600}
              className="aspect-[4/5]"
              label={product.name}
            />
          </motion.div>
        </AnimatePresence>
        {product.badge && <span className="eyebrow absolute left-4 top-4 bg-ivory px-3 py-1.5 text-[0.625rem]">{product.badge}</span>}
      </div>
    </div>
  );
}

function Accordion({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = `acc-${title.replace(/\s+/g, '-').toLowerCase()}`;
  return (
    <div className="border-b border-line">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={id}
        className="flex w-full items-center justify-between py-5 text-left eyebrow"
      >
        {title}
        <ChevronDown size={15} strokeWidth={1.25} className={`transition-transform duration-500 ${open ? 'rotate-180' : ''}`} />
      </button>
      <div id={id} hidden={!open} className="pb-6 text-[0.9375rem] leading-relaxed text-cocoa">
        {children}
      </div>
    </div>
  );
}

export default function ProductDetails({ product }) {
  const { addItem } = useCart();
  const { has, toggle } = useWishlist();
  const { notify } = useUI();
  const [options, setOptions] = useState(() => defaultOptions(product));
  const [qty, setQty] = useState(1);
  const saved = has(product.id);
  const collection = getCollection(product.collection);

  const onAdd = () => {
    addItem(product.id, options, qty);
    setQty(1);
  };

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-7">
        <Gallery product={product} />
      </div>

      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          <nav aria-label="Breadcrumb" className="text-xs text-taupe">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to="/collections" className="hover:text-espresso">Jewelry</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to={`/collections?category=${product.category}`} className="hover:text-espresso">
                  {categoryLabel(product.category)}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-espresso">{product.name}</li>
            </ol>
          </nav>

          {collection && (
            <Link to={`/collections/${collection.slug}`} className="eyebrow mt-8 inline-block text-gold-deep hover:underline">
              {collection.name}
            </Link>
          )}
          <h1 className="mt-3 text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.05]">{product.name}</h1>
          <p className="mt-4 text-xl tabular-nums">{formatPrice(product.price)}</p>
          <p className="mt-6 text-[1.0625rem] leading-relaxed text-cocoa">{product.description}</p>

          {product.options?.map((opt) => (
            <fieldset key={opt.name} className="mt-8">
              <legend className="eyebrow flex w-full justify-between">
                <span>{opt.name}</span>
                <span className="font-sans text-xs normal-case tracking-normal text-taupe">{options[opt.name]}</span>
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {opt.values.map((v) => {
                  const selected = options[opt.name] === v;
                  return (
                    <label
                      key={v}
                      className={`cursor-pointer border px-4 py-2.5 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-offset-2 ${
                        selected ? 'border-espresso bg-espresso text-ivory' : 'border-line hover:border-espresso'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`${product.id}-${opt.name}`}
                        value={v}
                        checked={selected}
                        onChange={() => setOptions((o) => ({ ...o, [opt.name]: v }))}
                        className="sr-only"
                      />
                      {v}
                    </label>
                  );
                })}
              </div>
              {opt.name === 'Size' && (
                <Link to="/client-care#sizing" className="mt-3 inline-block text-xs text-taupe underline underline-offset-4 hover:text-espresso">
                  Find your ring size
                </Link>
              )}
            </fieldset>
          ))}

          <div className="mt-10 flex flex-wrap items-stretch gap-3">
            <QuantitySelector value={qty} onChange={(q) => setQty(Math.max(1, Math.min(10, q)))} />
            <Button onClick={onAdd} className="min-w-[12rem] flex-1">
              Add to bag · {formatPrice(product.price * qty)}
            </Button>
            <button
              type="button"
              onClick={() => {
                toggle(product.id);
                notify(saved ? 'Removed from your wishlist' : 'Saved to your wishlist');
              }}
              aria-pressed={saved}
              aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
              className="flex h-12 w-12 items-center justify-center border border-line transition-colors hover:border-espresso"
            >
              <Heart size={18} strokeWidth={1.25} className={saved ? 'fill-espresso' : ''} />
            </button>
          </div>

          <ul className="mt-8 grid gap-3 text-sm text-cocoa">
            <li className="flex items-center gap-3">
              <Truck size={16} strokeWidth={1.25} className="text-gold-deep" /> Complimentary shipping over {formatPrice(FREE_SHIPPING_THRESHOLD)}
            </li>
            <li className="flex items-center gap-3">
              <RefreshCcw size={16} strokeWidth={1.25} className="text-gold-deep" /> 30-day returns (concept policy)
            </li>
            <li className="flex items-center gap-3">
              <ShieldCheck size={16} strokeWidth={1.25} className="text-gold-deep" /> Two-year craftsmanship guarantee (concept policy)
            </li>
          </ul>

          <div className="mt-10 border-t border-line">
            <Accordion title="Details" defaultOpen>
              <ul className="flex flex-col gap-2">
                {product.details.map((d) => (
                  <li key={d} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-gold" />
                    {d}
                  </li>
                ))}
              </ul>
            </Accordion>
            <Accordion title="Care">
              Store each piece separately in its pouch. Remove before swimming, bathing or applying perfume, and polish gently with a soft dry cloth.{' '}
              <Link to="/client-care#jewelry-care" className="underline underline-offset-4">Read the care guide</Link>.
            </Accordion>
            <Accordion title="Shipping & returns">
              Orders are wrapped in our signature linen box. Standard delivery 2–4 working days. Returns accepted within 30 days in
              original condition. These are illustrative policies for a fictional brand.
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  );
}
