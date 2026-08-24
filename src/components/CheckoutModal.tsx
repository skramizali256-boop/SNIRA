import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  X, 
  ShieldCheck, 
  CreditCard, 
  Smartphone, 
  Building2, 
  Banknote, 
  CheckCircle2, 
  ArrowRight, 
  Truck, 
  Mail, 
  FileText, 
  Lock, 
  Sparkles 
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Order } from '../types';

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cart,
    cartSubtotal,
    cartGst,
    cartShipping,
    couponDiscount,
    cartTotal,
    appliedCoupon,
    placeOrder,
    user,
    setEmailReceiptModalOrder
  } = useApp();

  const [step, setStep] = useState<'details' | 'payment' | 'success'>('details');
  
  // Shipping details state
  const [fullName, setFullName] = useState(user?.name || 'Ananya Sen');
  const [phone, setPhone] = useState(user?.phone || '+91 98765 43210');
  const [street, setStreet] = useState(user?.addresses[0]?.street || 'Flat 4B, Silver Oak Heights, Salt Lake Sector 2');
  const [city, setCity] = useState(user?.addresses[0]?.city || 'Kolkata');
  const [state, setState] = useState(user?.addresses[0]?.state || 'West Bengal');
  const [pincode, setPincode] = useState(user?.addresses[0]?.pincode || '700091');

  // Payment state
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card' | 'NetBanking' | 'COD'>('UPI');
  const [upiId, setUpiId] = useState('ananya@okhdfcbank');
  const [cardNumber, setCardNumber] = useState('4532 8921 4452 9012');
  const [cardHolder, setCardHolder] = useState('ANANYA SEN');
  const [cardExpiry, setCardExpiry] = useState('09/29');
  const [cardCvv, setCardCvv] = useState('842');
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  if (!isCheckoutOpen) return null;

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handlePlaceOrder = () => {
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);

      const placed = placeOrder(
        {
          fullName,
          phone,
          street,
          city,
          state,
          pincode,
        },
        paymentMethod,
        paymentMethod === 'UPI' ? upiId : paymentMethod === 'Card' ? `card_ends_${cardNumber.slice(-4)}` : undefined
      );

      setConfirmedOrder(placed);
      setStep('success');

      // Trigger Celebration Confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // Safe fallback
      }
    }, 1200);
  };

  return (
    <div 
      id="checkout-modal-backdrop"
      className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
    >
      <div 
        id="checkout-modal-container"
        className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[92vh] overflow-y-auto border border-stone-200"
      >
        {/* Header */}
        <div className="p-4 bg-stone-900 text-stone-100 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-amber-400" />
            <h3 className="font-serif text-base font-bold tracking-wide">
              {step === 'success' ? 'Order Confirmed!' : 'SNIRA Fast Secure Checkout'}
            </h3>
          </div>
          <button
            onClick={() => {
              setIsCheckoutOpen(false);
              setStep('details');
            }}
            className="p-1 rounded-full text-stone-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Steps Breadcrumb */}
        {step !== 'success' && (
          <div className="flex border-b border-stone-200 bg-stone-50 text-xs font-medium">
            <div className={`flex-1 py-2.5 px-4 text-center border-r border-stone-200 ${step === 'details' ? 'bg-amber-100 text-amber-950 font-bold' : 'text-stone-500'}`}>
              1. Delivery Address
            </div>
            <div className={`flex-1 py-2.5 px-4 text-center ${step === 'payment' ? 'bg-amber-100 text-amber-950 font-bold' : 'text-stone-500'}`}>
              2. Payment Gateway
            </div>
          </div>
        )}

        <div className="p-6">
          {/* STEP 1: DELIVERY ADDRESS */}
          {step === 'details' && (
            <form onSubmit={handleDetailsSubmit} className="space-y-4 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-stone-200">
                <span className="font-bold text-stone-900 text-sm">Shipping Destination</span>
                <span className="text-stone-500 text-[11px]">Zero-damage transit packaging</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">Full Name</label>
                  <input
                    required
                    type="text"
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-stone-300 focus:outline-none focus:border-amber-600"
                  />
                </div>
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">Phone Number (For Tracking SMS)</label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-stone-300 focus:outline-none focus:border-amber-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-700 font-semibold mb-1">Street Address / Apartment / Landmark</label>
                <input
                  required
                  type="text"
                  value={street}
                  onChange={e => setStreet(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-stone-300 focus:outline-none focus:border-amber-600"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">City</label>
                  <input
                    required
                    type="text"
                    value={city}
                    onChange={e => setCity(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-stone-300 focus:outline-none focus:border-amber-600"
                  />
                </div>
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">State</label>
                  <input
                    required
                    type="text"
                    value={state}
                    onChange={e => setState(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-stone-300 focus:outline-none focus:border-amber-600"
                  />
                </div>
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">Pincode</label>
                  <input
                    required
                    type="text"
                    value={pincode}
                    onChange={e => setPincode(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-stone-300 focus:outline-none focus:border-amber-600"
                  />
                </div>
              </div>

              {/* Order summary mini bar */}
              <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex items-center justify-between">
                <div>
                  <span className="text-stone-500">Items ({cart.reduce((s, i) => s + i.quantity, 0)})</span>
                  <span className="block font-bold text-stone-900 text-sm font-serif">Total: ₹{cartTotal}</span>
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-amber-700 hover:bg-amber-800 text-white font-bold rounded-xl flex items-center gap-1.5 transition-colors shadow-sm"
                >
                  <span>Continue to Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: PAYMENT GATEWAY */}
          {step === 'payment' && (
            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-stone-200">
                <span className="font-bold text-stone-900 text-sm">Choose Payment Method</span>
                <button 
                  onClick={() => setStep('details')}
                  className="text-amber-800 hover:underline text-[11px]"
                >
                  Edit Address
                </button>
              </div>

              {/* Payment Tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('UPI')}
                  className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 transition-all ${
                    paymentMethod === 'UPI'
                      ? 'border-amber-600 bg-amber-50 text-amber-950 font-bold shadow-xs'
                      : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  <Smartphone className="w-5 h-5 text-amber-700" />
                  <span>UPI / QR</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('Card')}
                  className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 transition-all ${
                    paymentMethod === 'Card'
                      ? 'border-amber-600 bg-amber-50 text-amber-950 font-bold shadow-xs'
                      : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-amber-700" />
                  <span>Cards</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('NetBanking')}
                  className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 transition-all ${
                    paymentMethod === 'NetBanking'
                      ? 'border-amber-600 bg-amber-50 text-amber-950 font-bold shadow-xs'
                      : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  <Building2 className="w-5 h-5 text-amber-700" />
                  <span>Net Banking</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('COD')}
                  className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 transition-all ${
                    paymentMethod === 'COD'
                      ? 'border-amber-600 bg-amber-50 text-amber-950 font-bold shadow-xs'
                      : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  <Banknote className="w-5 h-5 text-amber-700" />
                  <span>Cash on Delivery</span>
                </button>
              </div>

              {/* UPI Form */}
              {paymentMethod === 'UPI' && (
                <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-3">
                  <label className="block text-stone-700 font-semibold">Enter UPI Virtual Payment Address (VPA)</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={upiId}
                      onChange={e => setUpiId(e.target.value)}
                      placeholder="e.g. yourname@oksbi / mobilenumber@paytm"
                      className="flex-1 p-2.5 rounded-lg border border-stone-300 bg-white focus:outline-none focus:border-amber-600 text-xs"
                    />
                    <button
                      type="button"
                      className="px-3 py-2 bg-emerald-700 text-white rounded-lg font-semibold text-xs"
                    >
                      Verify VPA
                    </button>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-stone-500 pt-1">
                    <span>Supported apps:</span>
                    <span className="font-semibold text-stone-700">Google Pay • PhonePe • Paytm • CRED • Amazon Pay</span>
                  </div>
                </div>
              )}

              {/* Card Form */}
              {paymentMethod === 'Card' && (
                <div className="p-4 bg-stone-900 text-stone-100 rounded-xl space-y-3">
                  <div className="flex justify-between items-center text-amber-400 font-mono text-[11px]">
                    <span>SNIRA SECURE CARD PAYMENT</span>
                    <Lock className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <label className="block text-stone-400 text-[10px] uppercase">Card Number</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={e => setCardNumber(e.target.value)}
                      className="w-full p-2 bg-stone-800 border border-stone-700 rounded text-amber-200 font-mono text-sm tracking-wider focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-stone-400 text-[10px] uppercase">Cardholder Name</label>
                      <input
                        type="text"
                        value={cardHolder}
                        onChange={e => setCardHolder(e.target.value)}
                        className="w-full p-1.5 bg-stone-800 border border-stone-700 rounded text-stone-200 text-xs uppercase"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <div>
                        <label className="block text-stone-400 text-[10px] uppercase">Expiry</label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={e => setCardExpiry(e.target.value)}
                          className="w-full p-1.5 bg-stone-800 border border-stone-700 rounded text-stone-200 text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-stone-400 text-[10px] uppercase">CVV</label>
                        <input
                          type="password"
                          maxLength={4}
                          value={cardCvv}
                          onChange={e => setCardCvv(e.target.value)}
                          className="w-full p-1.5 bg-stone-800 border border-stone-700 rounded text-stone-200 text-xs font-mono"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* NetBanking Form */}
              {paymentMethod === 'NetBanking' && (
                <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
                  <label className="block text-stone-700 font-semibold">Select Your Bank</label>
                  <select
                    value={selectedBank}
                    onChange={e => setSelectedBank(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-stone-300 bg-white focus:outline-none focus:border-amber-600 text-xs"
                  >
                    <option value="HDFC Bank">HDFC Bank</option>
                    <option value="State Bank of India">State Bank of India (SBI)</option>
                    <option value="ICICI Bank">ICICI Bank</option>
                    <option value="Axis Bank">Axis Bank</option>
                    <option value="Kotak Mahindra Bank">Kotak Mahindra Bank</option>
                    <option value="Punjab National Bank">Punjab National Bank</option>
                  </select>
                </div>
              )}

              {/* COD Form */}
              {paymentMethod === 'COD' && (
                <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 space-y-1">
                  <p className="font-bold">Cash on Delivery Selected</p>
                  <p className="text-[11px] text-amber-800">
                    Pay with cash or UPI QR directly to the delivery executive when your parcel arrives.
                  </p>
                </div>
              )}

              {/* Final Amount & Pay Button */}
              <div className="pt-3 border-t border-stone-200 flex items-center justify-between">
                <div>
                  <span className="text-stone-500 text-[11px]">Final Payable:</span>
                  <span className="block font-bold text-stone-900 text-base font-serif">₹{cartTotal}</span>
                </div>

                <button
                  id="final-pay-btn"
                  onClick={handlePlaceOrder}
                  disabled={isProcessing}
                  className="px-6 py-3 bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-600 hover:to-amber-500 text-white font-bold rounded-xl shadow-md flex items-center gap-2 transition-all active:scale-98 disabled:opacity-75"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Authorizing ₹{cartTotal}...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      <span>Authorize & Pay ₹{cartTotal}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: ORDER SUCCESS */}
          {step === 'success' && confirmedOrder && (
            <div className="text-center space-y-4 py-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h3 className="text-xl font-bold text-stone-900 font-serif">
                  Thank You for Your Order!
                </h3>
                <p className="text-xs text-stone-500 mt-1">
                  Order ID: <strong className="text-stone-800 font-mono">{confirmedOrder.id}</strong>
                </p>
                <p className="text-xs text-emerald-800 bg-emerald-50 py-1 px-3 rounded-full inline-block mt-2 font-medium border border-emerald-200">
                  ⚡ Ready stock dispatch within 24–48 hours from Mohanpur, WB
                </p>
              </div>

              {/* Order Snapshot Box */}
              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 text-left text-xs space-y-2">
                <div className="flex justify-between font-semibold text-stone-800 pb-1 border-b border-stone-200">
                  <span>Tracking Number</span>
                  <span className="font-mono text-amber-900">{confirmedOrder.trackingNumber}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Estimated Delivery</span>
                  <span className="font-medium text-stone-800">{confirmedOrder.estimatedDelivery}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Delivering to</span>
                  <span className="font-medium text-stone-800 truncate max-w-[200px]">
                    {confirmedOrder.shippingAddress.fullName}, {confirmedOrder.shippingAddress.city}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-stone-900 pt-1 border-t border-stone-200">
                  <span>Amount Paid</span>
                  <span className="font-serif text-amber-950">₹{confirmedOrder.total}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  id="view-email-receipt-btn"
                  onClick={() => {
                    setEmailReceiptModalOrder(confirmedOrder);
                  }}
                  className="py-2.5 px-4 bg-stone-900 hover:bg-stone-800 text-amber-300 text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors"
                >
                  <Mail className="w-4 h-4 text-amber-400" />
                  <span>View Dispatched Email Invoice</span>
                </button>

                <button
                  onClick={() => {
                    setIsCheckoutOpen(false);
                    setStep('details');
                  }}
                  className="py-2.5 px-4 bg-amber-700 hover:bg-amber-800 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Continue Shopping</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
