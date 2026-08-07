import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { flushScrollToTop } from '../utils/scrollLock';
import { useGSAP } from '@gsap/react';
import { gsap } from '../animations/registerGsap';
import { HiOutlineHeart, HiHeart, HiOutlineEye } from 'react-icons/hi';
import { FaStar } from 'react-icons/fa';
import { useCartStock } from '../hooks/useCartStock';
import { useProductsContext } from '../context/ProductsContext';
import ProductPrice from './ProductPrice';
import { useScrollReveal } from '../hooks/useScrollAnimations';
import { EASE } from '../animations/easing';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { lampImg } from '../data/productImages';

const ProductCard = ({ product, onQuickView, index = 0, dark = true }) => {
  const navigate = useNavigate();
  const cardRef = useRef(null);
  const imageRef = useRef(null);
  const priceRef = useRef(null);
  const lightRef = useRef(null);
  const revealRef = useScrollReveal({ direction: 'depth', delay: index * 0.08 });
  const { addToCart, toggleWishlist, isWishlisted, getStock } = useCartStock();
  const { stockSynced } = useProductsContext();
  const wishlisted = isWishlisted(product.id);
  const soldOut = stockSynced && getStock(product.id) <= 0;
  const reducedMotion = useReducedMotion();

  const productPath = `/product/${product.slug}`;

  const goToProduct = () => {
    if (product.slug) {
      navigate(productPath);
      flushScrollToTop();
    }
  };

  const stopNav = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  useGSAP(
    () => {
      const card = cardRef.current;
      if (!card || reducedMotion) return;

      let rafId = 0;
      let pending = null;

      const onMove = (e) => {
        pending = e;
        if (rafId) return;
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          if (!pending) return;
          const event = pending;
          pending = null;

          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;

          gsap.to(card, {
            rotateX: -y * 8,
            rotateY: x * 8,
            y: -12,
            z: 20,
            boxShadow: '0 30px 70px rgba(93, 58, 35, 0.18)',
            duration: 0.7,
            ease: EASE.luxury,
            overwrite: 'auto',
          });

          gsap.to(imageRef.current, {
            scale: 1.08,
            duration: 0.9,
            ease: EASE.luxury,
            overwrite: 'auto',
          });

          if (lightRef.current) {
            gsap.to(lightRef.current, {
              opacity: 0.6,
              x: x * 40,
              y: y * 40,
              duration: 0.6,
              ease: EASE.smooth,
            });
          }

          gsap.to(priceRef.current, {
            y: -2,
            color: '#5D3A23',
            duration: 0.4,
            ease: EASE.smooth,
          });
        });
      };

      const onLeave = () => {
        gsap.to(card, {
          rotateX: 0,
          rotateY: 0,
          y: 0,
          z: 0,
          boxShadow: '0 8px 32px rgba(93, 58, 35, 0.08)',
          duration: 0.9,
          ease: EASE.luxury,
        });
        gsap.to(imageRef.current, { scale: 1, duration: 0.8, ease: EASE.luxury });
        if (lightRef.current) gsap.to(lightRef.current, { opacity: 0, duration: 0.5 });
        gsap.to(priceRef.current, { y: 0, color: dark ? '#D4B483' : '#8B5E3C', duration: 0.4 });
      };

      card.addEventListener('mousemove', onMove);
      card.addEventListener('mouseleave', onLeave);

      return () => {
        cancelAnimationFrame(rafId);
        card.removeEventListener('mousemove', onMove);
        card.removeEventListener('mouseleave', onLeave);
      };
    },
    { scope: cardRef, dependencies: [reducedMotion, dark] }
  );

  return (
    <div ref={revealRef} className="preserve-3d">
      <div
        ref={cardRef}
        role="link"
        tabIndex={0}
        onClick={goToProduct}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            goToProduct();
          }
        }}
        data-cursor="product"
        className={`group overflow-hidden preserve-3d will-change-transform cursor-pointer relative ${dark ? 'card-dark' : 'card-premium'}`}
        style={{ transformStyle: 'preserve-3d' }}
        aria-label={`View ${product.title}`}
      >
        <div
          ref={lightRef}
          className="absolute inset-0 opacity-0 pointer-events-none z-10 rounded-3xl"
          style={{
            background: 'radial-gradient(circle at 50% 30%, rgba(212,180,131,0.15) 0%, transparent 60%)',
          }}
          aria-hidden
        />

        <div className="relative aspect-[4/5] overflow-hidden">
          <img
            ref={imageRef}
            src={product.images?.[0] || product.imageUrl}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-cover will-change-transform"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = product.imageUrl || lampImg;
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-lumora-dark-wood/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

          <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0 z-20">
            <button
              type="button"
              onClick={(e) => {
                stopNav(e);
                toggleWishlist(product.id);
              }}
              className="w-10 h-10 rounded-full glass flex items-center justify-center hover:shadow-glow transition-all magnetic-btn"
              aria-label="Toggle favorite"
              data-cursor="interactive"
            >
              {wishlisted ? (
                <HiHeart className="w-5 h-5 text-red-400" />
              ) : (
                <HiOutlineHeart className="w-5 h-5 text-lumora-cream" />
              )}
            </button>
            {onQuickView && (
              <button
                type="button"
                onClick={(e) => {
                  stopNav(e);
                  onQuickView(product);
                }}
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:shadow-glow transition-all magnetic-btn"
                aria-label="Quick view"
                data-cursor="interactive"
              >
                <HiOutlineEye className="w-5 h-5 text-lumora-cream" />
              </button>
            )}
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-20 flex justify-center">
            <button
              type="button"
              onClick={(e) => {
                stopNav(e);
                if (soldOut) return;
                addToCart(product);
              }}
              disabled={soldOut}
              className="btn-primary magnetic-btn w-[17.5rem] max-w-full disabled:opacity-50 disabled:cursor-not-allowed"
              data-cursor="interactive"
            >
              {soldOut ? 'Sold Out' : 'Add to Cart'}
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'text-lumora-gold' : 'text-lumora-secondary'}`}
              />
            ))}
            <span className={`text-xs ml-1 ${dark ? 'text-lumora-muted' : 'text-lumora-text/40'}`}>
              ({product.reviewCount})
            </span>
          </div>
          <h3
            className={`font-serif text-lg transition-colors ${dark ? 'text-lumora-cream group-hover:text-lumora-gold' : 'text-lumora-dark-wood group-hover:text-lumora-wood'}`}
          >
            {product.title}
          </h3>
          <p className={`text-sm mt-1 line-clamp-2 ${dark ? 'text-lumora-muted' : 'text-lumora-text/50'}`}>
            {product.shortDescription}
          </p>
          <div ref={priceRef}>
            <ProductPrice product={product} size="sm" className="mt-3" dark={dark} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
