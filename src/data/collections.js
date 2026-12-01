import { editorial } from './images';

export const collections = [
  {
    slug: 'the-essentials',
    name: 'The Essentials',
    tagline: 'Everyday jewelry',
    description:
      'Fine, light pieces made to be worn every day and layered without a second thought.',
    image: editorial.essentials,
  },
  {
    slug: 'golden-hour',
    name: 'Golden Hour',
    tagline: 'Gold statement pieces',
    description:
      'Warm, sculptural gold that catches the late light. Pieces meant to be noticed.',
    image: editorial.goldenHour,
  },
  {
    slug: 'the-signature',
    name: 'The Signature Collection',
    tagline: 'Distinctive premium designs',
    description:
      'Our most considered designs, set with stones and finished entirely by hand.',
    image: editorial.signature,
  },
];

export const getCollection = (slug) => collections.find((c) => c.slug === slug);
