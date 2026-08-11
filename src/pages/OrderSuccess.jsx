import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getOrders } from '../utils/storage';
import { formatPrice } from '../utils/delivery';

export default function OrderSuccess() {
  const [searchParams] = useSearchParams();
  const [order, setOrder] = useState(null);
  const orderId = searchParams.get('orderId');

  useEffect(() => {
    const orders = getOrders();
    const found = orders.find((o) => o.orderId === orderId);
    setOrder(found);
  }, [orderId]);

  if (!order) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <p className="text-slate-600">Order not found.</p>
      <Link to="/" className="px-6 py-2 bg-teal-600 text-white rounded-xl">Go Home</Link>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 text-center">
      {/* Success Animation */}
      <div className="relative mb-8">
        <div className="w-24 h-24 mx-auto bg-green-100 rounded-full flex items-center justify-center animate-bounce-in">
          <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
        </div>
        {/* Confetti dots */}
        {['bg-teal-400', 'bg-amber-400', 'bg-rose-400', 'bg-purple-400', 'bg-green-400', 'bg-blue-400'].map((c, i) => (
          <div key={i} className={`absolute w-3 h-3 ${c} rounded-full animate-confetti`}
            style={{ left: `${20 + i * 12}%`, top: '30%', animationDelay: `${i * 0.1}s` }} />
        ))}
      </div>

      <h1 className="text-3xl font-extrabold text-slate-900 mb-2 font-[var(--font-heading)]">Order Placed Successfully! 🎉</h1>
      <p className="text-slate-500 mb-6">Thank you for shopping with BazaarHub</p>

      <div className="bg-teal-50 rounded-xl px-4 py-2 inline-block mb-8">
        <span className="text-sm text-teal-700">Order ID: </span>
        <span className="text-lg font-bold text-teal-800">{order.orderId}</span>
      </div>

      {/* Order Details Card */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm text-left divide-y divide-slate-100 mb-6">
        {order.items.map(({ product, quantity }) => (
          <div key={product.id} className="flex items-center gap-4 p-4">
            <img src={product.thumbnail} alt={product.title} className="w-12 h-12 rounded-lg object-contain bg-slate-50 p-1" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-800 truncate">{product.title}</p>
              <p className="text-xs text-slate-500">Qty: {quantity}</p>
            </div>
            <span className="text-sm font-bold text-slate-900">₹{formatPrice(Math.round(product.discountedPrice * quantity))}</span>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 text-left mb-6 space-y-2 text-sm">
        <div className="flex justify-between"><span className="text-slate-600">Subtotal</span><span>₹{formatPrice(order.subtotal)}</span></div>
        <div className="flex justify-between"><span className="text-slate-600">Discount</span><span className="text-green-600">−₹{formatPrice(order.discount)}</span></div>
        <div className="flex justify-between"><span className="text-slate-600">Delivery</span><span className={order.deliveryCharge === 0 ? 'text-green-600' : ''}>{order.deliveryCharge === 0 ? 'FREE' : `₹${order.deliveryCharge}`}</span></div>
        <hr /><div className="flex justify-between text-lg font-bold"><span>Total Paid</span><span>₹{formatPrice(order.total)}</span></div>
      </div>

      {/* Delivery Info */}
      <div className="bg-slate-50 rounded-xl p-4 text-left mb-6 text-sm">
        <p className="font-semibold text-slate-800 mb-2">📦 Estimated Delivery</p>
        <p className="text-slate-600">{new Date(order.estimatedDelivery).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        <p className="font-semibold text-slate-800 mt-3 mb-1">📍 Delivery Address</p>
        <p className="text-slate-600">{order.address.fullName}, {order.address.house}, {order.address.street}, {order.address.city}, {order.address.state} - {order.address.pin}</p>
        <p className="font-semibold text-slate-800 mt-3 mb-1">💳 Payment</p>
        <p className="text-slate-600 capitalize">{order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod}</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link to="/" className="px-8 py-3 bg-teal-600 text-white font-semibold rounded-xl hover:bg-teal-700 transition-colors">Continue Shopping</Link>
        <Link to="/orders" className="px-8 py-3 border border-teal-200 text-teal-600 font-semibold rounded-xl hover:bg-teal-50 transition-colors">View My Orders</Link>
      </div>
    </div>
  );
}
