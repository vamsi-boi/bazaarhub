import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/delivery';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useCompare } from '../context/CompareContext';

function getSmartDeal(product) {
  if (product.discountPercentage >= 15) return { label: '🔥 Hot Deal', color: 'bg-red-500' };
  if (product.stock <= 10) return { label: '⚡ Limited', color: 'bg-amber-500' };
  if (product.rating >= 4.5) return { label: '⭐ Top Rated', color: 'bg-blue-500' };
  if (product.discountPercentage >= 10 && product.rating >= 4.0) return { label: '💎 Best Value', color: 'bg-purple-500' };
  return null;
}

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg key={star} className={`w-3.5 h-3.5 ${star <= Math.round(rating) ? 'text-amber-400' : 'text-slate-200'}`}
          fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-xs text-slate-500 ml-1">{rating?.toFixed(1)}</span>
    </div>
  );
}

export default function ProductCard({ product, className = '' }) {
  const { addToCart, isInCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { isInCompare, toggleCompare } = useCompare();
  const deal = getSmartDeal(product);
  const inCart = isInCart(product.id);
  const inWishlist = isInWishlist(product.id);
  const inCompare = isInCompare(product.id);

  return (
    <div className={`group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col ${className}`}>
      {/* Image Section */}
      <div className="relative overflow-hidden bg-slate-50 aspect-square">
        <Link to={`/products/${product.id}`}>
          <img src={product.thumbnail} alt={product.title}
            className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500" loading="lazy" />
        </Link>

        {deal && (
          <span className={`absolute top-3 left-3 ${deal.color} text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-lg`}>
            {deal.label}
          </span>
        )}

        <button onClick={() => toggleWishlist(product)}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 shadow-md
            ${inWishlist ? 'bg-red-500 text-white scale-110' : 'bg-white/90 text-slate-400 hover:text-red-500 hover:bg-white'}`}>
          <svg className="w-4 h-4" fill={inWishlist ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        <label className="absolute bottom-3 right-3 flex items-center gap-1 bg-white/90 rounded-full px-2 py-1 text-xs cursor-pointer shadow-sm hover:bg-white transition-colors">
          <input type="checkbox" checked={inCompare} onChange={() => toggleCompare(product)}
            className="w-3 h-3 accent-teal-600" />
          <span className="text-slate-600">Compare</span>
        </label>
      </div>

      {/* Info Section */}
      <div className="p-4 flex flex-col flex-1">
        <Link to={`/products/${product.id}`} className="mb-1">
          <span className="inline-block text-[10px] font-semibold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full mb-1.5">{product.category}</span>
          <h3 className="text-sm font-semibold text-slate-800 line-clamp-2 group-hover:text-teal-700 transition-colors leading-snug">{product.title}</h3>
        </Link>
        {product.brand && <p className="text-xs text-slate-400 mb-2">{product.brand}</p>}

        <StarRating rating={product.rating} />

        <div className="flex items-center gap-2 mt-2 flex-wrap">
          <span className="text-lg font-bold text-slate-900">₹{formatPrice(product.discountedPrice)}</span>
          <span className="text-sm text-slate-400 line-through">₹{formatPrice(product.price)}</span>
          <span className="text-xs font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">{Math.round(product.discountPercentage)}% off</span>
        </div>

        <div className="mt-auto pt-3">
          <button onClick={() => addToCart(product)}
            className={`w-full py-2.5 rounded-xl font-semibold text-sm transition-all duration-300
              ${inCart
                ? 'bg-teal-50 text-teal-700 border border-teal-200 hover:bg-teal-100'
                : 'bg-teal-600 text-white hover:bg-teal-700 hover:shadow-lg active:scale-[0.98]'}`}>
            {inCart ? '✓ In Cart' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}

export { StarRating, getSmartDeal };
