import Hero from '../components/Hero';
import FeaturedCollections from '../components/FeaturedCollections';
import BestSellers from '../components/BestSellers';
import BrandStory from '../components/BrandStory';
import Campaign from '../components/Campaign';
import Testimonials from '../components/Testimonials';
import Newsletter from '../components/Newsletter';
import { PageTransition } from '../components/Motion';
import { usePageMeta } from '../hooks/usePageMeta';

export default function Home() {
  usePageMeta(null, 'ÉLORA, a fictional fine jewelry house: timeless gold necklaces, earrings, rings and bracelets designed to celebrate every moment.');
  return (
    <PageTransition>
      <Hero />
      <FeaturedCollections />
      <BestSellers />
      <BrandStory />
      <Campaign />
      <Testimonials />
      <Newsletter />
    </PageTransition>
  );
}
