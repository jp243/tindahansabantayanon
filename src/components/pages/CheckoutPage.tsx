import React, { useState } from 'react';
import {
  MapPin,
  CreditCard,
  Truck,
  Tag,
  ChevronRight,
  Check,
  AlertCircle,
  Loader2,
  Smartphone,
  Wallet,
  Lock,
} from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { formatPrice } from '@/data/sampleData';
import { supabase } from '@/lib/supabase';

interface CheckoutPageProps {
  onSuccess?: (orderId: string) => void;
  onBack?: () => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ onSuccess, onBack }) => {
  const { items, getSubtotal, clearCart } = useCartStore();
  const { user } = useAuthStore();

  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);
  const [couponError, setCouponError] = useState('');

  const [shippingInfo, setShippingInfo] = useState({
    name: user?.name || '',
    phone: '',
    address: '',
    city: '',
    province: '',
  });

  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'gcash' | 'paymaya' | 'card'>('cod');
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvc: '', name: '' });

  const subtotal = getSubtotal();
  const shippingFee = subtotal >= 999 ? 0 : 50;
  const discount = appliedCoupon?.discount || 0;
  const total = subtotal + shippingFee - discount;

  const handleApplyCoupon = () => {
    setCouponError('');
    if (couponCode.toUpperCase() === 'SAVE10') {
      setAppliedCoupon({ code: 'SAVE10', discount: subtotal * 0.1 });
    } else if (couponCode.toUpperCase() === 'FLAT100') {
      setAppliedCoupon({ code: 'FLAT100', discount: 100 });
    } else {
      setCouponError('Invalid coupon code');
    }
  };

  const processPayment = async () => {
    const orderId = `ORD-${Date.now()}`;
    if (paymentMethod === 'cod') return { success: true, orderId };

    const { data, error } = await supabase.functions.invoke('process-payment', {
      body: { action: 'demo_payment', amount: total, currency: 'PHP', paymentMethod, orderId }
    });

    if (error || !data?.success) throw new Error(data?.error || 'Payment failed');
    return { success: true, orderId, paymentId: data.data.paymentId };
  };

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    setPaymentError('');
    try {
      const result = await processPayment();
      if (result.success) { clearCart(); onSuccess?.(result.orderId); }
    } catch (err: any) {
      setPaymentError(err.message || 'Payment failed');
    } finally {
      setIsProcessing(false);
    }
  };

  const isShippingValid = shippingInfo.name && shippingInfo.phone && shippingInfo.address && shippingInfo.city && shippingInfo.province;
  const isCardValid = paymentMethod !== 'card' || (cardDetails.number.length >= 16 && cardDetails.expiry.length >= 5 && cardDetails.cvc.length >= 3);

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <CreditCard className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
          <button onClick={onBack} className="px-6 py-2 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600">Continue Shopping</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <button onClick={onBack} className="hover:text-orange-600">Cart</button>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-800 font-medium">Checkout</span>
        </div>

        <div className="flex items-center justify-center gap-4 mb-8">
          {[{ num: 1, label: 'Shipping' }, { num: 2, label: 'Payment' }, { num: 3, label: 'Review' }].map((s, i) => (
            <React.Fragment key={s.num}>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${step >= s.num ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                  {step > s.num ? <Check className="w-4 h-4" /> : s.num}
                </div>
                <span className={`text-sm ${step >= s.num ? 'text-gray-800 font-medium' : 'text-gray-500'}`}>{s.label}</span>
              </div>
              {i < 2 && <div className={`w-16 h-0.5 ${step > s.num ? 'bg-orange-500' : 'bg-gray-200'}`} />}
            </React.Fragment>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {step === 1 && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center gap-2 mb-6"><MapPin className="w-5 h-5 text-orange-500" /><h2 className="text-lg font-bold text-gray-800">Shipping Information</h2></div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div><label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label><input type="text" value={shippingInfo.name} onChange={(e) => setShippingInfo({ ...shippingInfo, name: e.target.value })} className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" placeholder="Juan Dela Cruz" /></div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label><input type="tel" value={shippingInfo.phone} onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })} className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" placeholder="+63 917 123 4567" /></div>
                  <div className="md:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1">Address *</label><input type="text" value={shippingInfo.address} onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })} className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" placeholder="123 Rizal Street" /></div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-1">City *</label><input type="text" value={shippingInfo.city} onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })} className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" placeholder="Makati City" /></div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-1">Province *</label><input type="text" value={shippingInfo.province} onChange={(e) => setShippingInfo({ ...shippingInfo, province: e.target.value })} className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" placeholder="Metro Manila" /></div>
                </div>
                <button onClick={() => setStep(2)} disabled={!isShippingValid} className="w-full mt-6 py-3 bg-orange-500 text-white font-bold rounded-xl hover:bg-orange-600 disabled:opacity-50">Continue to Payment</button>
              </div>
            )}

            {step === 2 && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center gap-2 mb-6"><CreditCard className="w-5 h-5 text-orange-500" /><h2 className="text-lg font-bold text-gray-800">Payment Method</h2></div>
                <div className="space-y-3">
                  {[
                    { id: 'cod', label: 'Cash on Delivery', desc: 'Pay when you receive', icon: Wallet, color: 'green' },
                    { id: 'gcash', label: 'GCash', desc: 'Pay via GCash e-wallet', icon: Smartphone, color: 'blue' },
                    { id: 'paymaya', label: 'PayMaya / Maya', desc: 'Pay via Maya e-wallet', icon: Smartphone, color: 'green' },
                    { id: 'card', label: 'Credit/Debit Card', desc: 'Visa, Mastercard, JCB', icon: CreditCard, color: 'purple' },
                  ].map((m) => (
                    <button key={m.id} onClick={() => setPaymentMethod(m.id as any)} className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${paymentMethod === m.id ? 'border-orange-500 bg-orange-50' : 'border-gray-200 hover:border-gray-300'}`}>
                      <div className={`w-12 h-12 bg-${m.color}-100 rounded-xl flex items-center justify-center`}><m.icon className={`w-6 h-6 text-${m.color}-600`} /></div>
                      <div className="flex-1 text-left"><p className="font-semibold text-gray-800">{m.label}</p><p className="text-sm text-gray-500">{m.desc}</p></div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === m.id ? 'border-orange-500 bg-orange-500' : 'border-gray-300'}`}>{paymentMethod === m.id && <Check className="w-3 h-3 text-white" />}</div>
                    </button>
                  ))}
                </div>
                {paymentMethod === 'card' && (
                  <div className="mt-6 p-4 bg-gray-50 rounded-xl space-y-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600"><Lock className="w-4 h-4" /><span>Secure & encrypted</span></div>
                    <div><label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label><input type="text" value={cardDetails.number} onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value.replace(/\D/g, '').slice(0, 16) })} className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" placeholder="4242 4242 4242 4242" /></div>
                    <div className="grid grid-cols-2 gap-4">
                      <div><label className="block text-sm font-medium text-gray-700 mb-1">Expiry</label><input type="text" value={cardDetails.expiry} onChange={(e) => { let v = e.target.value.replace(/\D/g, '').slice(0, 4); if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2); setCardDetails({ ...cardDetails, expiry: v }); }} className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" placeholder="MM/YY" /></div>
                      <div><label className="block text-sm font-medium text-gray-700 mb-1">CVC</label><input type="text" value={cardDetails.cvc} onChange={(e) => setCardDetails({ ...cardDetails, cvc: e.target.value.replace(/\D/g, '').slice(0, 4) })} className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" placeholder="123" /></div>
                    </div>
                  </div>
                )}
                <div className="flex gap-3 mt-6">
                  <button onClick={() => setStep(1)} className="flex-1 py-3 border border-gray-300 text-gray-700 font-bold rounded-xl hover:bg-gray-50">Back</button>
                  <button onClick={() => setStep(3)} disabled={!isCardValid} className="flex-1 py-3 bg-orange-500 text-white font-bold rounded-xl hover:bg-orange-600 disabled:opacity-50">Review Order</button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                {paymentError && <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3"><AlertCircle className="w-5 h-5 text-red-500" /><p className="text-red-700">{paymentError}</p></div>}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <div className="flex items-center justify-between mb-4"><div className="flex items-center gap-2"><Truck className="w-5 h-5 text-orange-500" /><h3 className="font-bold text-gray-800">Shipping</h3></div><button onClick={() => setStep(1)} className="text-sm text-orange-600 hover:underline">Edit</button></div>
                  <p className="font-medium text-gray-800">{shippingInfo.name}</p><p className="text-gray-600">{shippingInfo.phone}</p><p className="text-gray-600">{shippingInfo.address}, {shippingInfo.city}, {shippingInfo.province}</p>
                </div>
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <div className="flex items-center justify-between mb-4"><div className="flex items-center gap-2"><CreditCard className="w-5 h-5 text-orange-500" /><h3 className="font-bold text-gray-800">Payment</h3></div><button onClick={() => setStep(2)} className="text-sm text-orange-600 hover:underline">Edit</button></div>
                  <p className="text-gray-600">{paymentMethod === 'cod' ? 'Cash on Delivery' : paymentMethod === 'gcash' ? 'GCash' : paymentMethod === 'paymaya' ? 'PayMaya' : `Card ****${cardDetails.number.slice(-4)}`}</p>
                </div>
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h3 className="font-bold text-gray-800 mb-4">Items ({items.length})</h3>
                  {items.map((item) => (<div key={item.id} className="flex gap-4 mb-3"><img src={item.product.images?.[0]?.url} alt="" className="w-16 h-16 object-cover rounded-lg" /><div className="flex-1"><p className="font-medium text-gray-800">{item.product.name}</p><p className="text-sm text-gray-500">Qty: {item.quantity}</p></div><p className="font-semibold text-orange-600">{formatPrice(item.unitPrice * item.quantity)}</p></div>))}
                </div>
                <button onClick={handlePlaceOrder} disabled={isProcessing} className="w-full py-4 bg-orange-500 text-white font-bold rounded-xl hover:bg-orange-600 disabled:opacity-70 flex items-center justify-center gap-2">
                  {isProcessing ? <><Loader2 className="w-5 h-5 animate-spin" />Processing...</> : `Pay ${formatPrice(total)}`}
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
              <h3 className="font-bold text-gray-800 mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4 max-h-48 overflow-y-auto">
                {items.map((item) => (<div key={item.id} className="flex gap-3"><img src={item.product.images?.[0]?.url} alt="" className="w-12 h-12 object-cover rounded-lg" /><div className="flex-1 min-w-0"><p className="text-sm font-medium text-gray-800 truncate">{item.product.name}</p><p className="text-xs text-gray-500">x{item.quantity}</p></div><p className="text-sm font-semibold">{formatPrice(item.unitPrice * item.quantity)}</p></div>))}
              </div>
              <div className="border-t pt-4 mb-4">
                <div className="flex gap-2"><div className="relative flex-1"><Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" /><input type="text" value={couponCode} onChange={(e) => setCouponCode(e.target.value)} placeholder="Coupon" className="w-full pl-10 pr-4 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" /></div><button onClick={handleApplyCoupon} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200">Apply</button></div>
                {couponError && <p className="text-xs text-red-500 mt-1">{couponError}</p>}
                {appliedCoupon && <p className="text-xs text-green-600 mt-1">-{formatPrice(appliedCoupon.discount)}</p>}
                <p className="text-xs text-gray-400 mt-1">Try: SAVE10 or FLAT100</p>
              </div>
              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-sm"><span className="text-gray-600">Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-gray-600">Shipping</span><span className={shippingFee === 0 ? 'text-green-600' : ''}>{shippingFee === 0 ? 'FREE' : formatPrice(shippingFee)}</span></div>
                {discount > 0 && <div className="flex justify-between text-sm text-green-600"><span>Discount</span><span>-{formatPrice(discount)}</span></div>}
                <div className="flex justify-between text-lg font-bold pt-2 border-t"><span>Total</span><span className="text-orange-600">{formatPrice(total)}</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
