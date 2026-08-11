import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchProducts } from '../services/productApi';
import { getSearchHistory, addToSearchHistory, clearSearchHistory } from '../utils/storage';
import { formatPrice } from '../utils/delivery';

export default function SearchBar({ className = '', onMobileClose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const wrapperRef = useRef(null);
  const timerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    setHistory(getSearchHistory());
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) setShowDropdown(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!query.trim()) { setResults([]); return; }
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(async () => {
      setLoading(true);
      try {
        const data = await searchProducts(query, 6);
        setResults(data.products);
      } catch { setResults([]); }
      setLoading(false);
    }, 300);
    return () => clearTimeout(timerRef.current);
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    addToSearchHistory(query.trim());
    setShowDropdown(false);
    navigate(`/products?search=${encodeURIComponent(query.trim())}`);
    onMobileClose?.();
  };

  const handleProductClick = (id) => {
    addToSearchHistory(query.trim());
    setShowDropdown(false);
    setQuery('');
    navigate(`/products/${id}`);
    onMobileClose?.();
  };

  const handleHistoryClick = (term) => {
    setQuery(term);
    setShowDropdown(true);
    navigate(`/products?search=${encodeURIComponent(term)}`);
    onMobileClose?.();
  };

  return (
    <div ref={wrapperRef} className={`relative ${className}`}>
      <form onSubmit={handleSubmit} className="relative">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text" value={query} placeholder="Search products, brands, categories..."
          onChange={(e) => { setQuery(e.target.value); setShowDropdown(true); }}
          onFocus={() => setShowDropdown(true)}
          className="w-full pl-10 pr-10 py-2.5 bg-slate-100 rounded-xl border border-slate-200 focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-sm"
        />
        {query && (
          <button type="button" onClick={() => { setQuery(''); setResults([]); }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        )}
      </form>

      {showDropdown && (
        <div className="absolute top-full mt-2 w-full bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden z-50 animate-slide-down">
          {loading && <div className="p-4 text-center text-sm text-slate-500">Searching...</div>}

          {!loading && results.length > 0 && (
            <div className="max-h-80 overflow-y-auto">
              {results.map((p) => (
                <button key={p.id} onClick={() => handleProductClick(p.id)}
                  className="w-full flex items-center gap-3 p-3 hover:bg-slate-50 transition-colors text-left">
                  <img src={p.thumbnail} alt={p.title} className="w-10 h-10 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{p.title}</p>
                    <p className="text-xs text-teal-600 font-semibold">₹{formatPrice(p.discountedPrice)}</p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {!loading && query && results.length === 0 && (
            <div className="p-4 text-center text-sm text-slate-500">No products found</div>
          )}

          {!query && history.length > 0 && (
            <div>
              <div className="flex items-center justify-between px-3 py-2 border-b border-slate-100">
                <span className="text-xs font-semibold text-slate-500 uppercase">Recent Searches</span>
                <button onClick={() => { clearSearchHistory(); setHistory([]); }}
                  className="text-xs text-teal-600 hover:text-teal-700">Clear</button>
              </div>
              {history.map((term, i) => (
                <button key={i} onClick={() => handleHistoryClick(term)}
                  className="w-full flex items-center gap-2 px-3 py-2 hover:bg-slate-50 text-sm text-slate-700 text-left">
                  <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  {term}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
