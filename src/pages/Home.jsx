import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchProducts, fetchCategories } from '../services/productApi';
import { getRecentlyViewed } from '../utils/storage';
import ProductGrid from '../components/ProductGrid';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [deals, setDeals] = useState([]);
  const [trending, setTrending] = useState([]);
  const [categories, setCategories] = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [prodData, catData] = await Promise.all([fetchProducts(30, 0), fetchCategories()]);
      const products = prodData.products;
      setFeatured(products.slice(0, 8));
      setDeals([...products].sort((a, b) => b.discountPercentage - a.discountPercentage).slice(0, 8));
      setTrending([...products].sort((a, b) => b.rating - a.rating).slice(0, 8));
      setCategories(catData);
      setRecentlyViewed(getRecentlyViewed().slice(0, 6));
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  useEffect(() => { loadData(); }, []);

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-700 via-teal-800 to-slate-900 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-teal-400 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-400 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
        </div>
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 bg-amber-500/20 text-amber-300 text-sm font-semibold rounded-full mb-4 animate-fade-in">🔥 Summer Sale is Live!</span>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight animate-slide-up font-[var(--font-heading)]">
              Discover <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500">Amazing Deals</span> Everyday
            </h1>
            <p className="text-lg text-teal-100 mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              Shop from thousands of products with incredible discounts. Free delivery on orders above ₹1,000.
            </p>
            <div className="flex gap-3 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <Link to="/products"
                className="px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/30 active:scale-[0.97]">
                Shop Now →
              </Link>
              <Link to="/products?sort=discount"
                className="px-8 py-3.5 border-2 border-white/30 hover:bg-white/10 rounded-xl font-semibold transition-all duration-300">
                View Deals
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-slate-800 font-[var(--font-heading)]">Shop by Category</h2>
          <Link to="/products" className="text-sm text-teal-600 hover:text-teal-700 font-medium">View All →</Link>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 hide-scrollbar">
          {loading ? Array.from({ length: 8 }).map((_, i) => <div key={i} className="skeleton w-24 h-24 rounded-2xl shrink-0" />) :
            categories.map((cat) => <CategoryCard key={cat.slug} category={cat} />)}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-slate-800 font-[var(--font-heading)]">✨ Featured Products</h2>
          <Link to="/products" className="text-sm text-teal-600 hover:text-teal-700 font-medium">View All →</Link>
        </div>
        <ProductGrid products={featured} loading={loading} error={error} onRetry={loadData} />
      </section>

      {/* Best Deals */}
      <section className="bg-gradient-to-r from-red-50 to-amber-50 py-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl md:text-2xl font-bold text-slate-800 font-[var(--font-heading)]">🔥 Best Deals</h2>
            <Link to="/products?sort=discount" className="text-sm text-teal-600 hover:text-teal-700 font-medium">View All →</Link>
          </div>
          <ProductGrid products={deals} loading={loading} error={error} onRetry={loadData} />
        </div>
      </section>

      {/* Trending */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-slate-800 font-[var(--font-heading)]">⭐ Trending Now</h2>
          <Link to="/products?sort=rating" className="text-sm text-teal-600 hover:text-teal-700 font-medium">View All →</Link>
        </div>
        <ProductGrid products={trending} loading={loading} error={error} onRetry={loadData} />
      </section>

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 py-10 border-t border-slate-100">
          <h2 className="text-xl md:text-2xl font-bold text-slate-800 mb-6 font-[var(--font-heading)]">🕐 Recently Viewed</h2>
          <div className="flex gap-4 overflow-x-auto pb-2 hide-scrollbar">
            {recentlyViewed.map((p) => <div key={p.id} className="min-w-[220px] max-w-[220px]"><ProductCard product={p} /></div>)}
          </div>
        </section>
      )}

      {/* Newsletter */}
      <section className="bg-gradient-to-r from-teal-50 to-amber-50 py-12">
        <div className="max-w-xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-slate-800 mb-2 font-[var(--font-heading)]">Stay Updated!</h2>
          <p className="text-slate-600 mb-6">Get notified about the best deals and new arrivals.</p>
          <div className="flex gap-2 max-w-md mx-auto">
            <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none" />
            <button className="px-6 py-3 bg-teal-600 text-white font-semibold rounded-xl hover:bg-teal-700 transition-colors">Subscribe</button>
          </div>
        </div>
      </section>
    </div>
  );
}
