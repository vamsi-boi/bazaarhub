import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getOrders } from '../utils/storage';
import { formatPrice } from '../utils/delivery';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => { setOrders(getOrders()); }, []);

  const getStatus = (order) => {
    const days = (Date.now() - new Date(order.date).getTime()) / (1000 * 60 * 60 * 24);
    if (days > 5) return { label: 'Delivered', color: 'bg-green-100 text-green-700' };
    if (days > 2) return { label: 'In Transit', color: 'bg-amber-100 text-amber-700' };
    return { label: 'Processing', color: 'bg-teal-100 text-teal-700' };
  };

  if (orders.length === 0) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 animate-fade-in px-4">
      <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center"><span className="text-4xl">📦</span></div>
      <h2 className="text-xl font-bold text-slate-800">No orders yet</h2>
      <p className="text-sm text-slate-500">Start shopping to see your orders here.</p>
      <Link to="/products" className="px-6 py-3 bg-teal-600 text-white font-semibold rounded-xl hover:bg-teal-700">Start Shopping</Link>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-slate-800 mb-6 font-[var(--font-heading)]">📦 My Orders</h1>
      <div className="space-y-4">
        {orders.map((order) => {
          const status = getStatus(order);
          const expanded = expandedId === order.orderId;
          return (
            <div key={order.orderId} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden animate-fade-in">
              <button onClick={() => setExpandedId(expanded ? null : order.orderId)}
                className="w-full flex items-center justify-between p-5 hover:bg-slate-50 transition-colors text-left">
                <div className="flex-1">
                  <div className="flex items-center gap-3 flex-wrap mb-1">
                    <span className="font-bold text-slate-800">{order.orderId}</span>
                    <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${status.color}`}>{status.label}</span>
                  </div>
                  <p className="text-sm text-slate-500">{new Date(order.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {order.items.slice(0, 3).map(({ product }) => (
                      <img key={product.id} src={product.thumbnail} alt="" className="w-8 h-8 rounded-full border-2 border-white object-cover bg-slate-50" />
                    ))}
                    {order.items.length > 3 && (
                      <span className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600">+{order.items.length - 3}</span>
                    )}
                  </div>
                  <span className="font-bold text-slate-900 hidden sm:block">₹{formatPrice(order.total)}</span>
                  <svg className={`w-5 h-5 text-slate-400 transition-transform ${expanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>

              {expanded && (
                <div className="border-t border-slate-100 p-5 animate-slide-down">
                  <div className="divide-y divide-slate-100">
                    {order.items.map(({ product, quantity }) => (
                      <div key={product.id} className="flex items-center gap-4 py-3">
                        <img src={product.thumbnail} alt={product.title} className="w-12 h-12 rounded-lg object-contain bg-slate-50 p-1" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-800 truncate">{product.title}</p>
                          <p className="text-xs text-slate-500">Qty: {quantity}</p>
                        </div>
                        <span className="text-sm font-bold">₹{formatPrice(Math.round(product.discountedPrice * quantity))}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 text-sm space-y-1 text-slate-600">
                    <div className="flex justify-between"><span>Total</span><span className="font-bold text-slate-900">₹{formatPrice(order.total)}</span></div>
                    <div className="flex justify-between"><span>Delivery</span><span>{order.deliveryCharge === 0 ? 'FREE' : `₹${order.deliveryCharge}`}</span></div>
                    <div className="flex justify-between"><span>Payment</span><span className="capitalize">{order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod}</span></div>
                    <p className="mt-2 text-xs text-slate-500">📍 {order.address.city}, {order.address.state}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
