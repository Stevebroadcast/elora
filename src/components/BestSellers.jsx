import { useMemo, useState } from 'react';
import { products, categories } from '../data/products';
import CategoryFilter from './CategoryFilter';
import ProductGrid from './ProductGrid';
import SectionHeading from './SectionHeading';
import Button from './Button';
import { Reveal } from './Motion';

export default function BestSellers() {
  const [category, setCategory] = useState('all');

  const counts = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.id, c.id === 'all' ? products.length : products.filter((p) => p.category === c.id).length])),
    [],
  );

  const visible = useMemo(() => {
    const list = category === 'all' ? products : products.filter((p) => p.category === category);
    return list.slice(0, 8);
  }, [category]);

  return (
    <section className="bg-blush py-24 md:py-32" aria-labelledby="bestsellers-title">
      <div className="container-luxe">
        <SectionHeading
          id="bestsellers-title"
          eyebrow="Most loved"
          title="Best sellers"
          intro="The pieces our clients return to, season after season."
        />
        <Reveal className="mt-10 md:mt-14">
          <CategoryFilter value={category} onChange={setCategory} counts={counts} />
        </Reveal>
        <div className="mt-10 md:mt-14">
          <ProductGrid products={visible} />
        </div>
        <div className="mt-16 flex justify-center">
          <Button to={category === 'all' ? '/collections' : `/collections?category=${category}`} variant="outline">
            Shop all {category === 'all' ? 'jewelry' : categories.find((c) => c.id === category)?.label.toLowerCase()}
          </Button>
        </div>
      </div>
    </section>
  );
}
