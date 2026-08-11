import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/delivery';
import { useNavigate } from 'react-router-dom';
import DeliveryProgressBar from './DeliveryProgressBar';

export default function PriceSummary() {
  const { cartCount, subtotal, totalDiscount, deliveryCharge, finalTotal } = useCart();
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
      <h3 className="text-lg font-bold text-slate-800 mb-4 font-[var(--font-heading)]">Price Details</h3>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-slate-600">Subtotal ({cartCount} items)</span>
          <span className="font-medium text-slate-800">₹{formatPrice(Math.round(subtotal))}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-600">Discount</span>
          <span className="font-medium text-green-600">−₹{formatPrice(Math.round(totalDiscount))}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-600">Delivery Charge</span>
          <span className={`font-medium ${deliveryCharge === 0 ? 'text-green-600' : 'text-slate-800'}`}>
            {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
          </span>
        </div>

        <hr className="border-slate-200" />

        <div className="flex justify-between text-lg">
          <span className="font-bold text-slate-900">Total Amount</span>
          <span className="font-bold text-slate-900">₹{formatPrice(Math.round(finalTotal))}</span>
        </div>
      </div>

      {totalDiscount > 0 && (
        <p className="text-sm font-medium text-green-600 mt-3 bg-green-50 rounded-lg p-2 text-center">
          🎉 You save ₹{formatPrice(Math.round(totalDiscount))} on this order!
        </p>
      )}

      <div className="mt-4">
        <DeliveryProgressBar />
      </div>

      <button onClick={() => navigate(cartCount > 0 ? '/checkout' : '/products')}
        className="w-full mt-4 py-3 bg-teal-600 text-white font-semibold rounded-xl hover:bg-teal-700 transition-all duration-300 hover:shadow-lg active:scale-[0.98]">
        {cartCount > 0 ? 'Proceed to Checkout' : 'Continue Shopping'}
      </button>
    </div>
  );
}
