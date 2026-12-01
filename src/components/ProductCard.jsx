import { Link } from 'react-router-dom';
import { Heart, Plus } from 'lucide-react';
import SmartImage from './SmartImage';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useUI } from '../context/UIContext';
import { categoryLabel } from '../data/products';
import { formatPrice } from '../utils/format';

export const defaultOptions = (product) =>
  Object.fromEntries((product.options ?? []).map((o) => [o.name, o.values[0]]));

export default function ProductCard({ product, sizes = '(min-width: 1024px) 25vw, 50vw' }) {
  const { addItem } = useCart();
  const { has, toggle } = useWishlist();
  const { notify } = useUI();
  const saved = has(product.id);
  const href = `/product/${product.id}`;

  const onWish = () => {
    toggle(product.id);
    notify(saved ? `Removed ${product.name} from your wishlist` : `Saved ${product.name} to your wishlist`);
  };

  return (
    <article className="group relative flex flex-col">
      <div className="relative overflow-hidden bg-cream">
        <Link to={href} tabIndex={-1} aria-hidden="true">
          <SmartImage
            photo={product.images[0]}
            alt=""
            sizes={sizes}
            width={900}
            className="aspect-[4/5]"
            imgClassName="group-hover:scale-[1.04]"
            label={categoryLabel(product.category)}
          />
          {product.images[1] && (
            <SmartImage
              photo={product.images[1]}
              alt=""
              sizes={sizes}
              width={900}
              className="!absolute inset-0 opacity-0 transition-opacity duration-700 ease-[var(--ease-luxe)] group-hover:opacity-100 [@media(hover:none)]:hidden"
            />
          )}
        </Link>

        {product.badge && (
          <span className="eyebrow pointer-events-none absolute left-3 top-3 bg-ivory px-2.5 py-1.5 text-[0.625rem] text-espresso">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={onWish}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center text-espresso transition-transform hover:scale-110"
        >
          <Heart size={18} strokeWidth={1.25} className={saved ? 'fill-espresso' : 'fill-ivory/40'} />
        </button>

        <button
          type="button"
          onClick={() => addItem(product.id, defaultOptions(product))}
          className="absolute inset-x-3 bottom-3 hidden items-center justify-center gap-2 bg-ivory/95 py-3.5 eyebrow text-espresso backdrop-blur-sm transition-all duration-500 ease-[var(--ease-luxe)] hover:bg-espresso hover:text-ivory md:flex md:translate-y-[calc(100%+1rem)] md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100"
        >
          <Plus size={13} strokeWidth={1.5} /> Quick add
        </button>
        <button
          type="button"
          onClick={() => addItem(product.id, defaultOptions(product))}
          aria-label={`Add ${product.name} to bag`}
          className="absolute bottom-2 right-2 flex h-10 w-10 items-center justify-center rounded-full bg-ivory text-espresso md:hidden"
        >
          <Plus size={16} strokeWidth={1.5} />
        </button>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="eyebrow text-[0.625rem] text-taupe">{categoryLabel(product.category)}</p>
          <h3 className="mt-1.5 font-display text-lg leading-snug md:text-xl">
            <Link to={href} className="link-line">
              {product.name}
            </Link>
          </h3>
        </div>
        <p className="shrink-0 pt-5 text-[0.9375rem] tabular-nums">{formatPrice(product.price)}</p>
      </div>
      <Link to={href} className="mt-2 self-start text-xs text-taupe underline-offset-4 hover:text-espresso hover:underline">
        View details<span className="sr-only"> of {product.name}</span>
      </Link>
    </article>
  );
}
