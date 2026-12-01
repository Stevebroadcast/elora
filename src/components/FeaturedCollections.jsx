import { collections } from '../data/collections';
import CollectionCard from './CollectionCard';
import SectionHeading from './SectionHeading';
import { Reveal } from './Motion';

/** Three collections in a staggered, asymmetric row. */
export default function FeaturedCollections() {
  return (
    <section className="container-luxe py-24 md:py-32" aria-labelledby="collections-title">
      <SectionHeading
        id="collections-title"
        eyebrow="The Collections"
        title={
          <>
            Three ways to <em className="italic text-gold-deep">wear</em> the light
          </>
        }
        link={{ to: '/collections', label: 'View all jewelry' }}
      />
      <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 md:mt-20">
        {collections.map((c, i) => (
          <Reveal key={c.slug} delay={i * 0.12} className={i === 1 ? 'lg:mt-24' : i === 2 ? 'sm:col-span-2 lg:col-span-1 lg:mt-10' : ''}>
            <CollectionCard collection={c} index={i} aspect={i === 2 ? 'aspect-[3/4] sm:aspect-[16/9] lg:aspect-[3/4]' : 'aspect-[3/4]'} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
