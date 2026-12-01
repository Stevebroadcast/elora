import SmartImage from './SmartImage';
import Button from './Button';
import { Reveal } from './Motion';
import { editorial } from '../data/images';

const pillars = [
  { title: 'Considered materials', text: 'Recycled sterling silver and gold vermeil, chosen to last.' },
  { title: 'Finished by hand', text: 'Every edge is polished and every clasp checked by eye.' },
  { title: 'Made to be kept', text: 'Designs that sit outside of trends and age beautifully.' },
];

export default function BrandStory() {
  return (
    <section className="container-luxe py-24 md:py-36" aria-labelledby="story-title">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="relative lg:col-span-6 lg:col-start-1">
          <SmartImage
            photo={editorial.story}
            alt="A woman lying on a couch, her hand adorned with stacked gold rings"
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="aspect-[4/5] w-full sm:w-[82%]"
            label="Made to be treasured"
          />
          <div className="absolute -right-2 bottom-10 hidden w-[42%] border-[10px] border-ivory sm:block lg:-right-6">
            <SmartImage photo={editorial.storyDetail} alt="Gold jewelry resting on creased ivory silk" sizes="20vw" width={700} className="aspect-square" />
          </div>
        </Reveal>

        <div className="lg:col-span-5 lg:col-start-8">
          <Reveal>
            <p className="eyebrow text-taupe">Our philosophy</p>
            <h2 id="story-title" className="mt-6 text-headline">
              Made to be <em className="italic text-gold-deep">treasured.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 text-[1.0625rem] leading-relaxed text-cocoa">
              ÉLORA was imagined around a simple idea: the jewelry we keep longest is the jewelry that marks a moment. A
              first job, a promise, a quiet Sunday. We design pieces that are calm enough to wear every day and meaningful
              enough to pass on.
            </p>
            <p className="mt-5 text-[1.0625rem] leading-relaxed text-taupe">
              Each design begins as a drawing and is refined in wax and metal until nothing feels unnecessary.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <dl className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {pillars.map((p) => (
                <div key={p.title}>
                  <dt className="font-display text-lg">{p.title}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-taupe">{p.text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-xs italic text-taupe/80">
              ÉLORA is a fictional brand. Its story and craftsmanship details are concept writing, not verified claims.
            </p>
            <Button to="/our-story" variant="outline" className="mt-8">
              Read our story
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
