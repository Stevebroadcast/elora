import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useUI } from '../context/UIContext';
import { EASE } from './Motion';

export default function Toast() {
  const { toast } = useUI();
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-4">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="flex items-center gap-3 bg-espresso px-5 py-3.5 text-sm text-ivory shadow-[0_12px_40px_-12px_rgba(41,35,31,0.45)]"
          >
            <Check size={15} strokeWidth={1.5} className="text-gold" />
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
