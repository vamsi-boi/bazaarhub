import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getAddresses, saveAddresses } from '../utils/storage';
import toast from 'react-hot-toast';

function LoginForm() {
  const { login, register } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.email || !form.password) return toast.error('Please fill all fields');
    if (isLogin) { login(form.email, form.password); }
    else {
      if (!form.name) return toast.error('Please enter your name');
      register(form.name, form.email, form.password);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-100">
        <h2 className="text-2xl font-bold text-center mb-2 gradient-text font-[var(--font-heading)]">Welcome to BazaarHub</h2>
        <p className="text-center text-sm text-slate-500 mb-6">{isLogin ? 'Login to your account' : 'Create a new account'}</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <input type="text" placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none text-sm" />
          )}
          <input type="email" placeholder="Email Address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none text-sm" />
          <input type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none text-sm" />
          <button type="submit" className="w-full py-3 bg-teal-600 text-white font-semibold rounded-xl hover:bg-teal-700 transition-all hover:shadow-lg">
            {isLogin ? 'Login' : 'Register'}
          </button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-4">
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <button onClick={() => setIsLogin(!isLogin)} className="text-teal-600 font-semibold hover:text-teal-700">{isLogin ? 'Register' : 'Login'}</button>
        </p>
      </div>
    </div>
  );
}

export default function Profile() {
  const { user, isAuthenticated, logout, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [tab, setTab] = useState('profile');
  const [addresses, setAddresses] = useState(() => getAddresses());

  if (!isAuthenticated) return <LoginForm />;

  const handleSaveProfile = () => {
    updateProfile(editForm);
    setEditing(false);
  };

  const deleteAddress = (idx) => {
    const updated = addresses.filter((_, i) => i !== idx);
    saveAddresses(updated);
    setAddresses(updated);
    toast.success('Address removed');
  };

  const tabs = [
    { id: 'profile', label: '👤 Profile', icon: '👤' },
    { id: 'addresses', label: '📍 Addresses', icon: '📍' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-slate-800 mb-6 font-[var(--font-heading)]">My Account</h1>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar */}
        <div className="md:w-56 shrink-0">
          <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm space-y-1">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100 mb-2">
              <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
              <div className="min-w-0"><p className="text-sm font-semibold truncate">{user.name}</p><p className="text-xs text-slate-400 truncate">{user.email}</p></div>
            </div>
            {tabs.map((t) => (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${tab === t.id ? 'bg-teal-50 text-teal-700' : 'text-slate-600 hover:bg-slate-50'}`}>{t.label}</button>
            ))}
            <Link to="/orders" className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50">📦 My Orders</Link>
            <Link to="/wishlist" className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50">❤️ Wishlist</Link>
            <hr className="border-slate-100" />
            <button onClick={logout} className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50">🚪 Logout</button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          {tab === 'profile' && (
            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm animate-fade-in">
              <h2 className="text-lg font-bold text-slate-800 mb-4">Profile Information</h2>
              {editing ? (
                <div className="space-y-4">
                  <div><label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                    <input type="text" value={editForm.name || ''} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-teal-500" /></div>
                  <div><label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                    <input type="tel" value={editForm.phone || ''} onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-teal-500" /></div>
                  <div className="flex gap-2">
                    <button onClick={handleSaveProfile} className="px-6 py-2 bg-teal-600 text-white rounded-xl text-sm font-medium hover:bg-teal-700">Save</button>
                    <button onClick={() => setEditing(false)} className="px-6 py-2 border border-slate-200 rounded-xl text-sm font-medium hover:bg-slate-50">Cancel</button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div><span className="text-sm text-slate-500">Name:</span><p className="font-medium text-slate-800">{user.name}</p></div>
                  <div><span className="text-sm text-slate-500">Email:</span><p className="font-medium text-slate-800">{user.email}</p></div>
                  <div><span className="text-sm text-slate-500">Phone:</span><p className="font-medium text-slate-800">{user.phone || 'Not set'}</p></div>
                  <button onClick={() => { setEditing(true); setEditForm({ name: user.name, phone: user.phone }); }}
                    className="px-6 py-2 bg-teal-600 text-white rounded-xl text-sm font-medium hover:bg-teal-700 mt-2">Edit Profile</button>
                </div>
              )}
            </div>
          )}

          {tab === 'addresses' && (
            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm animate-fade-in">
              <h2 className="text-lg font-bold text-slate-800 mb-4">Saved Addresses</h2>
              {addresses.length === 0 ? (
                <p className="text-sm text-slate-500">No saved addresses. Add one during checkout.</p>
              ) : (
                <div className="space-y-3">
                  {addresses.map((addr, i) => (
                    <div key={i} className="flex items-start justify-between p-4 rounded-xl border border-slate-200">
                      <div className="text-sm text-slate-700">
                        <p className="font-semibold">{addr.fullName}</p>
                        <p>{addr.house}, {addr.street}</p>
                        <p>{addr.city}, {addr.state} - {addr.pin}</p>
                        <p className="text-slate-500">📞 {addr.mobile}</p>
                      </div>
                      <button onClick={() => deleteAddress(i)} className="text-red-500 hover:text-red-600 text-sm">Remove</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
