import { useEffect, useCallback } from 'react';
import { useCart } from '../context/CartContext';
import { useProductsContext } from '../context/ProductsContext';

/** Live stock map + cart helpers that enforce inventory limits immediately. */
export function useCartStock() {
  const cart = useCart();
  const { syncCartStock } = cart;
  const { products, getProductById } = useProductsContext();

  useEffect(() => {
    if (!products.length) return;
    const stockMap = Object.fromEntries(products.map((p) => [p.id, p.stock]));
    const priceMap = Object.fromEntries(products.map((p) => [p.id, p.price]));
    syncCartStock({ stock: stockMap, prices: priceMap });
  }, [products, syncCartStock]);

  const getStock = useCallback(
    (productId) => getProductById(productId)?.stock ?? cart.items.find((i) => i.id === productId)?.maxStock ?? 0,
    [getProductById, cart.items]
  );

  const increaseQuantity = useCallback(
    (item) => {
      const stock = getStock(item.id);
      cart.updateQuantity(item.id, item.quantity + 1, stock);
    },
    [cart, getStock]
  );

  const decreaseQuantity = useCallback(
    (item) => {
      const stock = getStock(item.id);
      cart.updateQuantity(item.id, item.quantity - 1, stock);
    },
    [cart, getStock]
  );

  const isSoldOut = useCallback(
    (product) => {
      if (!product) return true;
      const live = getProductById(product.id)?.stock;
      if (live !== undefined) return live <= 0;
      return !product.stock || product.stock <= 0;
    },
    [getProductById]
  );

  const getCartStockIssue = useCallback(() => {
    for (const item of cart.items) {
      const stock = getStock(item.id);
      if (stock <= 0) {
        return `${item.title} is sold out. Remove it from your cart to continue.`;
      }
      if (item.quantity > stock) {
        return `Only ${stock} available for ${item.title}.`;
      }
    }
    return '';
  }, [cart.items, getStock]);

  const canProceedToCheckout =
    cart.items.length > 0 && getCartStockIssue() === '';

  const addToCart = useCallback(
    (product, quantity = 1) => {
      const liveStock = getProductById(product.id)?.stock ?? product.stock ?? 0;
      if (liveStock <= 0) return;
      cart.addToCart({ ...product, stock: liveStock }, quantity);
    },
    [cart, getProductById]
  );

  return {
    ...cart,
    addToCart,
    getStock,
    getCartStockIssue,
    canProceedToCheckout,
    increaseQuantity,
    decreaseQuantity,
    isSoldOut,
    products,
  };
}
