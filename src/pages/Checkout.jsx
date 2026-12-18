import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/delivery';
import { saveOrder, getAddresses, saveAddresses } from '../utils/storage';
import toast from 'react-hot-toast';

const INDIAN_STATES = ['Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal','Delhi'];

const STEPS = ['Address', 'Summary', 'Payment'];

export default function Checkout() {
  const navigate = useNavigate();
  const { cartItems, cartCount, subtotal, totalDiscount, deliveryCharge, finalTotal, clearCart } = useCart();
  const [step, setStep] = useState(0);
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedAddressIdx, setSelectedAddressIdx] = useState(-1);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [address, setAddress] = useState({ fullName: '', mobile: '', house: '', street: '', city: '', state: '', pin: '' });
  const [errors, setErrors] = useState({});

  // Set when an order is placed, so clearing the cart doesn't redirect to the empty cart page
  const orderPlaced = useRef(false);

  useEffect(() => {
    if (cartCount === 0 && !orderPlaced.current) navigate('/cart');
    setSavedAddresses(getAddresses());
  }, [cartCount, navigate]);

  const validateAddress = () => {
    const e = {};
    if (!address.fullName.trim()) e.fullName = 'Required';
    if (!/^\d{10}$/.test(address.mobile)) e.mobile = 'Enter valid 10-digit number';
    if (!address.house.trim()) e.house = 'Required';
    if (!address.street.trim()) e.street = 'Required';
    if (!address.city.trim()) e.city = 'Required';
    if (!address.state) e.state = 'Required';
    if (!/^\d{6}$/.test(address.pin)) e.pin = 'Enter valid 6-digit PIN';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (step === 0) {
      if (selectedAddressIdx >= 0) {
        setAddress(savedAddresses[selectedAddressIdx]);
        setStep(1);
      } else if (validateAddress()) {
        const addrs = [...savedAddresses, address];
        saveAddresses(addrs);
        setSavedAddresses(addrs);
        setStep(1);
      }
    } else if (step === 1) {
      setStep(2);
    }
  };

  const handlePlaceOrder = () => {
    const orderId = `BH-2026-${String(Math.floor(Math.random() * 100000)).padStart(5, '0')}`;
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 5 + Math.floor(Math.random() * 3));

    const order = {
      orderId,
      items: cartItems,
      subtotal: Math.round(subtotal),
      discount: Math.round(totalDiscount),
      deliveryCharge,
      total: Math.round(finalTotal),
      address,
      paymentMethod,
      date: new Date().toISOString(),
      estimatedDelivery: deliveryDate.toISOString(),
      status: 'Processing',
    };
    saveOrder(order);
    orderPlaced.current = true;
    clearCart();
    toast.success('Order placed successfully!');
    navigate(`/order-success?orderId=${orderId}`);
  };

  const InputField = ({ label, name, type = 'text', placeholder, maxLength }) => (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
      <input type={type} value={address[name]} maxLength={maxLength}
        onChange={(e) => setAddress({ ...address, [name]: e.target.value })}
        placeholder={placeholder}
        className={`w-full px-4 py-2.5 rounded-xl border ${errors[name] ? 'border-red-400 bg-red-50' : 'border-slate-200'} focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-sm`} />
      {errors[name] && <p className="text-xs text-red-500 mt-1">{errors[name]}</p>}
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Steps */}
      <div className="flex items-center justify-center mb-8">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors
              ${i < step ? 'bg-teal-600 text-white' : i === step ? 'bg-teal-600 text-white animate-pulse-glow' : 'bg-slate-200 text-slate-500'}`}>
              {i < step ? '✓' : i + 1}
            </div>
            <span className={`ml-2 text-sm font-medium ${i <= step ? 'text-teal-700' : 'text-slate-400'}`}>{s}</span>
            {i < STEPS.length - 1 && <div className={`w-12 sm:w-20 h-0.5 mx-2 ${i < step ? 'bg-teal-500' : 'bg-slate-200'}`} />}
          </div>
        ))}
      </div>

      {/* Step 1: Address */}
      {step === 0 && (
        <div className="animate-fade-in">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Delivery Address</h2>

          {savedAddresses.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-slate-600 mb-3">Saved Addresses</h3>
              <div className="space-y-3">
                {savedAddresses.map((addr, i) => (
                  <label key={i} className={`block p-4 rounded-xl border cursor-pointer transition-all ${selectedAddressIdx === i ? 'border-teal-500 bg-teal-50' : 'border-slate-200 hover:border-teal-300'}`}>
                    <input type="radio" name="savedAddr" checked={selectedAddressIdx === i}
                      onChange={() => { setSelectedAddressIdx(i); setAddress(addr); }}
                      className="accent-teal-600 mr-2" />
                    <span className="text-sm text-slate-700">{addr.fullName}, {addr.house}, {addr.street}, {addr.city}, {addr.state} - {addr.pin}</span>
                  </label>
                ))}
              </div>
              <button onClick={() => setSelectedAddressIdx(-1)} className="text-sm text-teal-600 font-medium mt-2 hover:text-teal-700">+ Add New Address</button>
            </div>
          )}

          {selectedAddressIdx < 0 && (
            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField label="Full Name" name="fullName" placeholder="John Doe" />
                <InputField label="Mobile Number" name="mobile" type="tel" placeholder="9876543210" maxLength={10} />
                <InputField label="House / Flat No." name="house" placeholder="Flat 402, Tower B" />
                <InputField label="Street / Area" name="street" placeholder="MG Road, Banjara Hills" />
                <InputField label="City" name="city" placeholder="Hyderabad" />
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">State</label>
                  <select value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border ${errors.state ? 'border-red-400' : 'border-slate-200'} focus:border-teal-500 outline-none text-sm bg-white`}>
                    <option value="">Select State</option>
                    {INDIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {errors.state && <p className="text-xs text-red-500 mt-1">{errors.state}</p>}
                </div>
                <InputField label="PIN Code" name="pin" type="tel" placeholder="500034" maxLength={6} />
              </div>
            </div>
          )}

          <button onClick={handleNext} className="mt-6 px-8 py-3 bg-teal-600 text-white font-semibold rounded-xl hover:bg-teal-700 transition-colors">Continue →</button>
        </div>
      )}

      {/* Step 2: Summary */}
      {step === 1 && (
        <div className="animate-fade-in">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Order Summary</h2>
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm divide-y divide-slate-100">
            {cartItems.map(({ product, quantity }) => (
              <div key={product.id} className="flex items-center gap-4 p-4">
                <img src={product.thumbnail} alt={product.title} className="w-14 h-14 rounded-lg object-contain bg-slate-50 p-1" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">{product.title}</p>
                  <p className="text-xs text-slate-500">Qty: {quantity}</p>
                </div>
                <span className="text-sm font-bold text-slate-900">₹{formatPrice(Math.round(product.discountedPrice * quantity))}</span>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-slate-600">Subtotal</span><span>₹{formatPrice(Math.round(subtotal))}</span></div>
            <div className="flex justify-between"><span className="text-slate-600">Discount</span><span className="text-green-600">−₹{formatPrice(Math.round(totalDiscount))}</span></div>
            <div className="flex justify-between"><span className="text-slate-600">Delivery</span><span className={deliveryCharge === 0 ? 'text-green-600' : ''}>{deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}</span></div>
            <hr className="border-slate-200" />
            <div className="flex justify-between text-lg font-bold"><span>Total</span><span>₹{formatPrice(Math.round(finalTotal))}</span></div>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 mt-4 text-sm text-slate-700">
            <p className="font-semibold mb-1">Delivery Address:</p>
            <p>{address.fullName}, {address.house}, {address.street}, {address.city}, {address.state} - {address.pin}</p>
            <p>📞 {address.mobile}</p>
          </div>

          <div className="flex gap-3 mt-6">
            <button onClick={() => setStep(0)} className="px-6 py-3 border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 font-medium">← Edit Address</button>
            <button onClick={handleNext} className="px-8 py-3 bg-teal-600 text-white font-semibold rounded-xl hover:bg-teal-700 transition-colors">Continue to Payment →</button>
          </div>
        </div>
      )}

      {/* Step 3: Payment */}
      {step === 2 && (
        <div className="animate-fade-in">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Payment Method</h2>
          <div className="space-y-3">
            {[
              { id: 'cod', icon: '💵', label: 'Cash on Delivery', desc: 'Pay when you receive' },
              { id: 'upi', icon: '📱', label: 'UPI (Demo)', desc: 'Pay via UPI' },
              { id: 'card', icon: '💳', label: 'Credit / Debit Card (Demo)', desc: 'Visa, Mastercard, RuPay' },
              { id: 'wallet', icon: '👛', label: 'BazaarHub Wallet', desc: 'Balance: ₹5,000' },
            ].map((pm) => (
              <label key={pm.id} className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all
                ${paymentMethod === pm.id ? 'border-teal-500 bg-teal-50 shadow-sm' : 'border-slate-200 hover:border-teal-300'}`}>
                <input type="radio" name="payment" checked={paymentMethod === pm.id}
                  onChange={() => setPaymentMethod(pm.id)} className="accent-teal-600" />
                <span className="text-2xl">{pm.icon}</span>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{pm.label}</p>
                  <p className="text-xs text-slate-500">{pm.desc}</p>
                </div>
              </label>
            ))}
          </div>

          {paymentMethod === 'upi' && (
            <div className="mt-4 bg-white rounded-xl border border-slate-200 p-4">
              <input type="text" placeholder="Enter UPI ID (e.g., name@upi)" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-teal-500" />
            </div>
          )}

          {paymentMethod === 'card' && (
            <div className="mt-4 bg-white rounded-xl border border-slate-200 p-4 space-y-3">
              <input type="text" placeholder="Card Number" maxLength={19} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-teal-500" />
              <div className="grid grid-cols-2 gap-3">
                <input type="text" placeholder="MM/YY" maxLength={5} className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-teal-500" />
                <input type="text" placeholder="CVV" maxLength={4} className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-teal-500" />
              </div>
            </div>
          )}

          <div className="flex gap-3 mt-6">
            <button onClick={() => setStep(1)} className="px-6 py-3 border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 font-medium">← Back</button>
            <button onClick={handlePlaceOrder}
              className="flex-1 py-3.5 bg-teal-600 text-white font-bold rounded-xl hover:bg-teal-700 transition-all hover:shadow-lg text-lg active:scale-[0.98]">
              Place Order • ₹{formatPrice(Math.round(finalTotal))}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
