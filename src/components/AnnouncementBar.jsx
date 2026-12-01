import { FREE_SHIPPING_THRESHOLD } from '../data/products';
import { formatPrice } from '../utils/format';

export default function AnnouncementBar() {
  return (
    <div className="bg-espresso text-ivory">
      <p className="container-luxe flex items-center justify-center gap-3 py-2.5 text-center text-[0.6875rem] font-normal tracking-[0.2em] uppercase">
        <span>Complimentary shipping on orders over {formatPrice(FREE_SHIPPING_THRESHOLD)}</span>
        <span aria-hidden="true" className="hidden h-3 w-px bg-ivory/30 sm:block" />
        <span className="hidden text-ivory/60 sm:inline">A portfolio concept · not a real store</span>
      </p>
    </div>
  );
}
