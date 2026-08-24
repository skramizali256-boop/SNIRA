import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  ShoppingBag, 
  ArrowRight, 
  Tag, 
  Check, 
  Truck, 
  Sparkles,
  ShieldCheck 
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartSubtotal,
    cartGst,
    cartShipping,
    couponDiscount,
    cartTotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    setIsCheckoutOpen
  } = useApp();

  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ success: boolean; message: string } | null>(null);

  if (!isCartOpen) return null;

  const handleApplyCoupon = (codeToApply?: string) => {
    const targetCode = codeToApply || couponInput;
    if (!targetCode) return;
    const res = applyCoupon(targetCode);
    setCouponFeedback(res);
    if (res.success) {
      setCouponInput('');
    }
  };

  const freeShippingThreshold = 499;
  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal);
  const freeShippingPercent = Math.min(100, Math.round((cartSubtotal / freeShippingThreshold) * 100));

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div 
      id="cart-drawer-backdrop"
      className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex justify-end"
      onClick={() => setIsCartOpen(false)}
    >
      <div 
        id="cart-drawer-panel"
        onClick={e => e.stopPropagation()}
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between border-l border-stone-200"
      >
        {/* Cart Header */}
        <div className="p-4 border-b border-stone-200 flex items-center justify-between bg-stone-900 text-stone-100">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            <h2 className="font-serif text-base font-bold tracking-wide">
              Your Shopping Cart ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button
            id="close-cart-btn"
            onClick={() => setIsCartOpen(false)}
            className="p-1 rounded-full text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Indicator */}
        <div className="p-3 bg-amber-50/80 border-b border-amber-200/60 text-xs">
          <div className="flex items-center justify-between text-amber-900 font-medium mb-1.5">
            <span className="flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-amber-700" />
              {amountNeededForFreeShipping === 0 ? (
                <strong className="text-emerald-800">🎉 Congratulations! You unlocked Free Shipping</strong>
              ) : (
                <span>Add <strong>₹{amountNeededForFreeShipping}</strong> more for <strong>FREE Shipping</strong></span>
              )}
            </span>
            <span>{freeShippingPercent}%</span>
          </div>
          <div className="w-full bg-amber-200 rounded-full h-1.5 overflow-hidden">
            <div 
              className="bg-amber-600 h-full transition-all duration-300 rounded-full"
              style={{ width: `${freeShippingPercent}%` }}
            />
          </div>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 divide-y divide-stone-100">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-stone-400 space-y-3">
              <div className="p-4 rounded-full bg-stone-100">
                <ShoppingBag className="w-8 h-8 text-stone-400" />
              </div>
              <p className="text-sm font-semibold text-stone-600">Your jewellery bag is empty</p>
              <p className="text-xs text-stone-400">Discover handcrafted Jhumkis, Chokers, and Agate Clip-ons from our catalogue.</p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="mt-2 px-4 py-2 bg-amber-700 text-white rounded-lg text-xs font-semibold hover:bg-amber-800 transition-colors"
              >
                Browse Catalogue
              </button>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.product.id} className="pt-3 first:pt-0 flex gap-3 text-xs">
                <img
                  src={item.product.imageUrl}
                  alt={item.product.title}
                  className="w-16 h-16 rounded-lg object-cover border border-stone-200 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-1">
                      <h4 className="font-semibold text-stone-900 line-clamp-1">
                        {item.product.title}
                      </h4>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-stone-400 hover:text-rose-600 p-0.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[11px] text-amber-900 font-mono">
                      SKU: {item.product.sku}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-1.5">
                    <div className="flex items-center border border-stone-300 rounded bg-white">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="px-2 py-0.5 text-stone-600 hover:bg-stone-100 font-bold"
                      >
                        -
                      </button>
                      <span className="px-2 text-[11px] font-bold text-stone-800">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="px-2 py-0.5 text-stone-600 hover:bg-stone-100 font-bold"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="font-bold text-stone-900 text-sm font-serif">
                        ₹{item.product.sellingPrice * item.quantity}
                      </span>
                      <span className="block text-[10px] text-stone-400 line-through">
                        ₹{item.product.mrp * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Promo Code & Order Summary Section */}
        {cart.length > 0 && (
          <div className="p-4 bg-stone-50 border-t border-stone-200 space-y-3 text-xs">
            {/* Promo Code Input */}
            <div className="space-y-1.5">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="cart-coupon-input"
                    type="text"
                    placeholder="Enter coupon (e.g. SNIRA15)"
                    value={couponInput}
                    onChange={e => setCouponInput(e.target.value.toUpperCase())}
                    className="w-full bg-white border border-stone-300 rounded-lg pl-8 pr-2 py-1.5 text-xs uppercase focus:outline-none focus:border-amber-600"
                  />
                </div>
                <button
                  id="apply-coupon-btn"
                  onClick={() => handleApplyCoupon()}
                  className="px-3 py-1.5 bg-stone-800 hover:bg-stone-900 text-amber-300 rounded-lg font-semibold text-xs transition-colors"
                >
                  Apply
                </button>
              </div>

              {/* Quick Preset Badges */}
              <div className="flex gap-1.5 text-[10px]">
                <button
                  onClick={() => handleApplyCoupon('SNIRA15')}
                  className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-mono hover:bg-amber-200"
                >
                  SNIRA15 (-15%)
                </button>
                <button
                  onClick={() => handleApplyCoupon('FIRSTBUY')}
                  className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-mono hover:bg-amber-200"
                >
                  FIRSTBUY (-20%)
                </button>
              </div>

              {appliedCoupon && (
                <div className="flex items-center justify-between text-emerald-800 bg-emerald-50 px-2 py-1 rounded border border-emerald-200 text-[11px]">
                  <span className="flex items-center gap-1 font-medium">
                    <Check className="w-3 h-3 text-emerald-600" />
                    Applied: <strong>{appliedCoupon}</strong> (-₹{couponDiscount})
                  </span>
                  <button onClick={removeCoupon} className="text-rose-600 font-semibold hover:underline">
                    Remove
                  </button>
                </div>
              )}

              {couponFeedback && !couponFeedback.success && (
                <p className="text-rose-600 text-[11px]">{couponFeedback.message}</p>
              )}
            </div>

            {/* Price Calculations */}
            <div className="space-y-1 pt-2 border-t border-stone-200 text-stone-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-stone-800">₹{cartSubtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>GST (3% slab)</span>
                <span className="text-stone-700">₹{cartGst}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Charge</span>
                <span>
                  {cartShipping === 0 ? (
                    <span className="text-emerald-700 font-semibold">FREE</span>
                  ) : (
                    `₹${cartShipping}`
                  )}
                </span>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Discount Applied</span>
                  <span>-₹{couponDiscount}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-bold text-stone-900 pt-1.5 border-t border-stone-200">
                <span>Total Amount</span>
                <span className="text-base font-serif text-amber-950">₹{cartTotal}</span>
              </div>
            </div>

            {/* Fast Checkout CTA */}
            <button
              id="proceed-checkout-btn"
              onClick={handleProceedToCheckout}
              className="w-full bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-600 hover:to-amber-500 text-white font-bold py-3 rounded-xl shadow-md flex items-center justify-center gap-2 text-xs transition-all active:scale-98"
            >
              <span>Proceed to Fast Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-2 text-[10px] text-stone-400 pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-stone-500" />
              <span>Safe 256-bit Encrypted Checkout • COD & UPI Available</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
