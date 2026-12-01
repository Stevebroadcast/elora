import { Heart } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import ProductGrid from './ProductGrid';
import Button from './Button';

export default function Wishlist() {
  const { items } = useWishlist();

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center border-y border-line py-24 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full border border-line text-gold-deep">
          <Heart size={22} strokeWidth={1} />
        </span>
        <p className="mt-6 font-display text-3xl">Nothing saved yet</p>
        <p className="mt-3 max-w-sm text-taupe">
          Tap the heart on any piece to keep it here. Your wishlist is saved on this device.
        </p>
        <Button to="/collections" className="mt-10">
          Browse the collections
        </Button>
      </div>
    );
  }

  return <ProductGrid products={items} columns="grid-cols-2 lg:grid-cols-4" />;
}
