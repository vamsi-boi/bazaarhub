import { createContext, useContext, useState, useMemo, useCallback } from 'react';
import toast from 'react-hot-toast';

const CompareContext = createContext(null);

export function CompareProvider({ children }) {
  const [compareItems, setCompareItems] = useState([]);

  const addToCompare = useCallback((product) => {
    setCompareItems((prev) => {
      if (prev.some((p) => p.id === product.id)) return prev;
      if (prev.length >= 3) { toast.error('You can compare up to 3 products'); return prev; }
      toast.success('Added to compare');
      return [...prev, product];
    });
  }, []);

  const removeFromCompare = useCallback((productId) => {
    setCompareItems((prev) => prev.filter((p) => p.id !== productId));
  }, []);

  const isInCompare = useCallback((productId) => compareItems.some((p) => p.id === productId), [compareItems]);

  const toggleCompare = useCallback((product) => {
    if (compareItems.some((p) => p.id === product.id)) removeFromCompare(product.id);
    else addToCompare(product);
  }, [compareItems, addToCompare, removeFromCompare]);

  const clearCompare = useCallback(() => setCompareItems([]), []);

  const value = useMemo(() => ({
    compareItems, addToCompare, removeFromCompare, isInCompare, toggleCompare, clearCompare,
    compareCount: compareItems.length,
  }), [compareItems, addToCompare, removeFromCompare, isInCompare, toggleCompare, clearCompare]);

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
}

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error('useCompare must be used within CompareProvider');
  return ctx;
}
export default CompareContext;
