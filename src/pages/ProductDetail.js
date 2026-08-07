import { useEffect, useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';
import { HiOutlineMinus, HiOutlinePlus, HiOutlineHeart, HiHeart } from 'react-icons/hi';
import { useProductsContext } from '../context/ProductsContext';
import { useCartStock } from '../hooks/useCartStock';
import ProductPrice from '../components/ProductPrice';
import { flushScrollToTop } from '../utils/scrollLock';
import ScrollReveal from '../components/ScrollReveal';
import RevealText from '../components/Animation/RevealText';
import StockNotice from '../components/StockNotice';
import ProductImageCarousel from '../components/ProductImageCarousel';
import ProductCard from '../components/ProductCard';
import SmartLink from '../components/SmartLink';

function stockLabel(stock, soldOut, pending) {
  if (pending) {
    return {
      text: 'Checking availability…',
      className: 'bg-lumora-cream/10 text-lumora-muted',
      dot: 'bg-lumora-muted animate-pulse',
    };
  }
  if (soldOut) return { text: 'Sold Out', className: 'bg-red-900/30 text-red-400', dot: 'bg-red-500' };
  if (stock <= 5) {
    return {
      text: `Only ${stock} left in stock — order soon`,
      className: 'bg-amber-900/30 text-amber-300',
      dot: 'bg-amber-400',
    };
  }
  return {
    text: 'In Stock',
    className: 'bg-green-900/30 text-green-400',
    dot: 'bg-green-500',
  };
}

const ProductDetail = () => {
  const { slug } = useParams();
  const { products, getProductBySlug, loading, stockSynced } = useProductsContext();
  const product = getProductBySlug(slug);
  const productId = product?.id;
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isWishlisted, notice, isSoldOut, getStock } = useCartStock();
  const liveStock = product ? getStock(product.id) : 0;
  const [quantity, setQuantity] = useState(1);
  const [stockHint, setStockHint] = useState('');

  const relatedProducts = useMemo(
    () => products.filter((p) => p.slug !== slug),
    [products, slug]
  );

  useEffect(() => {
    flushScrollToTop();
  }, [slug]);

  useEffect(() => {
    if (!productId || liveStock <= 0) return;
    setQuantity((q) => Math.min(q, liveStock));
  }, [productId, liveStock]);

  if (loading) {
    return (
      <div className="pt-32 pb-20 text-center text-lumora-muted">Loading product...</div>
    );
  }

  if (!product) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h1 className="heading-md">Product not found</h1>
        <SmartLink to="/shop" className="btn-primary mt-6 inline-flex">Back to Shop</SmartLink>
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const stockPending = !stockSynced;
  const soldOut = stockSynced && liveStock <= 0;
  const stock = stockLabel(liveStock, soldOut, stockPending);

  const handleIncreaseQty = () => {
    if (soldOut) {
      setStockHint('Sold Out');
      return;
    }
    if (quantity >= liveStock) {
      setStockHint(`Only ${liveStock} in stock`);
      return;
    }
    setStockHint('');
    setQuantity((q) => q + 1);
  };

  const handleDecreaseQty = () => {
    setStockHint('');
    setQuantity((q) => Math.max(1, q - 1));
  };

  const handleBuyNow = () => {
    if (stockPending || soldOut || getStock(product.id) <= 0) return;
    addToCart(product, quantity);
    navigate('/checkout');
    flushScrollToTop();
  };

  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-20 w-full max-w-full overflow-x-clip" data-nav-bg-gradient="#14100D,#1C1612,#14100D">
      <div className="page-container">
        <ScrollReveal>
          <nav className="text-xs sm:text-sm text-lumora-muted mb-6 sm:mb-8 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-center px-1">
            <SmartLink to="/" className="hover:text-lumora-gold transition-colors">Home</SmartLink>
            <span className="text-lumora-muted/60">/</span>
            <SmartLink to="/shop" className="hover:text-lumora-gold transition-colors">Shop</SmartLink>
            <span className="text-lumora-muted/60">/</span>
            <span className="text-lumora-cream break-words">{product.title}</span>
          </nav>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start w-full min-w-0">
          <ScrollReveal direction="up" className="w-full min-w-0">
            <ProductImageCarousel images={product.images} alt={product.title} intervalMs={5000} />
          </ScrollReveal>

          <ScrollReveal direction="up" className="w-full min-w-0">
            <div className="card-dark p-5 sm:p-8 md:p-10 w-full min-w-0 text-center lg:text-left">
              <div className="flex items-center gap-1 mb-3 justify-center lg:justify-start">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-lumora-gold' : 'text-lumora-cream/20'}`}
                  />
                ))}
                <span className="text-sm text-lumora-muted ml-2">
                  {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>

              <h1 className="heading-lg max-w-full">
                <RevealText type="words">{product.title}</RevealText>
              </h1>
              <ProductPrice product={product} size="lg" className="mt-4 flex flex-col items-center lg:items-start" showLabels />

              {product.shortDescription && (
                <p className="text-body-dark mt-4 text-sm sm:text-base">{product.shortDescription}</p>
              )}

              <div className={`mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm mx-auto lg:mx-0 ${stock.className}`}>
                <span className={`w-2 h-2 rounded-full ${stock.dot}`} />
                {stock.text}
              </div>

              <div className="flex flex-col sm:flex-row items-center lg:items-start gap-4 mt-8">
                <span className="text-sm font-medium text-lumora-cream">Quantity</span>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3 border border-lumora-cream/15 rounded-full px-2 bg-lumora-dark-surface/50">
                    <button
                      type="button"
                      onClick={handleDecreaseQty}
                      className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-lumora-cream/10 transition-colors magnetic-btn text-lumora-cream"
                      data-cursor="interactive"
                    >
                      <HiOutlineMinus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center text-lumora-cream">{quantity}</span>
                    <button
                      type="button"
                      onClick={handleIncreaseQty}
                      disabled={soldOut || quantity >= liveStock}
                      className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-lumora-cream/10 transition-colors disabled:opacity-40 magnetic-btn text-lumora-cream"
                      data-cursor="interactive"
                    >
                      <HiOutlinePlus className="w-4 h-4" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    className="w-12 h-12 rounded-full border border-lumora-cream/15 flex items-center justify-center hover:shadow-glow transition-all magnetic-btn bg-lumora-dark-surface/50"
                    data-cursor="interactive"
                  >
                    {wishlisted ? (
                      <HiHeart className="w-5 h-5 text-red-400" />
                    ) : (
                      <HiOutlineHeart className="w-5 h-5 text-lumora-cream" />
                    )}
                  </button>
                </div>
              </div>
              {(stockHint || notice?.id === product.id) && (
                <StockNotice
                  notice={
                    stockHint
                      ? { message: stockHint, type: stockHint === 'Sold Out' ? 'error' : 'warning' }
                      : notice
                  }
                  className="mt-2"
                />
              )}

              <div className="flex flex-col sm:flex-row gap-4 mt-8 items-center sm:items-stretch btn-row-mobile">
                <button
                  type="button"
                  onClick={() => addToCart(product, quantity)}
                  className="btn-primary flex-1 magnetic-btn"
                  disabled={stockPending || soldOut}
                  data-cursor="interactive"
                >
                  {stockPending ? 'Checking…' : soldOut ? 'Sold Out' : 'Add to Cart'}
                </button>
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="btn-secondary flex-1 magnetic-btn"
                  disabled={stockPending || soldOut}
                  data-cursor="interactive"
                >
                  Buy Now
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal className="mt-12 sm:mt-16 w-full min-w-0">
          <div className="card-dark p-5 sm:p-8 md:p-12 lg:p-14 w-full min-w-0 text-left space-y-8 sm:space-y-10">
            <section>
              <h2 className="font-serif text-xl sm:text-2xl md:text-3xl text-lumora-cream mb-4">About this product</h2>
              <p className="text-body-dark text-sm sm:text-base md:text-lg leading-relaxed">{product.description}</p>
            </section>

            {product.size?.length > 0 && (
              <section>
                <h3 className="font-serif text-xl text-lumora-cream mb-3">Size</h3>
                <ul className="text-body-dark space-y-2 list-disc pl-5">
                  {product.size.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {product.features?.length > 0 && (
              <section>
                <h3 className="font-serif text-xl text-lumora-cream mb-3">Features</h3>
                <ul className="text-body-dark space-y-2 list-disc pl-5">
                  {product.features.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {product.careInstructions?.length > 0 && (
              <section>
                <h3 className="font-serif text-xl text-lumora-cream mb-3">Care Instructions</h3>
                <ul className="text-body-dark space-y-2 list-disc pl-5">
                  {product.careInstructions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {product.delivery && (
              <section>
                <h3 className="font-serif text-xl text-lumora-cream mb-3">Delivery</h3>
                <p className="text-body-dark leading-relaxed">{product.delivery}</p>
              </section>
            )}

            {product.disclaimer && (
              <section className="pt-2 border-t border-lumora-cream/10">
                <h3 className="font-serif text-lg text-lumora-muted mb-3">Disclaimer</h3>
                <p className="text-sm text-lumora-muted leading-relaxed">{product.disclaimer}</p>
              </section>
            )}
          </div>
        </ScrollReveal>

        {relatedProducts.length > 0 && (
          <ScrollReveal className="mt-16 sm:mt-20 w-full min-w-0 text-center md:text-left">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 sm:mb-10 items-center">
              <div className="text-center md:text-left">
                <span className="label-dark">Discover more</span>
                <h2 className="heading-md mt-2">You may also like</h2>
              </div>
              <SmartLink to="/shop" className="text-sm text-lumora-gold hover:underline whitespace-nowrap">
                View all
              </SmartLink>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-md sm:max-w-none mx-auto md:mx-0">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} dark />
              ))}
            </div>
          </ScrollReveal>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
