import { createContext, useContext, useEffect } from 'react';
import { useProducts } from '../hooks/useProducts';
import { warmStoreBackend } from '../services/api';

const ProductsContext = createContext(null);

/** Products refresh on tab focus; backend warmed on first load for faster checkout. */
export const ProductsProvider = ({ children }) => {
  const value = useProducts(0);

  useEffect(() => {
    warmStoreBackend();
  }, []);

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
};

export const useProductsContext = () => {
  const ctx = useContext(ProductsContext);
  if (!ctx) throw new Error('useProductsContext must be used within ProductsProvider');
  return ctx;
};
