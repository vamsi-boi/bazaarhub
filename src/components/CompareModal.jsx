import { Link } from 'react-router-dom';
import { useCompare } from '../context/CompareContext';

export default function CompareBar() {
  const { compareItems, compareCount, clearCompare, removeFromCompare } = useCompare();

  if (compareCount === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:bottom-4 md:left-auto md:right-4 md:w-auto animate-slide-up">
      <div className="bg-slate-900 text-white p-3 md:rounded-2xl shadow-2xl flex items-center gap-3">
        <div className="flex items-center gap-2">
          {compareItems.map((p) => (
            <div key={p.id} className="relative group">
              <img src={p.thumbnail} alt={p.title} className="w-10 h-10 rounded-full object-cover border-2 border-teal-400" />
              <button onClick={() => removeFromCompare(p.id)}
                className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[8px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">✕</button>
            </div>
          ))}
        </div>
        <Link to="/compare" className="px-4 py-2 bg-teal-500 hover:bg-teal-400 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap">
          Compare ({compareCount})
        </Link>
        <button onClick={clearCompare} className="text-xs text-slate-400 hover:text-white transition-colors">Clear</button>
      </div>
    </div>
  );
}
