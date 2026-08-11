import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice } from '../utils/delivery';
import { Link } from 'react-router-dom';

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();
  const { addToWishlist, isInWishlist } = useWishlist();
  const { product, quantity } = item;

  const handleMoveToWishlist = () => {
    addToWishlist(product);
    removeFromCart(product.id);
  };

  return (
    <div className="flex gap-4 bg-white rounded-2xl p-4 shadow-sm border border-slate-100 hover:shadow-md transition-shadow animate-fade-in">
      {/* Image */}
      <Link to={`/products/${product.id}`} className="shrink-0">
        <img src={product.thumbnail} alt={product.title}
          className="w-24 h-24 sm:w-28 sm:h-28 object-contain rounded-xl bg-slate-50 p-2" />
      </Link>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <Link to={`/products/${product.id}`}>
          <h3 className="text-sm sm:text-base font-semibold text-slate-800 line-clamp-2 hover:text-teal-700 transition-colors">{product.title}</h3>
        </Link>
        {product.brand && <p className="text-xs text-slate-400 mt-0.5">{product.brand}</p>}

        <div className="flex items-center gap-2 mt-2 flex-wrap">
          <span className="text-base font-bold text-slate-900">₹{formatPrice(product.discountedPrice)}</span>
          <span className="text-sm text-slate-400 line-through">₹{formatPrice(product.price)}</span>
          <span className="text-xs font-bold text-green-600">{Math.round(product.discountPercentage)}% off</span>
        </div>

        {/* Quantity Controls */}
        <div className="flex items-center gap-3 mt-3">
          <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden">
            <button onClick={() => updateQuantity(product.id, quantity - 1)} disabled={quantity <= 1}
              className="w-8 h-8 flex items-center justify-center text-slate-600 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" /></svg>
            </button>
            <span className="w-10 text-center text-sm font-semibold text-slate-800">{quantity}</span>
            <button onClick={() => updateQuantity(product.id, quantity + 1)} disabled={quantity >= (product.stock || 99)}
              className="w-8 h-8 flex items-center justify-center text-slate-600 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            </button>
          </div>
          <span className="text-sm font-bold text-slate-900">₹{formatPrice(product.discountedPrice * quantity)}</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 mt-3">
          <button onClick={() => removeFromCart(product.id)}
            className="flex items-center gap-1 text-xs font-medium text-red-500 hover:text-red-600 transition-colors">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
            Remove
          </button>
          {!isInWishlist(product.id) && (
            <button onClick={handleMoveToWishlist}
              className="flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-teal-600 transition-colors">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
              Move to Wishlist
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
