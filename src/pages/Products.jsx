import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchProducts, fetchCategories, searchProducts, fetchProductsByCategory } from '../services/productApi';
import ProductGrid from '../components/ProductGrid';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [total, setTotal] = useState(0);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const category = searchParams.get('category') || '';
  const search = searchParams.get('search') || '';
  const sort = searchParams.get('sort') || '';
  const page = parseInt(searchParams.get('page') || '1');
  const minPrice = parseInt(searchParams.get('minPrice') || '0');
  const maxPrice = parseInt(searchParams.get('maxPrice') || '0');
  const minRating = parseInt(searchParams.get('rating') || '0');
  const PER_PAGE = 12;

  useEffect(() => { fetchCategories().then(setCategories).catch(() => {}); }, []);

  useEffect(() => {
    const load = async () => {
      setLoading(true); setError(null);
      try {
        let data;
        if (search) {
          data = await searchProducts(search, 100);
        } else if (category) {
          data = await fetchProductsByCategory(category, 100, 0);
        } else {
          data = await fetchProducts(100, 0);
        }
        setAllProducts(data.products);
        setTotal(data.products.length);
      } catch (err) { setError(err.message); }
      setLoading(false);
    };
    load();
  }, [search, category]);

  // Client-side filtering, sorting, pagination
  useEffect(() => {
    let filtered = [...allProducts];

    if (minPrice > 0) filtered = filtered.filter((p) => p.discountedPrice >= minPrice);
    if (maxPrice > 0) filtered = filtered.filter((p) => p.discountedPrice <= maxPrice);
    if (minRating > 0) filtered = filtered.filter((p) => p.rating >= minRating);

    // Sort
    if (sort === 'price_asc') filtered.sort((a, b) => a.discountedPrice - b.discountedPrice);
    else if (sort === 'price_desc') filtered.sort((a, b) => b.discountedPrice - a.discountedPrice);
    else if (sort === 'rating') filtered.sort((a, b) => b.rating - a.rating);
    else if (sort === 'discount') filtered.sort((a, b) => b.discountPercentage - a.discountPercentage);
    else if (sort === 'newest') filtered.sort((a, b) => b.id - a.id);

    setTotal(filtered.length);
    const start = (page - 1) * PER_PAGE;
    setProducts(filtered.slice(start, start + PER_PAGE));
  }, [allProducts, sort, page, minPrice, maxPrice, minRating]);

  const totalPages = Math.ceil(total / PER_PAGE);

  const updateParam = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value); else params.delete(key);
    if (key !== 'page') params.delete('page');
    setSearchParams(params);
  };

  const clearFilters = () => setSearchParams({});

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 font-[var(--font-heading)]">
            {search ? `Results for "${search}"` : category ? categories.find(c=>c.slug===category)?.name || category : 'All Products'}
          </h1>
          <p className="text-sm text-slate-500 mt-1">{total} products found</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setFiltersOpen(!filtersOpen)} className="lg:hidden flex items-center gap-1.5 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium hover:bg-slate-50">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
            Filters
          </button>
          <select value={sort} onChange={(e) => updateParam('sort', e.target.value)}
            className="px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:border-teal-500 cursor-pointer">
            <option value="">Relevance</option>
            <option value="price_asc">Price: Low → High</option>
            <option value="price_desc">Price: High → Low</option>
            <option value="rating">Rating</option>
            <option value="discount">Best Discount</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Sidebar Filters */}
        <aside className={`${filtersOpen ? 'fixed inset-0 z-50 bg-black/50 lg:static lg:bg-transparent' : 'hidden'} lg:block`}>
          <div className={`${filtersOpen ? 'fixed left-0 top-0 h-full w-72 bg-white shadow-2xl p-5 overflow-y-auto z-50 animate-slide-in-left' : ''} lg:static lg:w-64 lg:shadow-none lg:animate-none shrink-0`}>
            {filtersOpen && (
              <div className="flex items-center justify-between mb-4 lg:hidden">
                <h3 className="font-bold text-lg">Filters</h3>
                <button onClick={() => setFiltersOpen(false)} className="text-slate-400 hover:text-slate-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            )}

            <div className="bg-white rounded-2xl border border-slate-100 p-5 space-y-6 lg:sticky lg:top-20">
              {/* Categories */}
              <div>
                <h4 className="text-sm font-bold text-slate-800 mb-3">Categories</h4>
                <div className="space-y-1.5 max-h-48 overflow-y-auto">
                  {categories.map((cat) => (
                    <label key={cat.slug} className="flex items-center gap-2 cursor-pointer group">
                      <input type="radio" name="category" checked={category === cat.slug}
                        onChange={() => updateParam('category', category === cat.slug ? '' : cat.slug)}
                        className="accent-teal-600 w-3.5 h-3.5" />
                      <span className="text-sm text-slate-600 group-hover:text-teal-600 transition-colors">{cat.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h4 className="text-sm font-bold text-slate-800 mb-3">Price Range (₹)</h4>
                <div className="flex gap-2">
                  <input type="number" placeholder="Min" value={minPrice || ''} onChange={(e) => updateParam('minPrice', e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:border-teal-500" />
                  <input type="number" placeholder="Max" value={maxPrice || ''} onChange={(e) => updateParam('maxPrice', e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:border-teal-500" />
                </div>
              </div>

              {/* Rating */}
              <div>
                <h4 className="text-sm font-bold text-slate-800 mb-3">Rating</h4>
                <div className="space-y-1.5">
                  {[4, 3, 2, 1].map((r) => (
                    <label key={r} className="flex items-center gap-2 cursor-pointer group">
                      <input type="radio" name="rating" checked={minRating === r}
                        onChange={() => updateParam('rating', minRating === r ? '' : String(r))}
                        className="accent-teal-600 w-3.5 h-3.5" />
                      <span className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <svg key={i} className={`w-3.5 h-3.5 ${i < r ? 'text-amber-400' : 'text-slate-200'}`} fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                        <span className="text-xs text-slate-500 ml-1">& up</span>
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <button onClick={clearFilters} className="w-full py-2 text-sm font-medium text-teal-600 border border-teal-200 rounded-xl hover:bg-teal-50 transition-colors">
                Clear All Filters
              </button>
            </div>
          </div>
          {filtersOpen && <div className="fixed inset-0 lg:hidden" onClick={() => setFiltersOpen(false)} />}
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <ProductGrid products={products} loading={loading} error={error} onRetry={() => window.location.reload()}
            emptyMessage="No products match your filters. Try adjusting or clearing filters." />

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              <button onClick={() => updateParam('page', String(page - 1))} disabled={page <= 1}
                className="px-3 py-2 rounded-lg border border-slate-200 text-sm hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed">
                ← Prev
              </button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button key={i} onClick={() => updateParam('page', String(i + 1))}
                  className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${page === i + 1 ? 'bg-teal-600 text-white' : 'border border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
                  {i + 1}
                </button>
              )).slice(Math.max(0, page - 3), page + 2)}
              <button onClick={() => updateParam('page', String(page + 1))} disabled={page >= totalPages}
                className="px-3 py-2 rounded-lg border border-slate-200 text-sm hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed">
                Next →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
