import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { fetchProductById, fetchProductsByCategory } from '../services/productApi';
import { addToRecentlyViewed } from '../utils/storage';
import { formatPrice } from '../utils/delivery';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useCompare } from '../context/CompareContext';
import { StarRating, getSmartDeal } from '../components/ProductCard';
import ProductCard from '../components/ProductCard';
import { PageLoader } from '../components/Loader';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { isInCompare, toggleCompare } = useCompare();

  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const load = async () => {
      setLoading(true); setError(null);
      try {
        const prod = await fetchProductById(id);
        setProduct(prod);
        setMainImage(prod.images?.[0] || prod.thumbnail);
        addToRecentlyViewed(prod);
        setQuantity(1);
        try {
          const rel = await fetchProductsByCategory(prod.category, 5, 0);
          setRelated(rel.products.filter((p) => p.id !== prod.id).slice(0, 4));
        } catch {}
      } catch (err) { setError(err.message); }
      setLoading(false);
    };
    load();
  }, [id]);

  if (loading) return <PageLoader />;
  if (error) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <p className="text-slate-600">{error}</p>
      <button onClick={() => window.location.reload()} className="px-6 py-2 bg-teal-600 text-white rounded-xl hover:bg-teal-700">Retry</button>
    </div>
  );
  if (!product) return null;

  const deal = getSmartDeal(product);
  const inCart = isInCart(product.id);
  const inWishlist = isInWishlist(product.id);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-6">
        <Link to="/" className="hover:text-teal-600">Home</Link>
        <span>/</span>
        <Link to={`/products?category=${product.category}`} className="hover:text-teal-600 capitalize">{product.category}</Link>
        <span>/</span>
        <span className="text-slate-800 font-medium truncate max-w-[200px]">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {/* Images */}
        <div className="space-y-4 animate-fade-in">
          <div className="relative bg-white rounded-2xl border border-slate-100 overflow-hidden aspect-square flex items-center justify-center p-8 group">
            <img src={mainImage} alt={product.title} className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-500" />
            {deal && <span className={`absolute top-4 left-4 ${deal.color} text-white text-xs font-bold px-3 py-1.5 rounded-full`}>{deal.label}</span>}
          </div>
          {product.images?.length > 1 && (
            <div className="flex gap-3 overflow-x-auto hide-scrollbar">
              {product.images.map((img, i) => (
                <button key={i} onClick={() => setMainImage(img)}
                  className={`w-16 h-16 rounded-xl border-2 overflow-hidden shrink-0 transition-all ${mainImage === img ? 'border-teal-500 shadow-lg' : 'border-slate-200 hover:border-teal-300'}`}>
                  <img src={img} alt="" className="w-full h-full object-contain p-1" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="animate-slide-in-right">
          <div className="flex items-start gap-2 mb-2">
            <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full">{product.category}</span>
            {product.brand && <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">{product.brand}</span>}
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3 font-[var(--font-heading)]">{product.title}</h1>

          <div className="flex items-center gap-3 mb-4">
            <StarRating rating={product.rating} />
            <span className="text-sm text-slate-500">({product.reviews?.length || 0} reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-end gap-3 mb-4 flex-wrap">
            <span className="text-3xl font-bold text-slate-900">₹{formatPrice(product.discountedPrice)}</span>
            <span className="text-lg text-slate-400 line-through">₹{formatPrice(product.price)}</span>
            <span className="text-sm font-bold text-green-600 bg-green-50 px-2 py-1 rounded-lg">{Math.round(product.discountPercentage)}% off</span>
          </div>

          {/* Stock */}
          <div className="flex items-center gap-2 mb-6">
            <span className={`w-2 h-2 rounded-full ${product.stock > 0 ? 'bg-green-500' : 'bg-red-500'}`} />
            <span className={`text-sm font-medium ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
            </span>
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-medium text-slate-700">Quantity:</span>
            <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 flex items-center justify-center hover:bg-slate-50 text-slate-600 transition-colors">−</button>
              <span className="w-12 text-center font-semibold text-slate-800">{quantity}</span>
              <button onClick={() => setQuantity(Math.min(product.stock || 99, quantity + 1))} className="w-10 h-10 flex items-center justify-center hover:bg-slate-50 text-slate-600 transition-colors">+</button>
            </div>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            <button onClick={() => addToCart(product, quantity)}
              className={`py-3.5 rounded-xl font-semibold transition-all duration-300 ${inCart ? 'bg-teal-50 text-teal-700 border border-teal-200' : 'bg-teal-600 text-white hover:bg-teal-700 hover:shadow-lg'}`}>
              {inCart ? '✓ In Cart' : 'Add to Cart'}
            </button>
            <button onClick={() => { addToCart(product, quantity); navigate('/checkout'); }}
              className="py-3.5 bg-amber-500 text-white rounded-xl font-semibold hover:bg-amber-600 transition-all hover:shadow-lg">
              Buy Now
            </button>
          </div>

          <div className="flex items-center gap-3 mb-8">
            <button onClick={() => toggleWishlist(product)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-all ${inWishlist ? 'border-red-200 text-red-500 bg-red-50' : 'border-slate-200 text-slate-600 hover:border-teal-200 hover:text-teal-600'}`}>
              <svg className="w-4 h-4" fill={inWishlist ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
              {inWishlist ? 'Wishlisted' : 'Wishlist'}
            </button>
            <button onClick={() => toggleCompare(product)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-all ${isInCompare(product.id) ? 'border-teal-200 text-teal-600 bg-teal-50' : 'border-slate-200 text-slate-600 hover:border-teal-200'}`}>
              ⚖️ Compare
            </button>
          </div>

          {/* Delivery Info */}
          <div className="bg-slate-50 rounded-xl p-4 space-y-2 text-sm mb-6">
            <div className="flex items-center gap-2"><span>🚚</span><span className="text-slate-700">{product.shippingInformation || 'Ships in 3-5 business days'}</span></div>
            <div className="flex items-center gap-2"><span>🔄</span><span className="text-slate-700">{product.returnPolicy || '30-day return policy'}</span></div>
            <div className="flex items-center gap-2"><span>🛡️</span><span className="text-slate-700">{product.warrantyInformation || '1 year warranty'}</span></div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h3 className="text-lg font-bold text-slate-800 mb-2 font-[var(--font-heading)]">Description</h3>
            <p className="text-slate-600 leading-relaxed">{product.description}</p>
          </div>
        </div>
      </div>

      {/* Reviews */}
      {product.reviews?.length > 0 && (
        <section className="mt-12 border-t border-slate-100 pt-8">
          <h3 className="text-xl font-bold text-slate-800 mb-6 font-[var(--font-heading)]">Customer Reviews ({product.reviews.length})</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.reviews.map((review, i) => (
              <div key={i} className="bg-white rounded-xl p-4 border-l-4 border-teal-400 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-sm text-slate-800">{review.reviewerName}</span>
                  <StarRating rating={review.rating} />
                </div>
                <p className="text-sm text-slate-600">{review.comment}</p>
                <p className="text-xs text-slate-400 mt-2">{new Date(review.date).toLocaleDateString('en-IN')}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-12 border-t border-slate-100 pt-8">
          <h3 className="text-xl font-bold text-slate-800 mb-6 font-[var(--font-heading)]">You May Also Like</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
