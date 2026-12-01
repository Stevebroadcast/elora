import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Logo } from './Navbar';

const shop = [
  { to: '/collections', label: 'All Jewelry' },
  { to: '/collections?category=necklaces', label: 'Necklaces' },
  { to: '/collections?category=earrings', label: 'Earrings' },
  { to: '/collections?category=rings', label: 'Rings' },
  { to: '/collections?category=bracelets', label: 'Bracelets' },
  { to: '/new-arrivals', label: 'New Arrivals' },
];

const care = [
  { to: '/client-care#shipping', label: 'Shipping' },
  { to: '/client-care#returns', label: 'Returns' },
  { to: '/client-care#sizing', label: 'Size Guide' },
  { to: '/client-care#jewelry-care', label: 'Jewelry Care' },
  { to: '/contact', label: 'Contact Us' },
  { to: '/wishlist', label: 'Wishlist' },
];

const social = [
  { href: 'https://www.instagram.com/', label: 'Instagram' },
  { href: 'https://www.pinterest.com/', label: 'Pinterest' },
  { href: 'https://www.tiktok.com/', label: 'TikTok' },
];

function Column({ title, children }) {
  return (
    <div>
      <h2 className="eyebrow mb-5 font-sans text-ivory/50">{title}</h2>
      <ul className="flex flex-col gap-2.5 text-[0.9375rem]">{children}</ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-espresso text-ivory">
      <div className="container-luxe pb-10 pt-20 md:pt-28">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_2fr]">
          <div className="max-w-sm">
            <Logo className="text-ivory" />
            <p className="mt-6 text-[0.9375rem] leading-relaxed text-ivory/70">
              Timeless jewelry designed to celebrate meaningful moments. Fine gold, honest materials and quiet
              craftsmanship, made to be worn and treasured.
            </p>
            <Link
              to="/#newsletter"
              className="group mt-8 inline-flex items-center gap-3 border-b border-ivory/30 pb-2 eyebrow transition-colors hover:border-gold"
            >
              Join the newsletter
              <ArrowRight size={14} strokeWidth={1.25} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <Column title="Shop">
              {shop.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="link-line text-ivory/85 hover:text-ivory">
                    {l.label}
                  </Link>
                </li>
              ))}
            </Column>
            <Column title="Client Care">
              {care.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="link-line text-ivory/85 hover:text-ivory">
                    {l.label}
                  </Link>
                </li>
              ))}
            </Column>
            <Column title="Follow">
              {social.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="link-line text-ivory/85 hover:text-ivory">
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-1 text-xs leading-relaxed text-ivory/45">
                Links open each platform's home page. ÉLORA has no real social accounts.
              </li>
            </Column>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="mt-20 select-none font-display text-[clamp(4.5rem,19vw,17rem)] leading-[0.8] tracking-[0.06em] text-ivory/[0.07]"
        >
          ÉLORA
        </p>

        <div className="mt-8 flex flex-col gap-4 border-t border-ivory/15 pt-8 text-xs text-ivory/55 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} ÉLORA. A fictional brand created as a design and frontend portfolio concept.</p>
          <p>
            Photography via{' '}
            <a href="https://www.pexels.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ivory">
              Pexels
            </a>
            . No real products are sold.
          </p>
        </div>
      </div>
    </footer>
  );
}
