import SmartLink from '../components/SmartLink';
import { useEffect } from 'react';
import { HiOutlineMinus, HiOutlinePlus, HiOutlineTrash } from 'react-icons/hi';
import { useCartStock } from '../hooks/useCartStock';
import { formatPrice, calculateSubtotal, calculateDelivery } from '../utils/formatPrice';
import { warmCheckoutBackend } from '../services/api';
import ScrollReveal from '../components/ScrollReveal';
import StockNotice from '../components/StockNotice';

const Cart = () => {
  const {
    items,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    getStock,
    getCartStockIssue,
    canProceedToCheckout,
    notice,
    clearCart,
  } = useCartStock();
  const subtotal = calculateSubtotal(items);
  const delivery = calculateDelivery();
  const total = subtotal + delivery;

  useEffect(() => {
    if (items.length > 0) warmCheckoutBackend();
  }, [items.length]);

  const cartStockIssue = getCartStockIssue();

  return (
    <div className="pt-28 pb-20" data-nav-bg-gradient="#14100D,#1C1612,#14100D">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <ScrollReveal>
          <span className="label-dark">Cart</span>
          <h1 className="heading-lg mt-2 mb-2">Shopping Cart</h1>
          <p className="text-body-dark mb-4">{items.length} item{items.length !== 1 ? 's' : ''} in your cart</p>
          <StockNotice notice={notice} className="mb-6" />
        </ScrollReveal>

        {items.length === 0 ? (
          <ScrollReveal className="py-20 card-dark">
            <div className="flex flex-col items-center justify-center text-center px-6">
              <p className="text-lumora-muted mb-6 text-center">Your cart is empty</p>
              <SmartLink to="/shop" className="btn-primary">Continue Shopping</SmartLink>
            </div>
          </ScrollReveal>
        ) : (
          <div className="space-y-8">
            <div className="space-y-4">
              {items.map((item) => {
                const stock = getStock(item.id);
                const atMax = item.quantity >= stock;
                return (
                  <ScrollReveal key={item.id}>
                    <div className="card-dark p-6 flex flex-col sm:flex-row gap-6 items-center sm:items-center text-center sm:text-left">
                      <SmartLink to={`/product/${item.slug}`} className="shrink-0">
                        <img src={item.image} alt={item.title} className="w-24 h-24 rounded-xl object-cover mx-auto sm:mx-0" />
                      </SmartLink>
                      <div className="flex-1 min-w-0 w-full sm:w-auto">
                        <SmartLink to={`/product/${item.slug}`}>
                          <h3 className="font-serif text-lg text-lumora-cream hover:text-lumora-gold transition-colors">
                            {item.title}
                          </h3>
                        </SmartLink>
                        <p className="text-lumora-gold font-medium mt-1">{formatPrice(item.price)}</p>
                        {stock <= 0 ? (
                          <p className="text-xs text-red-400 mt-1 text-center sm:text-left font-medium">Sold out</p>
                        ) : stock <= 5 ? (
                          <p className="text-xs text-amber-400 mt-1 text-center sm:text-left">Only {stock} in stock</p>
                        ) : null}
                      </div>
                      <div className="flex flex-col items-center sm:items-center gap-1">
                        <div className="flex items-center gap-3 justify-center">
                          <button
                            type="button"
                            onClick={() => decreaseQuantity(item)}
                            className="w-8 h-8 rounded-full border border-lumora-cream/15 flex items-center justify-center hover:bg-lumora-cream/10 text-lumora-cream"
                          >
                            <HiOutlineMinus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center text-lumora-cream">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => increaseQuantity(item)}
                            disabled={atMax}
                            className="w-8 h-8 rounded-full border border-lumora-cream/15 flex items-center justify-center hover:bg-lumora-cream/10 text-lumora-cream disabled:opacity-40"
                          >
                            <HiOutlinePlus className="w-4 h-4" />
                          </button>
                        </div>
                        {atMax && stock > 0 && (
                          <p className="text-xs text-amber-400 text-center sm:text-left">Max stock reached</p>
                        )}
                      </div>
                      <p className="font-serif text-lg text-lumora-gold min-w-[100px] text-center sm:text-right w-full sm:w-auto">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 text-lumora-muted hover:text-red-400 transition-colors mx-auto sm:mx-0"
                      >
                        <HiOutlineTrash className="w-5 h-5" />
                      </button>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            <ScrollReveal>
              <div className="card-dark p-8 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-lumora-muted">Subtotal</span>
                  <span className="text-lumora-cream">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-lumora-muted">Delivery</span>
                  <span className="text-lumora-cream">{formatPrice(delivery)}</span>
                </div>
                <div className="flex justify-between font-serif text-xl pt-4 border-t border-lumora-cream/10">
                  <span className="text-lumora-cream">Total</span>
                  <span className="text-lumora-gold">{formatPrice(total)}</span>
                </div>
                {cartStockIssue && (
                  <p className="text-red-400 text-sm text-center leading-relaxed">{cartStockIssue}</p>
                )}
                <div className="flex flex-col sm:flex-row gap-4 pt-4 btn-row-mobile sm:flex-row">
                  <button type="button" onClick={clearCart} className="btn-secondary sm:flex-1">Clear Cart</button>
                  {canProceedToCheckout ? (
                    <SmartLink to="/checkout" className="btn-primary sm:flex-1 text-center">
                      Proceed to Checkout
                    </SmartLink>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="btn-primary sm:flex-1 opacity-50 cursor-not-allowed"
                    >
                      Proceed to Checkout
                    </button>
                  )}
                </div>
              </div>
            </ScrollReveal>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
