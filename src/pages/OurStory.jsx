import SmartImage from '../components/SmartImage';
import Button from '../components/Button';
import { PageTransition, Reveal } from '../components/Motion';
import { editorial } from '../data/images';
import { usePageMeta } from '../hooks/usePageMeta';

const steps = [
  { title: 'Sketch', text: 'Every ÉLORA piece starts as a pencil drawing, refined until the line feels inevitable.' },
  { title: 'Model', text: 'Designs are carved in wax and tested on the body, so proportions feel right in real life.' },
  { title: 'Cast & finish', text: 'Each casting is filed, polished and checked by hand before it is approved.' },
  { title: 'Wrap', text: 'Pieces leave the studio in a recycled linen box, ready to be given or kept.' },
];

export default function OurStory() {
  usePageMeta('Our Story', 'The fictional story behind ÉLORA: timeless jewelry designed to celebrate meaningful moments.');
  return (
    <PageTransition>
      <section className="container-luxe pb-20 pt-14 md:pt-20">
        <p className="eyebrow text-taupe">Our Story</p>
        <h1 className="mt-6 max-w-5xl text-display">
          A little brilliance. <em className="italic text-gold-deep">A lasting impression.</em>
        </h1>
        <p className="mt-8 max-w-xl text-xs italic text-taupe">
          ÉLORA is a fictional jewelry house created for a design and frontend portfolio. The story, studio and process below are
          concept writing, not claims about a real company.
        </p>
      </section>

      <Reveal className="container-luxe">
        <SmartImage photo={editorial.portrait} alt="Portrait of a woman wearing a single gold earring" priority sizes="100vw" width={1800} className="aspect-[4/5] sm:aspect-[21/10]" label="Our Story" />
      </Reveal>

      <section className="container-luxe grid gap-12 py-24 md:py-32 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow text-taupe">The idea</p>
          <h2 className="mt-5 text-title">Jewelry for the moments you want to remember.</h2>
        </Reveal>
        <Reveal delay={0.1} className="space-y-6 text-[1.0625rem] leading-relaxed text-cocoa lg:col-span-6 lg:col-start-7">
          <p>
            We imagined ÉLORA as a small studio with a single conviction: that the pieces we treasure most are the ones tied to a
            moment. A graduation, a new city, a promise made quietly. Jewelry should be calm enough to wear every day, and good
            enough to outlive the day it was bought.
          </p>
          <p>
            So the collection is deliberately small. Gold vermeil over recycled silver for everyday pieces, solid gold for the
            Signature line, and lab-grown stones throughout. Shapes are soft, proportions are generous, and nothing is added for
            the sake of decoration.
          </p>
        </Reveal>
      </section>

      <section className="bg-cream py-24 md:py-32">
        <div className="container-luxe">
          <Reveal>
            <p className="eyebrow text-taupe">The process</p>
            <h2 className="mt-5 max-w-2xl text-headline">From a drawing to your hand, in four steps.</h2>
          </Reveal>
          <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.08} className="border-t border-espresso/20 pt-6">
                <span className="font-display text-4xl italic text-gold-deep">{i + 1}</span>
                <h3 className="mt-4 text-xl">{s.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-taupe">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-luxe grid items-center gap-12 py-24 md:py-32 lg:grid-cols-2">
        <Reveal>
          <SmartImage photo={editorial.craft} alt="A set of gold jewelry arranged on a white surface" sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/5]" />
        </Reveal>
        <Reveal delay={0.1} className="lg:pl-12">
          <h2 className="text-headline">
            Made to be <em className="italic text-gold-deep">kept.</em>
          </h2>
          <p className="mt-6 max-w-md text-[1.0625rem] leading-relaxed text-cocoa">
            We would rather you own five pieces you love than fifty you forget. Start with the Essentials, or find the one piece that
            marks your moment.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button to="/collections/the-essentials">Shop The Essentials</Button>
            <Button to="/contact" variant="outline">
              Get in touch
            </Button>
          </div>
        </Reveal>
      </section>
    </PageTransition>
  );
}
