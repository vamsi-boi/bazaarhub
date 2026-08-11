import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 animate-fade-in">
      <h1 className="text-8xl md:text-9xl font-extrabold gradient-text animate-float font-[var(--font-heading)]">404</h1>
      <div className="text-6xl my-4">🛒❓</div>
      <h2 className="text-2xl font-bold text-slate-800 mb-2">Oops! Page not found</h2>
      <p className="text-slate-500 mb-8 text-center max-w-md">The page you're looking for doesn't exist or has been moved. Let's get you back to shopping!</p>
      <div className="flex gap-3">
        <Link to="/" className="px-6 py-3 bg-teal-600 text-white font-semibold rounded-xl hover:bg-teal-700 transition-colors">Back to Home</Link>
        <Link to="/products" className="px-6 py-3 border border-teal-200 text-teal-600 font-semibold rounded-xl hover:bg-teal-50 transition-colors">Browse Products</Link>
      </div>
    </div>
  );
}
