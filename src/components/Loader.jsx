import { motion } from 'framer-motion';
import { EASE } from './Motion';

/** Brief brand loading veil shown on first visit. */
export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-ivory"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: EASE }}
      role="status"
      aria-label="Loading ÉLORA"
    >
      <div className="flex flex-col items-center gap-5">
        <motion.span
          className="font-display text-4xl tracking-[0.3em] text-espresso md:text-5xl"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          ÉLORA
        </motion.span>
        <motion.span
          className="block h-px w-24 origin-left bg-gold"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
        />
      </div>
    </motion.div>
  );
}
