import { useState, useEffect, useCallback } from 'react';
import { fetchProducts } from '../services/api';
import { enrichProduct } from '../data/productExtras';

export const useProducts = (pollInterval = 10000) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    try {
      const data = await fetchProducts();
      setProducts(data.map(enrichProduct));
      setError(null);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    if (!pollInterval) return undefined;
    const interval = setInterval(load, pollInterval);
    return () => clearInterval(interval);
  }, [load, pollInterval]);

  const getProductBySlug = useCallback(
    (slug) => products.find((p) => p.slug === slug),
    [products]
  );

  const getProductById = useCallback(
    (id) => products.find((p) => p.id === id),
    [products]
  );

  return { products, loading, error, reload: load, getProductBySlug, getProductById };
};
