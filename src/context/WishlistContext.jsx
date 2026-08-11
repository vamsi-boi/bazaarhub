import { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { getWishlist, saveWishlist } from '../utils/storage';
import toast from 'react-hot-toast';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState(() => getWishlist());

  useEffect(() => { saveWishlist(wishlistItems); }, [wishlistItems]);

  const addToWishlist = useCallback((product) => {
    setWishlistItems((prev) => {
      if (prev.some((p) => p.id === product.id)) return prev;
      toast.success('Added to wishlist ❤️');
      return [...prev, product];
    });
  }, []);

  const removeFromWishlist = useCallback((productId) => {
    setWishlistItems((prev) => prev.filter((p) => p.id !== productId));
    toast.success('Removed from wishlist');
  }, []);

  const isInWishlist = useCallback((productId) => {
    return wishlistItems.some((p) => p.id === productId);
  }, [wishlistItems]);

  const toggleWishlist = useCallback((product) => {
    if (wishlistItems.some((p) => p.id === product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  }, [wishlistItems, addToWishlist, removeFromWishlist]);

  const wishlistCount = wishlistItems.length;

  const value = useMemo(
    () => ({ wishlistItems, addToWishlist, removeFromWishlist, isInWishlist, toggleWishlist, wishlistCount }),
    [wishlistItems, addToWishlist, removeFromWishlist, isInWishlist, toggleWishlist, wishlistCount]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}

export default WishlistContext;
