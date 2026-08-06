import { createContext, useContext } from 'react';
import { useProducts } from '../hooks/useProducts';

const ProductsContext = createContext(null);

/** No background polling — products refresh on tab focus only (see useProducts). */
export const ProductsProvider = ({ children }) => {
  const value = useProducts(0);
  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
};

export const useProductsContext = () => {
  const ctx = useContext(ProductsContext);
  if (!ctx) throw new Error('useProductsContext must be used within ProductsProvider');
  return ctx;
};
