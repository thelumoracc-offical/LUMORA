import { useState, useMemo } from 'react';
import { HiOutlineSearch } from 'react-icons/hi';
import { useProductsContext } from '../context/ProductsContext';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import ScrollReveal from '../components/ScrollReveal';

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
];

const Shop = () => {
  const { products, loading, loadError, reload } = useProductsContext();
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return result;
  }, [products, search, sortBy]);

  if (loading && products.length === 0) {
    return (
      <div className="pt-32 pb-20 text-center text-lumora-muted">Loading products...</div>
    );
  }

  return (
    <div className="pt-28 sm:pt-32 md:pt-36 pb-16 sm:pb-20 w-full max-w-full overflow-x-clip" data-nav-bg-gradient="#14100D,#1C1612,#14100D">
      <div className="page-container">
        <ScrollReveal className="text-center mb-12">
          <span className="label-dark">Shop</span>
          <h1 className="heading-lg mt-4">Our Collection</h1>
          <p className="text-body-dark mt-4 max-w-xl mx-auto">
            Discover handcrafted wooden lamps that bring warmth and elegance to every corner of your home.
          </p>
        </ScrollReveal>

        <div className="flex flex-col sm:flex-row gap-4 mb-8 max-w-3xl mx-auto">
          <div className="relative flex-1">
            <HiOutlineSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-lumora-muted" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field-round pl-12"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input-field-round px-6"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-lumora-dark-card">{opt.label}</option>
            ))}
          </select>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 space-y-4">
            <p className="text-lumora-muted">
              {products.length === 0 || loadError
                ? 'Products could not load. Please check your connection and try again.'
                : 'No products found matching your criteria.'}
            </p>
            {(products.length === 0 || loadError) && (
              <button type="button" onClick={reload} className="btn-secondary">
                Retry
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 w-full max-w-4xl mx-auto min-w-0">
            {filteredProducts.map((product, i) => (
              <div key={product.id} className="w-full">
                <ProductCard
                  product={product}
                  index={i}
                  onQuickView={setQuickViewProduct}
                  dark
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};

export default Shop;
