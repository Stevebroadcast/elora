import Wishlist from '../components/Wishlist';
import { PageTransition } from '../components/Motion';
import { useWishlist } from '../context/WishlistContext';
import { usePageMeta } from '../hooks/usePageMeta';

export default function WishlistPage() {
  const { count } = useWishlist();
  usePageMeta('Wishlist', 'Your saved ÉLORA pieces.');
  return (
    <PageTransition>
      <section className="container-luxe pb-24 pt-14 md:pb-32 md:pt-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-taupe">Saved for later</p>
            <h1 className="mt-5 text-display">
              Wish<em className="italic text-gold-deep">list</em>
            </h1>
          </div>
          <p className="text-sm text-taupe tabular-nums">
            {count} {count === 1 ? 'piece' : 'pieces'}
          </p>
        </div>
        <div className="mt-14">
          <Wishlist />
        </div>
      </section>
    </PageTransition>
  );
}
