import SmartImage from './SmartImage';
import Button from './Button';
import { Reveal } from './Motion';
import { editorial } from '../data/images';

/** Full-bleed, image-led campaign spread with an offset caption block. */
export default function Campaign() {
  return (
    <section className="relative bg-espresso text-ivory" aria-labelledby="campaign-title">
      <div className="grid lg:grid-cols-12">
        <div className="relative lg:col-span-7">
          <SmartImage
            photo={editorial.campaign}
            alt="Close-up of a woman's neckline with a fine gold necklace catching the light"
            sizes="(min-width: 1024px) 60vw, 100vw"
            width={1800}
            className="aspect-[4/5] sm:aspect-[16/11] lg:aspect-auto lg:h-full lg:min-h-[760px]"
            label="Every piece tells a story"
          />
        </div>
        <div className="flex flex-col justify-between gap-16 px-5 py-16 sm:px-10 md:py-24 lg:col-span-5 lg:px-14 xl:px-20">
          <Reveal>
            <p className="eyebrow text-gold">Campaign · Golden Hour</p>
            <h2 id="campaign-title" className="mt-8 text-headline">
              Every piece <br className="hidden sm:block" />
              tells a <em className="italic text-gold">story.</em>
            </h2>
            <p className="mt-8 max-w-sm text-[1.0625rem] leading-relaxed text-ivory/70">
              Photographed in the last hour of daylight, Golden Hour is a study in warmth: sculptural chains, soft curves
              and gold that seems to hold the sun.
            </p>
            <Button to="/collections/golden-hour" variant="light" className="mt-10">
              Shop the campaign
            </Button>
          </Reveal>
          <Reveal delay={0.15} className="hidden w-1/2 self-end sm:block lg:w-3/5">
            <SmartImage photo={editorial.campaignDetail} alt="A woman wearing layered gold accessories" sizes="25vw" width={800} className="aspect-[3/4]" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
