import React from 'react';
import { 
  X, 
  Mail, 
  Printer, 
  Download, 
  CheckCircle2, 
  Truck, 
  ShieldCheck, 
  Sparkles,
  MapPin
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const EmailReceiptModal: React.FC = () => {
  const { emailReceiptModalOrder, setEmailReceiptModalOrder } = useApp();

  if (!emailReceiptModalOrder) return null;

  const order = emailReceiptModalOrder;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div 
      id="email-receipt-backdrop"
      className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
      onClick={() => setEmailReceiptModalOrder(null)}
    >
      <div 
        id="email-receipt-container"
        onClick={e => e.stopPropagation()}
        className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[92vh] overflow-y-auto border border-stone-200"
      >
        {/* Email Header Bar */}
        <div className="p-4 bg-stone-900 text-stone-100 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-amber-400" />
            <div>
              <h3 className="font-serif text-sm font-bold text-amber-200">
                Email Dispatch Notice & Invoice
              </h3>
              <p className="text-[10px] text-stone-400">
                From: orders@snirajewellery.in • To: {order.shippingAddress.fullName}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              title="Print Invoice"
              className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 transition-colors"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={() => setEmailReceiptModalOrder(null)}
              className="p-1 text-stone-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Email Body Content */}
        <div className="p-6 sm:p-8 space-y-6 text-xs text-stone-800">
          {/* Brand Header */}
          <div className="flex justify-between items-start border-b border-stone-200 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif text-2xl font-bold tracking-[0.2em] text-amber-900">
                  SNIRA
                </span>
                <span className="text-[10px] bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded font-bold uppercase">
                  Tax Invoice
                </span>
              </div>
              <p className="text-[11px] text-stone-500 mt-1">
                SNIRA Jewellery • Mohanpur, West Bengal • Origin: India
              </p>
              <p className="text-[10px] text-stone-400">
                HSN: 71179010 • GST Slab: 3% • Flipkart Seller Partner
              </p>
            </div>

            <div className="text-right">
              <span className="font-mono font-bold text-stone-900 text-sm">{order.id}</span>
              <span className="block text-[11px] text-stone-500">Date: {order.date}</span>
              <span className="inline-block mt-1 px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-semibold text-[10px] border border-emerald-200">
                Payment: {order.paymentMethod} (Confirmed)
              </span>
            </div>
          </div>

          {/* Dispatch Notice Greeting */}
          <div className="p-4 bg-amber-50/70 rounded-xl border border-amber-200/80 space-y-1">
            <h4 className="font-bold text-amber-950 text-sm flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-800" />
              <span>Dear {order.shippingAddress.fullName}, your parcel is being prepared!</span>
            </h4>
            <p className="text-[11px] text-amber-900/90 leading-relaxed">
              Thank you for ordering with SNIRA Fine & Fashion Jewellery. Your pieces are currently being carefully inspected, cushioned in protective transit boxing, and assigned for express courier pickup from our Mohanpur facility.
            </p>
          </div>

          {/* Tracking & Address Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200 space-y-1">
              <span className="font-bold text-stone-900 text-xs block flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-amber-700" /> Courier & Tracking
              </span>
              <p className="text-stone-600">Carrier: <strong>BlueDart Express / Ekart</strong></p>
              <p className="text-stone-600">AWB Tracking Code: <strong className="font-mono text-amber-900">{order.trackingNumber}</strong></p>
              <p className="text-stone-600">Estimated Delivery: <strong>{order.estimatedDelivery}</strong></p>
            </div>

            <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200 space-y-1">
              <span className="font-bold text-stone-900 text-xs block flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-emerald-700" /> Delivery Address
              </span>
              <p className="text-stone-700 font-medium">{order.shippingAddress.fullName}</p>
              <p className="text-stone-600">{order.shippingAddress.street}</p>
              <p className="text-stone-600">{order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}</p>
              <p className="text-stone-500 font-mono text-[11px]">Phone: {order.shippingAddress.phone}</p>
            </div>
          </div>

          {/* Itemized Table */}
          <div>
            <table className="w-full text-left text-xs border border-stone-200 rounded-xl overflow-hidden">
              <thead className="bg-stone-100 text-stone-700 font-semibold">
                <tr>
                  <th className="p-2.5">Item & SKU</th>
                  <th className="p-2.5 text-center">Qty</th>
                  <th className="p-2.5 text-right">Price</th>
                  <th className="p-2.5 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {order.items.map(item => (
                  <tr key={item.productId}>
                    <td className="p-2.5">
                      <div className="font-semibold text-stone-900">{item.title}</div>
                      <div className="text-[10px] text-amber-900 font-mono">SKU: {item.sku}</div>
                    </td>
                    <td className="p-2.5 text-center">{item.quantity}</td>
                    <td className="p-2.5 text-right font-mono">₹{item.price}</td>
                    <td className="p-2.5 text-right font-bold font-mono">₹{item.price * item.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Price Breakdown */}
          <div className="flex justify-end">
            <div className="w-64 space-y-1.5 text-xs text-stone-600">
              <div className="flex justify-between">
                <span>Items Subtotal:</span>
                <span className="font-semibold text-stone-900">₹{order.subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>GST (3% slab):</span>
                <span>₹{order.gst}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Coupon Discount:</span>
                  <span>-₹{order.discount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping & Packaging:</span>
                <span>{order.shipping === 0 ? 'FREE' : `₹${order.shipping}`}</span>
              </div>
              <div className="flex justify-between font-bold text-stone-900 pt-2 border-t border-stone-200 text-sm">
                <span>Total Paid:</span>
                <span className="font-serif text-base text-amber-950">₹{order.total}</span>
              </div>
            </div>
          </div>

          {/* Official Jewellery Care Footer from PDF Page 2 */}
          <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 text-[11px] text-stone-600 space-y-1">
            <span className="font-bold text-stone-800 block">Jewellery Care & Handling Instructions:</span>
            <ul className="list-disc pl-4 space-y-0.5 text-[10px]">
              <li><strong>Moisture Protection:</strong> Keep away from water, perfumes, lotions, and sanitizers.</li>
              <li><strong>Airtight Storage:</strong> Store separately in airtight zip-pouches to avoid oxidation & friction.</li>
              <li><strong>Cleaning:</strong> Wipe gently with a soft dry microfiber cloth after each wear.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
