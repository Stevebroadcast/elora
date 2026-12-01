import { AnimatePresence, motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { EASE } from './Motion';

export default function ProductGrid({ products, columns = 'grid-cols-2 lg:grid-cols-4' }) {
  return (
    <ul className={`grid gap-x-4 gap-y-12 md:gap-x-6 md:gap-y-16 ${columns}`}>
      <AnimatePresence mode="popLayout">
        {products.map((p, i) => (
          <motion.li
            key={p.id}
            layout
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.6, delay: Math.min(i, 7) * 0.05, ease: EASE }}
          >
            <ProductCard product={p} />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
