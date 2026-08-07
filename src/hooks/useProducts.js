import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchProducts } from '../services/api';
import { enrichProduct } from '../data/productExtras';
import { FALLBACK_API_PRODUCTS } from '../data/fallbackProducts';
import { readProductCache, writeProductCache } from '../utils/productCache';

const toEnriched = (rows) => rows.map(enrichProduct);

export const useProducts = (pollInterval = 0) => {
  const initialCache = readProductCache({ allowStale: false });
  const [products, setProducts] = useState(() =>
    initialCache?.length ? toEnriched(initialCache) : toEnriched(FALLBACK_API_PRODUCTS)
  );
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const busyRef = useRef(false);
  const productsRef = useRef(products);
  productsRef.current = products;

  const load = useCallback(async (silent = false) => {
    if (busyRef.current) return;
    busyRef.current = true;
    if (silent) {
      setRefreshing(true);
    } else if (productsRef.current.length === 0) {
      setLoading(true);
    }

    try {
      const data = await fetchProducts({ skipCache: true });
      if (Array.isArray(data) && data.length > 0) {
        setProducts(toEnriched(data));
        writeProductCache(data);
        setLoadError(false);
      }
    } catch {
      const cached = readProductCache({ allowStale: false });
      if (cached?.length) {
        setProducts(toEnriched(cached));
      } else {
        setProducts(toEnriched(FALLBACK_API_PRODUCTS));
      }
      setLoadError(true);
    } finally {
      setLoading(false);
      setRefreshing(false);
      busyRef.current = false;
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.removeItem('lumora_products_cache_v1');
      localStorage.removeItem('lumora_products_cache_v2');
      localStorage.removeItem('lumora_products_cache_v3');
    } catch {
      /* private mode */
    }
    load(true);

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
    (id) => products.find((p) => String(p.id) === String(id)),
    [products]
  );

  return {
    products,
    loading,
    refreshing,
    loadError,
    reload: () => load(false),
    getProductBySlug,
    getProductById,
  };
};
