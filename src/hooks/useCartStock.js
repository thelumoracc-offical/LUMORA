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
    (product) => !product?.stock || product.stock <= 0,
    []
  );

  return {
    ...cart,
    getStock,
    increaseQuantity,
    decreaseQuantity,
    isSoldOut,
    products,
  };
}
