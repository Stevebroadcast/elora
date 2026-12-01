import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { EASE, Reveal } from './Motion';

/* Illustrative copy written for this concept. These are not real customer reviews. */
const samples = [
  {
    quote: 'The Lune hoops have not left my ears since they arrived. Light enough for every day, and they still feel special.',
    name: 'Sample client A.',
    piece: 'Lune Hoop Earrings',
  },
  {
    quote: 'I wanted a ring that marked a new chapter without shouting about it. Nuit Bleue does exactly that.',
    name: 'Sample client B.',
    piece: 'Nuit Bleue Ring',
  },
  {
    quote: 'Beautifully wrapped, and the chain has a softness I have not found anywhere else. It already feels like an heirloom.',
    name: 'Sample client C.',
    piece: 'Aurelia Chain Necklace',
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = samples[index];
  const go = (dir) => setIndex((i) => (i + dir + samples.length) % samples.length);

  return (
    <section className="bg-cream py-24 md:py-32" aria-labelledby="testimonials-title" aria-roledescription="carousel">
      <div className="container-luxe">
        <Reveal className="mx-auto max-w-4xl text-center">
          <h2 id="testimonials-title" className="eyebrow font-sans text-taupe">
            Words from wearers
          </h2>
          <p className="mt-3 text-xs text-taupe/80">Sample testimonials written for this concept, not real customer reviews.</p>

          <div className="relative mt-12 min-h-[15rem] sm:min-h-[12rem]" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.figure
                key={index}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                <span aria-hidden="true" className="block font-display text-6xl leading-none text-gold">
                  “
                </span>
                <blockquote className="mt-2 font-display text-[clamp(1.5rem,3vw,2.375rem)] leading-[1.25] text-espresso">
                  {current.quote}
                </blockquote>
                <figcaption className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm">
                  <span className="font-normal">{current.name}</span>
                  <span aria-hidden="true" className="h-px w-6 bg-gold" />
                  <span className="text-taupe">{current.piece}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-12 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => go(-1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition-colors hover:border-espresso"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={16} strokeWidth={1.25} />
            </button>
            <div className="flex gap-2">
              {samples.map((s, i) => (
                <button
                  key={s.piece}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show testimonial ${i + 1} of ${samples.length}`}
                  aria-current={i === index}
                  className="flex h-6 items-center"
                >
                  <span className={`block h-px transition-all duration-500 ${i === index ? 'w-10 bg-espresso' : 'w-5 bg-taupe/40'}`} />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition-colors hover:border-espresso"
              aria-label="Next testimonial"
            >
              <ChevronRight size={16} strokeWidth={1.25} />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
