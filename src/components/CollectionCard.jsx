import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SmartImage from './SmartImage';

export default function CollectionCard({ collection, index, className = '', aspect = 'aspect-[3/4]' }) {
  return (
    <Link to={`/collections/${collection.slug}`} className={`group block ${className}`}>
      <div className="relative overflow-hidden">
        <SmartImage
          photo={collection.image}
          alt={`${collection.name}: ${collection.tagline}`}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={aspect}
          imgClassName="group-hover:scale-[1.06]"
          label={collection.name}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/55 via-espresso/0 to-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-100"
        />
        <span className="eyebrow absolute left-5 top-5 text-ivory/90">{String(index + 1).padStart(2, '0')} / 03</span>
        <div className="absolute inset-x-5 bottom-5 text-ivory">
          <p className="eyebrow text-ivory/80">{collection.tagline}</p>
          <h3 className="mt-2 text-title">{collection.name}</h3>
        </div>
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <p className="max-w-xs text-[0.9375rem] leading-relaxed text-taupe">{collection.description}</p>
        <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line transition-colors duration-500 group-hover:border-espresso group-hover:bg-espresso group-hover:text-ivory">
          <ArrowRight size={15} strokeWidth={1.25} />
          <span className="sr-only">Shop {collection.name}</span>
        </span>
      </div>
    </Link>
  );
}
