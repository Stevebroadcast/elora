/**
 * All photography is from Pexels (https://www.pexels.com) and used under the
 * Pexels License: free to use, no attribution required. Each photo is
 * referenced by its Pexels ID so it is easy to swap or audit.
 */
const BASE = 'https://images.pexels.com/photos';

export const pexels = (id, width = 1200) =>
  `${BASE}/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;

export const pexelsSrcSet = (id, widths = [480, 800, 1200, 1800]) =>
  widths.map((w) => `${pexels(id, w)} ${w}w`).join(', ');

export const pexelsPage = (id) => `https://www.pexels.com/photo/${id}/`;

/* Editorial / campaign imagery */
export const editorial = {
  hero: 8891277, // woman in white shirt wearing gold necklace
  heroDetail: 12636308, // woman wearing gold necklace and earrings
  story: 13168985, // woman showing gold rings, lying on couch
  storyDetail: 6624862, // jewelry on creased textile
  campaign: 9509032, // close-up of a woman with a gold necklace
  campaignDetail: 3221176, // woman wearing gold accessories
  essentials: 17261921, // close-up of rings
  goldenHour: 15856321, // golden necklaces on woman
  signature: 28347072, // gold jewelry display on velvet stand
  craft: 29502314, // gold jewelry set on white background
  portrait: 7615245, // portrait of a woman with a gold earring
};
