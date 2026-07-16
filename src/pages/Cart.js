import { Link } from 'react-router-dom';
import { HiOutlineMinus, HiOutlinePlus, HiOutlineTrash } from 'react-icons/hi';
import { useCartStock } from '../hooks/useCartStock';
import { formatPrice, calculateSubtotal, calculateDelivery } from '../utils/formatPrice';
import ScrollReveal from '../components/ScrollReveal';
import StockNotice from '../components/StockNotice';

const Cart = () => {
  const {
    items,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    getStock,
    notice,
    clearCart,
  } = useCartStock();
  const subtotal = calculateSubtotal(items);
  const delivery = calculateDelivery(subtotal);
  const total = subtotal + delivery;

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
          <ScrollReveal className="text-center py-20 card-dark">
            <p className="text-lumora-muted mb-6">Your cart is empty</p>
            <Link to="/shop" className="btn-primary">Continue Shopping</Link>
          </ScrollReveal>
        ) : (
          <div className="space-y-8">
            <div className="space-y-4">
              {items.map((item) => {
                const stock = getStock(item.id);
                const atMax = item.quantity >= stock;
                return (
                  <ScrollReveal key={item.id}>
                    <div className="card-dark p-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center">
                      <Link to={`/product/${item.slug}`}>
                        <img src={item.image} alt={item.title} className="w-24 h-24 rounded-xl object-cover" />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <Link to={`/product/${item.slug}`}>
                          <h3 className="font-serif text-lg text-lumora-cream hover:text-lumora-gold transition-colors">
                            {item.title}
                          </h3>
                        </Link>
                        <p className="text-lumora-gold font-medium mt-1">{formatPrice(item.price)}</p>
                        {stock > 0 && stock <= 5 && (
                          <p className="text-xs text-amber-400 mt-1">Only {stock} in stock</p>
                        )}
                      </div>
                      <div className="flex flex-col items-start sm:items-center gap-1">
                        <div className="flex items-center gap-3">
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
                          <p className="text-xs text-amber-400">Max stock reached</p>
                        )}
                      </div>
                      <p className="font-serif text-lg text-lumora-gold min-w-[100px] text-right">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 text-lumora-muted hover:text-red-400 transition-colors"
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
                  <span className="text-lumora-cream">{delivery === 0 ? 'Free' : formatPrice(delivery)}</span>
                </div>
                <div className="flex justify-between font-serif text-xl pt-4 border-t border-lumora-cream/10">
                  <span className="text-lumora-cream">Total</span>
                  <span className="text-lumora-gold">{formatPrice(total)}</span>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button type="button" onClick={clearCart} className="btn-secondary flex-1">Clear Cart</button>
                  <Link to="/checkout" className="btn-primary flex-1 text-center">Proceed to Checkout</Link>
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
