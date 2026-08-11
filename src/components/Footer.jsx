import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-12 pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 pt-12 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-extrabold gradient-text mb-3 font-[var(--font-heading)]">BazaarHub</h3>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">Your Marketplace, Reimagined. Shop thousands of products with amazing deals and free delivery.</p>
            <div className="flex gap-3">
              {['Twitter', 'GitHub', 'LinkedIn'].map((s) => (
                <span key={s} className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs text-slate-400 hover:bg-teal-600 hover:text-white transition-colors cursor-pointer">{s[0]}</span>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white mb-3 uppercase tracking-wider">Quick Links</h4>
            <div className="space-y-2">
              {[{ to: '/', l: 'Home' }, { to: '/products', l: 'Products' }, { to: '/cart', l: 'Cart' }, { to: '/wishlist', l: 'Wishlist' }, { to: '/orders', l: 'Orders' }].map((lnk) => (
                <Link key={lnk.to} to={lnk.to} className="block text-sm text-slate-400 hover:text-teal-400 transition-colors">{lnk.l}</Link>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-sm font-bold text-white mb-3 uppercase tracking-wider">Categories</h4>
            <div className="space-y-2">
              {['Smartphones', 'Laptops', 'Beauty', 'Furniture', 'Groceries', 'Fashion'].map((cat) => (
                <Link key={cat} to={`/products?category=${cat.toLowerCase()}`} className="block text-sm text-slate-400 hover:text-teal-400 transition-colors">{cat}</Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold text-white mb-3 uppercase tracking-wider">Contact</h4>
            <div className="space-y-2 text-sm text-slate-400">
              <p>📧 support@bazaarhub.com</p>
              <p>📞 +91 98765 43210</p>
              <p>📍 Hyderabad, India</p>
            </div>
            <div className="mt-4">
              <p className="text-xs text-slate-500 mb-2">Newsletter</p>
              <div className="flex">
                <input type="email" placeholder="Your email" className="flex-1 px-3 py-2 bg-slate-800 rounded-l-lg text-sm text-white border border-slate-700 focus:border-teal-500 outline-none" />
                <button className="px-4 py-2 bg-teal-600 text-white text-sm font-medium rounded-r-lg hover:bg-teal-500 transition-colors">Go</button>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-slate-800 mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">&copy; 2026 BazaarHub. All rights reserved.</p>
          <div className="flex items-center gap-3">
            {['VISA', 'MC', 'UPI', 'RuPay'].map((m) => (
              <span key={m} className="text-[10px] font-bold bg-slate-800 text-slate-400 px-2 py-1 rounded">{m}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
