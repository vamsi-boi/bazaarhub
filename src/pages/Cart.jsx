import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import PriceSummary from '../components/PriceSummary';

export default function Cart() {
  const { cartItems, cartCount } = useCart();

  if (cartCount === 0) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 animate-fade-in px-4">
      <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center">
        <svg className="w-12 h-12 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
      </div>
      <h2 className="text-xl font-bold text-slate-800">Your cart is empty</h2>
      <p className="text-sm text-slate-500">Looks like you haven't added anything yet.</p>
      <Link to="/products" className="px-6 py-3 bg-teal-600 text-white font-semibold rounded-xl hover:bg-teal-700 transition-colors">Start Shopping</Link>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-slate-800 mb-6 font-[var(--font-heading)]">Shopping Cart ({cartCount} items)</h1>
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 space-y-4">
          {cartItems.map((item) => <CartItem key={item.product.id} item={item} />)}
          <Link to="/products" className="inline-flex items-center gap-1 text-sm text-teal-600 hover:text-teal-700 font-medium mt-4">
            ← Continue Shopping
          </Link>
        </div>
        <div className="lg:w-80 shrink-0">
          <div className="lg:sticky lg:top-20">
            <PriceSummary />
          </div>
        </div>
      </div>
    </div>
  );
}
