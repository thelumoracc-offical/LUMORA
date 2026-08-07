import { useState } from 'react';
import SmartLink from '../SmartLink';
import { useProductsContext } from '../../context/ProductsContext';
import ProductCard from '../ProductCard';
import QuickViewModal from '../QuickViewModal';
import ScrollReveal from '../ScrollReveal';
import RevealText from '../Animation/RevealText';

const FeaturedProducts = () => {
  const { products, loading } = useProductsContext();
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  return (
    <section className="section-padding section-dark">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="label-dark">Collection</span>
            <h2 className="heading-dark mt-4">
              <RevealText type="words">Featured Products</RevealText>
            </h2>
          </div>
          <SmartLink to="/shop" className="btn-secondary magnetic-btn self-center md:self-auto" data-cursor="interactive">View All Products</SmartLink>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {loading && products.length === 0 ? (
            <p className="col-span-2 text-center text-lumora-muted">Loading collection...</p>
          ) : (
            products.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} onQuickView={setQuickViewProduct} dark />
            ))
          )}
        </div>
      </div>

      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </section>
  );
};

export default FeaturedProducts;
