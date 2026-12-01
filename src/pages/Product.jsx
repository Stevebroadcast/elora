import { useParams } from 'react-router-dom';
import { getProduct, getRelatedProducts, categoryLabel } from '../data/products';
import ProductDetails from '../components/ProductDetails';
import ProductGrid from '../components/ProductGrid';
import SectionHeading from '../components/SectionHeading';
import { PageTransition } from '../components/Motion';
import { usePageMeta } from '../hooks/usePageMeta';
import NotFound from './NotFound';

export default function Product() {
  const { id } = useParams();
  const product = getProduct(id);
  usePageMeta(product ? `${product.name} · ${categoryLabel(product.category)}` : 'Piece not found', product?.short);

  if (!product) return <NotFound message="We couldn't find that piece. It may have been renamed or retired from the collection." />;

  const related = getRelatedProducts(product, 4);

  return (
    <PageTransition>
      <section className="container-luxe pb-24 pt-8 md:pt-12">
        <ProductDetails key={product.id} product={product} />
      </section>
      {related.length > 0 && (
        <section className="border-t border-line bg-blush py-24 md:py-28" aria-labelledby="related-title">
          <div className="container-luxe">
            <SectionHeading id="related-title" eyebrow="Complete the look" title="You may also love" link={{ to: '/collections', label: 'Shop all' }} />
            <div className="mt-12">
              <ProductGrid products={related} />
            </div>
          </div>
        </section>
      )}
    </PageTransition>
  );
}
