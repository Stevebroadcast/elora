import { useState } from 'react';
import { pexels, pexelsSrcSet } from '../data/images';

/**
 * Pexels image with a calm loading state (soft cream shimmer, then a slow
 * fade-in) and a graceful fallback panel if the photo cannot be loaded.
 * The wrapper owns the aspect ratio so layouts never jump.
 */
export default function SmartImage({
  photo,
  alt,
  sizes = '(min-width: 1024px) 33vw, 100vw',
  className = '',
  imgClassName = '',
  priority = false,
  width = 1200,
  label,
}) {
  const [state, setState] = useState('loading');

  return (
    <div className={`relative overflow-hidden bg-cream ${className}`}>
      {state === 'loading' && <div aria-hidden="true" className="absolute inset-0 animate-shimmer bg-sand/60" />}
      {state === 'error' ? (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-cream to-sand text-gold-deep"
        >
          <span className="font-display text-5xl italic leading-none opacity-70">É</span>
          {label && <span className="eyebrow text-taupe">{label}</span>}
        </div>
      ) : (
        <img
          src={pexels(photo, width)}
          srcSet={pexelsSrcSet(photo)}
          sizes={sizes}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchpriority={priority ? 'high' : undefined}
          decoding="async"
          onLoad={() => setState('loaded')}
          onError={() => setState('error')}
          className={`h-full w-full object-cover transition-[opacity,transform] duration-[1200ms] ease-[var(--ease-luxe)] ${
            state === 'loaded' ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}
