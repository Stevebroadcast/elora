import { useMemo } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { products, categories } from '../data/products';
import { collections, getCollection } from '../data/collections';
import CategoryFilter from '../components/CategoryFilter';
import ProductGrid from '../components/ProductGrid';
import SmartImage from '../components/SmartImage';
import Button from '../components/Button';
import { PageTransition, Reveal } from '../components/Motion';
import { usePageMeta } from '../hooks/usePageMeta';
import NotFound from './NotFound';

const SORTS = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
  { id: 'name', label: 'Name: A to Z' },
];

export default function Collection({ mode }) {
  const { slug } = useParams();
  const [params, setParams] = useSearchParams();
  const collection = slug ? getCollection(slug) : null;

  const categoryParam = params.get('category');
  const category = categories.some((c) => c.id === categoryParam) ? categoryParam : 'all';
  const sort = SORTS.some((s) => s.id === params.get('sort')) ? params.get('sort') : 'featured';

  const base = useMemo(() => {
    if (collection) return products.filter((p) => p.collection === collection.slug);
    if (mode === 'new') return products.filter((p) => p.badge === 'New');
    return products;
  }, [collection, mode]);

  const counts = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.id, c.id === 'all' ? base.length : base.filter((p) => p.category === c.id).length])),
    [base],
  );

  const visible = useMemo(() => {
    const list = category === 'all' ? [...base] : base.filter((p) => p.category === category);
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [base, category, sort]);

  const title = collection ? collection.name : mode === 'new' ? 'New Arrivals' : 'All Jewelry';
  const intro = collection
    ? collection.description
    : mode === 'new'
      ? 'The latest designs from the ÉLORA studio, newly arrived for the season.'
      : 'Necklaces, earrings, rings and bracelets. Every piece designed to be worn for years, not seasons.';

  usePageMeta(title, `${title}: ${intro}`);

  if (slug && !collection) return <NotFound />;

  const update = (key, value, fallback) => {
    const next = new URLSearchParams(params);
    if (value === fallback) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  return (
    <PageTransition>
      {/* Header */}
      {collection ? (
        <section className="relative">
          <SmartImage
            photo={collection.image}
            alt={collection.name}
            priority
            sizes="100vw"
            width={1800}
            className="aspect-[4/5] max-h-[78vh] w-full sm:aspect-[16/9] lg:aspect-[21/9]"
            label={collection.name}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-espresso/65 via-espresso/10 to-transparent" />
          <div className="container-luxe absolute inset-x-0 bottom-0 pb-10 text-ivory md:pb-16">
            <p className="eyebrow text-ivory/80">{collection.tagline}</p>
            <h1 className="mt-4 text-display">{collection.name}</h1>
            <p className="mt-5 max-w-lg text-[1.0625rem] text-ivory/85">{collection.description}</p>
          </div>
        </section>
      ) : (
        <section className="container-luxe pb-4 pt-14 md:pt-20">
          <p className="eyebrow text-taupe">{mode === 'new' ? 'Just in' : 'Shop'}</p>
          <h1 className="mt-5 text-display">
            {mode === 'new' ? (
              <>
                New <em className="italic text-gold-deep">Arrivals</em>
              </>
            ) : (
              <>
                All <em className="italic text-gold-deep">Jewelry</em>
              </>
            )}
          </h1>
          <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-taupe">{intro}</p>
        </section>
      )}

      {/* Collection switcher */}
      <nav aria-label="Collections" className="container-luxe mt-10">
        <ul className="no-scrollbar flex gap-6 overflow-x-auto border-b border-line text-sm">
          {[{ to: '/collections', label: 'All Jewelry', active: !collection && mode !== 'new' }, { to: '/new-arrivals', label: 'New Arrivals', active: mode === 'new' }, ...collections.map((c) => ({ to: `/collections/${c.slug}`, label: c.name, active: collection?.slug === c.slug }))].map((l) => (
            <li key={l.to} className="shrink-0">
              <Link
                to={l.to}
                aria-current={l.active ? 'page' : undefined}
                className={`-mb-px block border-b py-4 transition-colors ${l.active ? 'border-espresso text-espresso' : 'border-transparent text-taupe hover:text-espresso'}`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Toolbar */}
      <section className="container-luxe pb-24 pt-8 md:pb-32">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <CategoryFilter value={category} onChange={(v) => update('category', v, 'all')} counts={counts} />
          <div className="flex items-center justify-between gap-4 md:justify-end">
            <p className="text-sm text-taupe tabular-nums" aria-live="polite">
              {visible.length} {visible.length === 1 ? 'piece' : 'pieces'}
            </p>
            <label htmlFor="sort" className="sr-only">
              Sort products
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => update('sort', e.target.value, 'featured')}
              className="cursor-pointer border-b border-line bg-transparent py-2 pr-2 text-sm focus:border-espresso focus:outline-none"
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-12">
          {visible.length > 0 ? (
            <ProductGrid products={visible} columns="grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" />
          ) : (
            <Reveal className="flex flex-col items-center border-y border-line py-20 text-center">
              <p className="font-display text-3xl">No pieces in this category yet</p>
              <p className="mt-3 max-w-sm text-taupe">This collection doesn't include that category. Try another category or view everything.</p>
              <Button variant="outline" className="mt-8" onClick={() => update('category', 'all', 'all')}>
                Show all pieces
              </Button>
            </Reveal>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
