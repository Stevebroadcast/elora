import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Button from './Button';
import SmartImage from './SmartImage';
import { EASE } from './Motion';
import { editorial } from '../data/images';
import { getProduct } from '../data/products';
import { formatPrice } from '../utils/format';

const featured = getProduct('aurelia-chain-necklace');

// The first visit waits for the brand loader to lift; later visits animate straight away.
let introPlayed = false;

export default function Hero() {
  const [offset] = useState(() => (introPlayed ? -0.7 : 0));
  useEffect(() => {
    introPlayed = true;
  }, []);
  const rise = (delay) => ({
    initial: { opacity: 0, y: 36 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.1, delay: delay + offset, ease: EASE },
  });
  const d = (delay) => delay + offset;

  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-title">
      <div className="container-luxe grid items-end gap-12 pb-20 pt-10 md:pt-14 lg:grid-cols-12 lg:gap-8 lg:pb-28">
        {/* Copy */}
        <div className="relative z-10 lg:col-span-6 lg:pb-16">
          <motion.p {...rise(0.9)} className="eyebrow flex items-center gap-4 text-taupe">
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            The 2026 Collection
          </motion.p>
          <h1 id="hero-title" className="mt-8 text-display text-espresso lg:-mr-40">
            <motion.span {...rise(1.0)} className="block">Jewelry that</motion.span>
            <motion.span {...rise(1.1)} className="block">
              speaks <em className="font-normal italic text-gold-deep">without</em>
            </motion.span>
            <motion.span {...rise(1.2)} className="block">words.</motion.span>
          </h1>
          <motion.p {...rise(1.35)} className="mt-8 max-w-md text-lg leading-relaxed text-cocoa">
            Discover timeless pieces designed to celebrate every moment.
          </motion.p>
          <motion.div {...rise(1.5)} className="mt-10 flex flex-wrap gap-4">
            <Button to="/collections">Explore Collection</Button>
            <Button to="/our-story" variant="outline">
              Discover Our Story
            </Button>
          </motion.div>
        </div>

        {/* Imagery */}
        <div className="relative lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, delay: d(0.8), ease: EASE }}
            className="relative ml-auto w-full sm:w-[86%]"
          >
            <SmartImage
              photo={editorial.hero}
              alt="A woman in a white shirt wearing a fine gold necklace in soft natural light"
              priority
              width={1600}
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="aspect-[4/5]"
              label="Campaign 2026"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: d(1.4), ease: EASE }}
            className="absolute -bottom-10 left-0 hidden w-[38%] border-[10px] border-ivory sm:block"
          >
            <SmartImage
              photo={editorial.heroDetail}
              alt="Close-up of layered gold necklace and earrings"
              sizes="20vw"
              width={800}
              className="aspect-[3/4]"
            />
          </motion.div>

          {featured && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: d(1.9) }}
              className="absolute right-4 top-4 sm:right-6 sm:top-6"
            >
              <Link
                to={`/product/${featured.id}`}
                className="group flex items-center gap-3 bg-ivory/90 px-4 py-3 text-sm backdrop-blur-sm transition-colors hover:bg-ivory"
              >
                <span className="flex flex-col leading-tight">
                  <span className="eyebrow text-[0.625rem] text-taupe">Wearing</span>
                  <span className="font-display text-base">{featured.name}</span>
                </span>
                <span className="tabular-nums text-taupe">{formatPrice(featured.price)}</span>
                <ArrowUpRight size={15} strokeWidth={1.25} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
