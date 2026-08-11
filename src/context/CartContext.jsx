import { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { getCart, saveCart } from '../utils/storage';
import { calculateDeliveryCharge, calculateOrderTotal, getDeliveryMessage, getDeliveryProgress } from '../utils/delivery';
import toast from 'react-hot-toast';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => getCart());

  useEffect(() => { saveCart(cartItems); }, [cartItems]);

  const addToCart = useCallback((product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        const newQty = Math.min(existing.quantity + quantity, product.stock || 99);
        toast.success(`Updated quantity to ${newQty}`);
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: newQty } : item
        );
      }
      toast.success('Added to cart!');
      return [...prev, { product, quantity }];
    });
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
    toast.success('Removed from cart');
  }, []);

  const updateQuantity = useCallback((productId, quantity) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: Math.max(1, Math.min(quantity, item.product.stock || 99)) }
          : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const isInCart = useCallback((productId) => {
    return cartItems.some((item) => item.product.id === productId);
  }, [cartItems]);

  const getCartItem = useCallback((productId) => {
    return cartItems.find((item) => item.product.id === productId) || null;
  }, [cartItems]);

  const derived = useMemo(() => {
    const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const totalDiscount = cartItems.reduce(
      (sum, item) => sum + (item.product.price - item.product.discountedPrice) * item.quantity,
      0
    );
    const effectiveSubtotal = subtotal - totalDiscount;
    const deliveryCharge = calculateDeliveryCharge(effectiveSubtotal);
    const finalTotal = calculateOrderTotal(subtotal, totalDiscount, deliveryCharge);
    const deliveryMessage = getDeliveryMessage(effectiveSubtotal);
    const deliveryProgressValue = getDeliveryProgress(effectiveSubtotal);

    return { cartCount, subtotal, totalDiscount, deliveryCharge, finalTotal, deliveryMessage, deliveryProgress: deliveryProgressValue };
  }, [cartItems]);

  const value = useMemo(
    () => ({ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, isInCart, getCartItem, ...derived }),
    [cartItems, addToCart, removeFromCart, updateQuantity, clearCart, isInCart, getCartItem, derived]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

export default CartContext;
