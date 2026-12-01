import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, ShoppingBag, Heart, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useUI } from '../context/UIContext';
import { useOverlay } from '../hooks/useOverlay';
import { EASE } from './Motion';

export const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/collections', label: 'Collections' },
  { to: '/new-arrivals', label: 'New Arrivals' },
  { to: '/our-story', label: 'Our Story' },
  { to: '/contact', label: 'Contact' },
];

export function Logo({ className = '' }) {
  return (
    <Link to="/" className={`font-display text-2xl tracking-[0.28em] md:text-[1.7rem] ${className}`} aria-label="ÉLORA home">
      ÉLORA
    </Link>
  );
}

function CountBadge({ value, label }) {
  return (
    <AnimatePresence>
      {value > 0 && (
        <motion.span
          key={value}
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.4, opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="absolute -right-1.5 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-espresso px-1 text-[10px] font-medium leading-none text-ivory tabular-nums"
          aria-label={label}
        >
          {value}
        </motion.span>
      )}
    </AnimatePresence>
  );
}

export default function Navbar() {
  const { count, openCart } = useCart();
  const { count: wishCount } = useWishlist();
  const { openSearch } = useUI();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => setMenuOpen(false), [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const iconBtn =
    'relative flex h-11 w-11 items-center justify-center text-espresso transition-opacity hover:opacity-60';

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-500 ${
          scrolled ? 'border-line bg-ivory/95 backdrop-blur-sm' : 'border-transparent bg-ivory'
        }`}
      >
        <nav className="container-luxe grid h-[72px] grid-cols-[1fr_auto_1fr] items-center md:h-20" aria-label="Main">
          {/* Left: desktop links / mobile menu button */}
          <div className="flex items-center">
            <button
              type="button"
              className={`${iconBtn} -ml-3 lg:hidden`}
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <Menu size={20} strokeWidth={1.25} />
            </button>
            <ul className="hidden items-center gap-8 lg:flex">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.end}
                    className="link-line pb-1 text-[0.8125rem] font-normal tracking-[0.12em] uppercase"
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <Logo />

          {/* Right: utility icons */}
          <div className="-mr-3 flex items-center justify-end">
            <button type="button" className={iconBtn} onClick={openSearch} aria-label="Search products">
              <Search size={19} strokeWidth={1.25} />
            </button>
            <Link to="/wishlist" className={`${iconBtn} hidden sm:flex`} aria-label={`Wishlist, ${wishCount} saved`}>
              <Heart size={19} strokeWidth={1.25} />
              <CountBadge value={wishCount} label={`${wishCount} saved`} />
            </Link>
            <button type="button" className={iconBtn} onClick={openCart} aria-label={`Shopping bag, ${count} items`}>
              <ShoppingBag size={19} strokeWidth={1.25} />
              <CountBadge value={count} label={`${count} items`} />
            </button>
          </div>
        </nav>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} wishCount={wishCount} />
    </>
  );
}

function MobileMenu({ open, onClose, wishCount }) {
  const ref = useOverlay(open, onClose);
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-menu"
          className="fixed inset-0 z-50 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="absolute inset-0 bg-espresso/30" onClick={onClose} aria-hidden="true" />
          <motion.div
            ref={ref}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="absolute inset-y-0 left-0 flex w-[min(88vw,380px)] flex-col bg-ivory px-6 pb-8 pt-5"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-xl tracking-[0.28em]">ÉLORA</span>
              <button
                type="button"
                onClick={onClose}
                className="-mr-2 flex h-11 w-11 items-center justify-center"
                aria-label="Close menu"
                data-autofocus
              >
                <X size={20} strokeWidth={1.25} />
              </button>
            </div>
            <ul className="mt-12 flex flex-col gap-1">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.12 + i * 0.05, ease: EASE }}
                >
                  <NavLink
                    to={link.to}
                    end={link.end}
                    className={({ isActive }) =>
                      `block py-2.5 font-display text-[2rem] leading-tight ${isActive ? 'italic text-gold-deep' : ''}`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <div className="mt-auto flex flex-col gap-3 border-t border-line pt-6 text-sm">
              <NavLink to="/wishlist" className="flex items-center justify-between">
                <span className="eyebrow">Wishlist</span>
                <span className="tabular-nums text-taupe">{wishCount}</span>
              </NavLink>
              <NavLink to="/client-care" className="eyebrow">
                Client Care
              </NavLink>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
