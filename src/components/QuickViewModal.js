import { motion, AnimatePresence } from 'framer-motion';
import SmartLink from './SmartLink';
import { HiOutlineX } from 'react-icons/hi';
import { FaStar } from 'react-icons/fa';
import { useCartStock } from '../hooks/useCartStock';
import ProductPrice from './ProductPrice';

const QuickViewModal = ({ product, isOpen, onClose }) => {
  const { addToCart, isSoldOut, getStock } = useCartStock();

  if (!product) return null;

  const soldOut = isSoldOut(product);
  const stock = getStock(product.id);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[90]"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-3xl bg-lumora-dark-surface border border-lumora-cream/10 rounded-3xl shadow-hero z-[100] overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full glass flex items-center justify-center text-lumora-cream"
              aria-label="Close"
            >
              <HiOutlineX className="w-5 h-5" />
            </button>

            <div className="grid md:grid-cols-2">
              <div className="aspect-square md:aspect-auto">
                <img src={product.images[0]} alt={product.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-8 md:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'text-lumora-gold' : 'text-lumora-cream/20'}`}
                    />
                  ))}
                </div>
                <h2 className="heading-md">{product.title}</h2>
                <ProductPrice product={product} size="md" className="mt-2" />
                <p className={`text-sm mt-2 ${soldOut ? 'text-red-400' : 'text-green-400'}`}>
                  {soldOut ? 'Sold Out' : `${stock} in stock`}
                </p>
                <p className="text-body-dark mt-4">{product.shortDescription}</p>
                <div className="flex flex-col sm:flex-row gap-3 mt-8 items-center sm:items-stretch btn-row-mobile">
                  <button
                    type="button"
                    onClick={() => {
                      if (!soldOut) {
                        addToCart(product);
                        onClose();
                      }
                    }}
                    className="btn-primary sm:flex-1"
                    disabled={soldOut}
                  >
                    {soldOut ? 'Sold Out' : 'Add to Cart'}
                  </button>
                  <SmartLink
                    to={`/product/${product.slug}`}
                    onClick={onClose}
                    className="btn-secondary sm:flex-1 text-center"
                  >
                    View Details
                  </SmartLink>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default QuickViewModal;
