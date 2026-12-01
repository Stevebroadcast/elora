import { useEffect } from 'react';

const SUFFIX = 'ÉLORA Fine Jewelry';

/** Sets document title and meta description for SEO-friendly pages. */
export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | ${SUFFIX}` : `${SUFFIX} | A little brilliance. A lasting impression.`;
    if (description) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', 'description');
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', description);
    }
  }, [title, description]);
}
