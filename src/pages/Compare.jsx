import { Link } from 'react-router-dom';
import { useCompare } from '../context/CompareContext';
import { formatPrice } from '../utils/delivery';
import { StarRating } from '../components/ProductCard';

export default function Compare() {
  const { compareItems, removeFromCompare, clearCompare, compareCount } = useCompare();

  if (compareCount === 0) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 animate-fade-in px-4">
      <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center"><span className="text-4xl">⚖️</span></div>
      <h2 className="text-xl font-bold text-slate-800">No products to compare</h2>
      <p className="text-sm text-slate-500">Add products using the compare checkbox on product cards.</p>
      <Link to="/products" className="px-6 py-3 bg-teal-600 text-white font-semibold rounded-xl hover:bg-teal-700">Browse Products</Link>
    </div>
  );

  const rows = [
    { label: 'Price', render: (p) => `₹${formatPrice(p.price)}` },
    { label: 'Discounted Price', render: (p) => `₹${formatPrice(p.discountedPrice)}`, best: 'min', key: 'discountedPrice' },
    { label: 'Discount', render: (p) => `${Math.round(p.discountPercentage)}%`, best: 'max', key: 'discountPercentage' },
    { label: 'Rating', render: (p) => p.rating?.toFixed(1), best: 'max', key: 'rating' },
    { label: 'Brand', render: (p) => p.brand || '—' },
    { label: 'Category', render: (p) => p.category },
    { label: 'Stock', render: (p) => p.stock },
    { label: 'Availability', render: (p) => p.availabilityStatus || (p.stock > 0 ? 'In Stock' : 'Out of Stock') },
  ];

  const getBestIndex = (row) => {
    if (!row.best || !row.key) return -1;
    let bestIdx = 0;
    for (let i = 1; i < compareItems.length; i++) {
      if (row.best === 'max' && compareItems[i][row.key] > compareItems[bestIdx][row.key]) bestIdx = i;
      if (row.best === 'min' && compareItems[i][row.key] < compareItems[bestIdx][row.key]) bestIdx = i;
    }
    return bestIdx;
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800 font-[var(--font-heading)]">⚖️ Compare Products ({compareCount})</h1>
        <div className="flex gap-2">
          {compareCount < 3 && <Link to="/products" className="px-4 py-2 border border-teal-200 text-teal-600 rounded-xl text-sm font-medium hover:bg-teal-50">+ Add More</Link>}
          <button onClick={clearCompare} className="px-4 py-2 border border-red-200 text-red-500 rounded-xl text-sm font-medium hover:bg-red-50">Clear All</button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full min-w-[600px]">
          <thead>
            <tr className="border-b border-slate-100">
              <th className="p-4 text-left text-sm font-medium text-slate-500 w-36">Product</th>
              {compareItems.map((p) => (
                <th key={p.id} className="p-4 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <Link to={`/products/${p.id}`}>
                      <img src={p.thumbnail} alt={p.title} className="w-20 h-20 object-contain rounded-xl bg-slate-50 p-2 hover:scale-110 transition-transform" />
                    </Link>
                    <Link to={`/products/${p.id}`} className="text-sm font-semibold text-slate-800 hover:text-teal-600 line-clamp-2 max-w-[160px]">{p.title}</Link>
                    <button onClick={() => removeFromCompare(p.id)} className="text-xs text-red-500 hover:text-red-600">Remove</button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, ri) => {
              const bestIdx = getBestIndex(row);
              return (
                <tr key={ri} className="border-b border-slate-50 hover:bg-slate-50/50">
                  <td className="p-4 text-sm font-medium text-slate-600">{row.label}</td>
                  {compareItems.map((p, ci) => (
                    <td key={p.id} className={`p-4 text-center text-sm ${ci === bestIdx ? 'text-green-600 font-bold bg-green-50/50' : 'text-slate-700'}`}>
                      {row.label === 'Rating' ? <div className="flex justify-center"><StarRating rating={p.rating} /></div> : row.render(p)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
