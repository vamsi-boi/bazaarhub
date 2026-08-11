import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/delivery';

export default function Wishlist() {
  const { wishlistItems, removeFromWishlist, wishlistCount } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveToCart = (product) => {
    addToCart(product);
    removeFromWishlist(product.id);
  };

  if (wishlistCount === 0) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 animate-fade-in px-4">
      <div className="w-24 h-24 rounded-full bg-red-50 flex items-center justify-center">
        <svg className="w-12 h-12 text-red-200" fill="currentColor" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
      </div>
      <h2 className="text-xl font-bold text-slate-800">Your wishlist is empty</h2>
      <p className="text-sm text-slate-500">Save items you love for later.</p>
      <Link to="/products" className="px-6 py-3 bg-teal-600 text-white font-semibold rounded-xl hover:bg-teal-700 transition-colors">Explore Products</Link>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-slate-800 mb-6 font-[var(--font-heading)]">My Wishlist ❤️ ({wishlistCount} items)</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 stagger-children">
        {wishlistItems.map((product) => (
          <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
            <Link to={`/products/${product.id}`} className="block relative overflow-hidden bg-slate-50 aspect-square">
              <img src={product.thumbnail} alt={product.title} className="w-full h-full object-contain p-4 hover:scale-110 transition-transform duration-500" />
            </Link>
            <div className="p-4">
              <Link to={`/products/${product.id}`}><h3 className="text-sm font-semibold text-slate-800 line-clamp-2 hover:text-teal-700 transition-colors">{product.title}</h3></Link>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-lg font-bold text-slate-900">₹{formatPrice(product.discountedPrice)}</span>
                <span className="text-sm text-slate-400 line-through">₹{formatPrice(product.price)}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-3">
                <button onClick={() => handleMoveToCart(product)}
                  className="py-2 bg-teal-600 text-white text-sm font-medium rounded-xl hover:bg-teal-700 transition-colors">
                  Move to Cart
                </button>
                <button onClick={() => removeFromWishlist(product.id)}
                  className="py-2 border border-red-200 text-red-500 text-sm font-medium rounded-xl hover:bg-red-50 transition-colors">
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
