import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, ArrowRight } from 'lucide-react';
import { useUI } from '../context/UIContext';
import { useOverlay } from '../hooks/useOverlay';
import { searchProducts, categories, categoryLabel } from '../data/products';
import { formatPrice } from '../utils/format';
import SmartImage from './SmartImage';
import { EASE } from './Motion';

const suggestions = ['Gold hoops', 'Necklaces', 'Signet', 'Pearl', 'Bracelets', 'Sapphire'];

export default function SearchOverlay() {
  const { searchOpen, closeSearch } = useUI();
  const ref = useOverlay(searchOpen, closeSearch);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!searchOpen) setQuery('');
  }, [searchOpen]);

  const results = useMemo(() => {
    const direct = searchProducts(query);
    if (direct.length || !query.trim()) return direct;
    // Fall back to matching any single word, e.g. "gold hoops" -> "hoops"
    const words = query
      .trim()
      .split(/\s+/)
      .filter((w) => w.length > 2)
      .map((w) => (w.length > 3 ? w.replace(/s$/i, '') : w));
    const seen = new Map();
    words.forEach((w) => searchProducts(w).forEach((p) => seen.set(p.id, p)));
    return [...seen.values()];
  }, [query]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          key="search"
          className="fixed inset-0 z-[60]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="absolute inset-0 bg-espresso/35" onClick={closeSearch} aria-hidden="true" />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label="Search products"
            className="absolute inset-x-0 top-0 max-h-[100dvh] overflow-y-auto bg-ivory"
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="container-luxe pb-12 pt-6 md:pb-16 md:pt-10">
              <div className="flex items-center justify-between">
                <span className="eyebrow text-taupe">Search</span>
                <button type="button" onClick={closeSearch} className="-mr-2 flex h-11 w-11 items-center justify-center" aria-label="Close search">
                  <X size={20} strokeWidth={1.25} />
                </button>
              </div>

              <form onSubmit={(e) => e.preventDefault()} role="search" className="mt-4 flex items-center gap-4 border-b border-espresso pb-3">
                <Search size={22} strokeWidth={1} className="shrink-0 text-taupe" />
                <label htmlFor="site-search" className="sr-only">
                  Search by name or category
                </label>
                <input
                  id="site-search"
                  data-autofocus
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search rings, hoops, pearls…"
                  autoComplete="off"
                  className="w-full bg-transparent font-display text-[clamp(1.5rem,4vw,2.75rem)] leading-tight outline-none placeholder:text-taupe/50 [&::-webkit-search-cancel-button]:hidden"
                />
                {query && (
                  <button type="button" onClick={() => setQuery('')} className="shrink-0 text-sm text-taupe hover:text-espresso">
                    Clear
                  </button>
                )}
              </form>

              {!query.trim() ? (
                <div className="mt-10 grid gap-10 md:grid-cols-2">
                  <div>
                    <p className="eyebrow text-taupe">Popular searches</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {suggestions.map((s) => (
                        <li key={s}>
                          <button
                            type="button"
                            onClick={() => setQuery(s)}
                            className="rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-espresso"
                          >
                            {s}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="eyebrow text-taupe">Shop by category</p>
                    <ul className="mt-4 flex flex-col gap-2">
                      {categories
                        .filter((c) => c.id !== 'all')
                        .map((c) => (
                          <li key={c.id}>
                            <Link
                              to={`/collections?category=${c.id}`}
                              onClick={closeSearch}
                              className="group inline-flex items-center gap-3 font-display text-2xl hover:text-gold-deep"
                            >
                              {c.label}
                              <ArrowRight size={16} strokeWidth={1} className="opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
                            </Link>
                          </li>
                        ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="mt-8" aria-live="polite">
                  <p className="text-sm text-taupe">
                    {results.length} {results.length === 1 ? 'result' : 'results'} for “{query.trim()}”
                  </p>
                  {results.length === 0 ? (
                    <div className="mt-8 max-w-md">
                      <p className="font-display text-2xl">Nothing matches that search.</p>
                      <p className="mt-2 text-sm text-taupe">
                        Try a category such as “rings” or “earrings”, or a piece name like “Aurelia”.
                      </p>
                    </div>
                  ) : (
                    <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
                      {results.map((p) => (
                        <li key={p.id}>
                          <Link to={`/product/${p.id}`} onClick={closeSearch} className="group block">
                            <SmartImage
                              photo={p.images[0]}
                              alt={p.name}
                              sizes="200px"
                              width={500}
                              className="aspect-[4/5]"
                              imgClassName="group-hover:scale-105"
                              label={categoryLabel(p.category)}
                            />
                            <p className="mt-3 font-display text-base leading-snug group-hover:text-gold-deep">{p.name}</p>
                            <p className="mt-0.5 text-xs text-taupe">
                              {categoryLabel(p.category)} · {formatPrice(p.price)}
                            </p>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
