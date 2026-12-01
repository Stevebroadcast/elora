/**
 * Central product catalogue. Add, edit or remove products here; every page
 * (grid, filters, search, product details, cart) reads from this list.
 *
 * Prices are in EUR. `images` are Pexels photo IDs (see ./images.js).
 * `options` describe selectable variants; the first value is the default.
 */

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'necklaces', label: 'Necklaces' },
  { id: 'earrings', label: 'Earrings' },
  { id: 'rings', label: 'Rings' },
  { id: 'bracelets', label: 'Bracelets' },
];

const FINISH = { name: 'Finish', values: ['18k Yellow Gold Vermeil', '18k Rose Gold Vermeil'] };
const RING_SIZE = { name: 'Size', values: ['48', '50', '52', '54', '56', '58'] };
const CHAIN = { name: 'Length', values: ['40 cm', '45 cm', '50 cm'] };
const WRIST = { name: 'Wrist', values: ['Small · 16 cm', 'Medium · 17.5 cm', 'Large · 19 cm'] };

export const products = [
  {
    id: 'aurelia-chain-necklace',
    name: 'Aurelia Chain Necklace',
    category: 'necklaces',
    collection: 'golden-hour',
    price: 185,
    badge: 'Best Seller',
    images: [12194265, 12194386],
    short: 'A fluid paperclip chain with a softly brushed finish.',
    description:
      'Aurelia is the chain we reach for first. Elongated links are polished on the edges and brushed across the face, so the necklace reads as quietly luminous rather than bright. Wear it alone or as the foundation of a layered look.',
    details: ['18k gold vermeil on recycled sterling silver', 'Link width 4 mm', 'Lobster clasp with extender ring', 'Hypoallergenic, nickel-free'],
    options: [CHAIN, FINISH],
  },
  {
    id: 'soleil-pendant',
    name: 'Soleil Pendant',
    category: 'necklaces',
    collection: 'the-signature',
    price: 220,
    badge: 'New',
    images: [7407595, 6624862],
    short: 'A sculpted pendant set with a single faceted stone.',
    description:
      'A small sun, held in a hand-finished bezel. Soleil sits just below the collarbone on a fine trace chain and catches light from every angle without ever feeling ornamental.',
    details: ['18k gold vermeil on recycled sterling silver', 'Pendant 12 × 9 mm', 'Lab-grown white sapphire accents', 'Adjustable 40–45 cm chain'],
    options: [FINISH],
  },
  {
    id: 'perle-lariat',
    name: 'Perle Lariat',
    category: 'necklaces',
    collection: 'golden-hour',
    price: 245,
    images: [23495721, 15856321],
    short: 'Freshwater pearls threaded on a fine gold lariat.',
    description:
      'An open lariat that falls into a soft Y. Freshwater pearls, each slightly irregular, are spaced along a whisper-thin chain so the piece moves with you.',
    details: ['18k gold vermeil on recycled sterling silver', 'Freshwater pearls 4–5 mm', 'Total drop 9 cm', 'Each pearl is unique in shape'],
    options: [CHAIN],
  },
  {
    id: 'lune-hoop-earrings',
    name: 'Lune Hoop Earrings',
    category: 'earrings',
    collection: 'the-essentials',
    price: 135,
    badge: 'Best Seller',
    images: [3266700, 7615245],
    short: 'Weighty, rounded hoops with a hidden latch-back.',
    description:
      'Lune are solid enough to feel substantial and light enough to forget you are wearing them. The tube is gently domed so it reflects a single line of light around the curve.',
    details: ['18k gold vermeil on recycled sterling silver', 'Diameter 22 mm, tube 3 mm', 'Hinged latch-back closure', 'Sold as a pair'],
    options: [FINISH],
  },
  {
    id: 'etoile-drop-earrings',
    name: 'Étoile Drop Earrings',
    category: 'earrings',
    collection: 'the-signature',
    price: 195,
    badge: 'New',
    images: [20943477, 12636308],
    short: 'Pavé-set drops that move with every turn.',
    description:
      'Étoile pairs a small stud with a pavé drop that swings freely beneath it. Day to evening, they bring brightness to the face without overwhelming it.',
    details: ['18k gold vermeil on recycled sterling silver', 'Lab-grown white sapphires, pavé set', 'Drop length 26 mm', 'Butterfly backs, sold as a pair'],
    options: [FINISH],
  },
  {
    id: 'mira-huggie-earrings',
    name: 'Mira Huggie Earrings',
    category: 'earrings',
    collection: 'the-essentials',
    price: 95,
    badge: 'New',
    images: [14825057, 3221176],
    short: 'Small, close-fitting huggies for everyday wear.',
    description:
      'Mira hug the lobe closely and stay put from morning to night. A clean, modern shape that works as a single pair or stacked through multiple piercings.',
    details: ['18k gold vermeil on recycled sterling silver', 'Inner diameter 9 mm', 'Click-in hinge closure', 'Sold as a pair'],
    options: [FINISH],
  },
  {
    id: 'maison-signet-ring',
    name: 'Maison Signet Ring',
    category: 'rings',
    collection: 'the-essentials',
    price: 165,
    images: [12320902, 16689780],
    short: 'A softened oval signet, ready for engraving.',
    description:
      'Our take on the classic signet: a lower, rounder table that sits comfortably on any finger. Leave it polished or treat it as a blank page for initials.',
    details: ['18k gold vermeil on recycled sterling silver', 'Face 11 × 9 mm', 'Comfort-fit inner band', 'Engraving available on request (demo)'],
    options: [RING_SIZE, FINISH],
  },
  {
    id: 'nuit-bleue-ring',
    name: 'Nuit Bleue Ring',
    category: 'rings',
    collection: 'the-signature',
    price: 390,
    badge: 'Limited',
    images: [14058109, 13168985],
    short: 'A deep blue sapphire framed by small white stones.',
    description:
      'Nuit Bleue is built around a single deep blue stone, held low in a hand-pierced gallery and flanked by small white accents. Our most collected Signature piece.',
    details: ['Solid 14k yellow gold', 'Lab-grown blue sapphire, oval 7 × 5 mm', 'Lab-grown white sapphire accents', 'Made to order in 3–4 weeks (fictional lead time)'],
    options: [RING_SIZE],
  },
  {
    id: 'solenne-solitaire-ring',
    name: 'Solenne Solitaire Ring',
    category: 'rings',
    collection: 'the-signature',
    price: 450,
    images: [998521, 2219195],
    short: 'A four-claw solitaire on a slender band.',
    description:
      'Clean lines, a raised four-claw setting and a fine knife-edge band. Solenne lets a single stone do all the talking.',
    details: ['Solid 14k yellow gold', 'Lab-grown diamond, 0.5 ct round brilliant', 'Band width 1.8 mm', 'Presented in an ÉLORA linen box'],
    options: [RING_SIZE],
  },
  {
    id: 'riviera-tennis-bracelet',
    name: 'Riviera Tennis Bracelet',
    category: 'bracelets',
    collection: 'the-signature',
    price: 320,
    badge: 'Best Seller',
    images: [12194325, 28347072],
    short: 'A continuous line of hand-set stones.',
    description:
      'Riviera is a single, unbroken line of light around the wrist. Each stone is individually set so the bracelet drapes like fabric.',
    details: ['18k gold vermeil on recycled sterling silver', 'Lab-grown white sapphires, 2.5 mm', 'Box clasp with safety catch', 'Hypoallergenic, nickel-free'],
    options: [WRIST],
  },
  {
    id: 'cleo-chain-bracelet',
    name: 'Cléo Chain Bracelet',
    category: 'bracelets',
    collection: 'golden-hour',
    price: 150,
    images: [12124662, 29502314],
    short: 'A rounded curb chain with a toggle clasp.',
    description:
      'Generous, rounded curb links and a sculpted toggle make Cléo the statement chain for the wrist. Beautiful alone, or stacked with the Arc Cuff.',
    details: ['18k gold vermeil on recycled sterling silver', 'Link width 6 mm', 'Toggle clasp', 'Length 18 cm'],
    options: [FINISH],
  },
  {
    id: 'arc-cuff-bracelet',
    name: 'Arc Cuff Bracelet',
    category: 'bracelets',
    collection: 'the-essentials',
    price: 175,
    badge: 'New',
    images: [12194316, 17261921],
    short: 'An open cuff with a gently tapered profile.',
    description:
      'Arc is shaped by hand to follow the wrist, thicker at the front and tapering towards the opening. Slightly flexible so it can be adjusted to fit.',
    details: ['18k gold vermeil on recycled sterling silver', 'Width 5 mm at front', 'Adjustable open fit', 'Polished finish'],
    options: [WRIST, FINISH],
  },
];

export const getProduct = (id) => products.find((p) => p.id === id);

export const getRelatedProducts = (product, count = 4) => {
  const sameCategory = products.filter((p) => p.category === product.category && p.id !== product.id);
  const sameCollection = products.filter(
    (p) => p.collection === product.collection && p.id !== product.id && p.category !== product.category,
  );
  return [...sameCategory, ...sameCollection].slice(0, count);
};

export const categoryLabel = (id) => categories.find((c) => c.id === id)?.label ?? id;

export const searchProducts = (query) => {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products.filter((p) =>
    [p.name, p.category, categoryLabel(p.category), p.short, p.collection.replace(/-/g, ' ')]
      .join(' ')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .includes(q.normalize('NFD').replace(/[̀-ͯ]/g, '')),
  );
};

export const FREE_SHIPPING_THRESHOLD = 150;
export const STANDARD_SHIPPING = 9.5;
export const EXPRESS_SHIPPING = 18;
