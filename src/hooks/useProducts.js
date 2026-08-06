import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchProducts } from '../services/api';
import { enrichProduct } from '../data/productExtras';
import { readProductCache, writeProductCache } from '../utils/productCache';

const toEnriched = (rows) => rows.map(enrichProduct);

export const useProducts = (pollInterval = 0) => {
  const initialCache = readProductCache({ allowStale: true });
  const [products, setProducts] = useState(() =>
    initialCache?.length ? toEnriched(initialCache) : []
  );
  const [loading, setLoading] = useState(!initialCache?.length);
  const busyRef = useRef(false);

  const load = useCallback(async (silent = false) => {
    if (busyRef.current) return;
    busyRef.current = true;
    if (!silent) setLoading(true);

    try {
      const data = await fetchProducts();
      const enriched = toEnriched(data);
      setProducts(enriched);
      writeProductCache(data);
    } catch {
      const cached = readProductCache({ allowStale: true });
      if (cached?.length) {
        setProducts(toEnriched(cached));
      }
    } finally {
      setLoading(false);
      busyRef.current = false;
    }
  }, []);

  useEffect(() => {
    const cached = readProductCache({ allowStale: true });
    load(!cached?.length);

    const onVisible = () => {
      if (document.visibilityState === 'visible') load(true);
    };
    document.addEventListener('visibilitychange', onVisible);

    if (!pollInterval) {
      return () => document.removeEventListener('visibilitychange', onVisible);
    }

    const interval = setInterval(() => load(true), pollInterval);
    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [load, pollInterval]);

  const getProductBySlug = useCallback(
    (slug) => products.find((p) => p.slug === slug),
    [products]
  );

  const getProductById = useCallback(
    (id) => products.find((p) => p.id === id),
    [products]
  );

  return {
    products,
    loading,
    reload: () => load(false),
    getProductBySlug,
    getProductById,
  };
};
