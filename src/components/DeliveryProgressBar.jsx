import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/delivery';

export default function DeliveryProgressBar() {
  const { deliveryProgress, deliveryMessage, subtotal, totalDiscount } = useCart();
  const effectiveAmount = subtotal - totalDiscount;
  const reached = deliveryProgress >= 100;

  return (
    <div className={`rounded-xl p-4 transition-all duration-500 ${reached ? 'bg-green-50 border border-green-200' : 'bg-amber-50 border border-amber-200'}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-slate-600">
          ₹{formatPrice(Math.round(effectiveAmount))} / ₹1,000
        </span>
        <span className="text-lg">{reached ? '🎉' : '🚚'}</span>
      </div>

      <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
        <div className={`h-full rounded-full transition-all duration-700 ease-out ${reached ? 'bg-gradient-to-r from-green-400 to-green-500' : 'bg-gradient-to-r from-teal-400 to-teal-600'}`}
          style={{ width: `${deliveryProgress}%` }} />
      </div>

      <p className={`text-xs font-medium mt-2 ${reached ? 'text-green-600' : 'text-amber-700'}`}>
        {deliveryMessage}
      </p>
    </div>
  );
}
