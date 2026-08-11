export const FREE_DELIVERY_THRESHOLD = 1000;
export const DELIVERY_CHARGE = 50;

/** Calculate delivery charge: free if subtotal >= 1000, else 50 */
export function calculateDeliveryCharge(subtotal) {
  return subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_CHARGE;
}

/** Calculate final order total */
export function calculateOrderTotal(subtotal, discount, deliveryCharge) {
  return subtotal - discount + deliveryCharge;
}

/** Get dynamic delivery message */
export function getDeliveryMessage(subtotal) {
  if (subtotal >= FREE_DELIVERY_THRESHOLD) {
    return '🎉 Congratulations! You unlocked FREE delivery!';
  }
  const remaining = FREE_DELIVERY_THRESHOLD - subtotal;
  return `Add ₹${formatPrice(remaining)} more to get FREE delivery 🚚`;
}

/** Get delivery progress percentage (0-100) */
export function getDeliveryProgress(subtotal) {
  return Math.min((subtotal / FREE_DELIVERY_THRESHOLD) * 100, 100);
}

/** Format price in INR */
export function formatPrice(amount) {
  return amount.toLocaleString('en-IN');
}
