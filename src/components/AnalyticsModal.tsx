import React from 'react';
import { 
  BarChart3, 
  X, 
  TrendingUp, 
  Users, 
  ShoppingBag, 
  CheckCircle2, 
  Layers, 
  ArrowUpRight,
  Sparkles,
  Percent
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AnalyticsModal: React.FC = () => {
  const {
    isAnalyticsOpen,
    setIsAnalyticsOpen,
    analytics,
    abVariant,
    toggleAbVariant
  } = useApp();

  if (!isAnalyticsOpen) return null;

  const conversionRate = ((analytics.ordersCompleted / Math.max(1, analytics.catalogViews)) * 100).toFixed(2);
  const cartConversionRate = ((analytics.ordersCompleted / Math.max(1, analytics.cartAdditions)) * 100).toFixed(1);
  const avgOrderValue = Math.round(analytics.totalRevenue / Math.max(1, analytics.ordersCompleted));

  const totalVariantClicks = analytics.variantAClicks + analytics.variantBClicks;
  const variantAPercent = Math.round((analytics.variantAClicks / Math.max(1, totalVariantClicks)) * 100);
  const variantBPercent = 100 - variantAPercent;

  return (
    <div 
      id="analytics-modal-backdrop"
      className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={() => setIsAnalyticsOpen(false)}
    >
      <div 
        id="analytics-modal-container"
        onClick={e => e.stopPropagation()}
        className="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-stone-200 divide-y divide-stone-100"
      >
        {/* Header */}
        <div className="p-5 bg-stone-900 text-stone-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-base font-bold text-amber-200">
                SNIRA Conversion Analytics & A/B Testing
              </h3>
              <p className="text-[11px] text-stone-400">
                Real-time catalogue conversion metrics, funnels, and theme testing
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsAnalyticsOpen(false)}
            className="p-1 rounded-full text-stone-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 text-xs">
          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
              <span className="text-stone-500 text-[11px]">Total Revenue</span>
              <span className="block text-xl font-bold font-serif text-amber-950">₹{analytics.totalRevenue.toLocaleString('en-IN')}</span>
              <span className="text-[10px] text-emerald-700 flex items-center gap-0.5">
                <ArrowUpRight className="w-3 h-3" /> +18.4% vs last week
              </span>
            </div>

            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
              <span className="text-stone-500 text-[11px]">Conversion Rate</span>
              <span className="block text-xl font-bold font-serif text-emerald-700">{conversionRate}%</span>
              <span className="text-[10px] text-stone-400">Views to Purchases</span>
            </div>

            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
              <span className="text-stone-500 text-[11px]">Avg Order Value (AOV)</span>
              <span className="block text-xl font-bold font-serif text-stone-900">₹{avgOrderValue}</span>
              <span className="text-[10px] text-stone-400">Per checkout</span>
            </div>

            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
              <span className="text-stone-500 text-[11px]">Cart Checkout Rate</span>
              <span className="block text-xl font-bold font-serif text-indigo-700">{cartConversionRate}%</span>
              <span className="text-[10px] text-stone-400">Cart adds completed</span>
            </div>
          </div>

          {/* Conversion Funnel Bar */}
          <div className="p-5 rounded-2xl bg-white border border-stone-200 space-y-3 shadow-xs">
            <h4 className="font-bold text-stone-900 text-sm">Customer Conversion Funnel</h4>
            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-stone-600 mb-1">
                  <span>1. Catalogue Page Views</span>
                  <span className="font-bold text-stone-900">{analytics.catalogViews} (100%)</span>
                </div>
                <div className="w-full bg-stone-100 rounded-full h-2">
                  <div className="bg-amber-600 h-full rounded-full w-full" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-stone-600 mb-1">
                  <span>2. Product Quick Views & Reviews Read</span>
                  <span className="font-bold text-stone-900">{analytics.productModalViews} ({Math.round((analytics.productModalViews / analytics.catalogViews) * 100)}%)</span>
                </div>
                <div className="w-full bg-stone-100 rounded-full h-2">
                  <div 
                    className="bg-amber-500 h-full rounded-full" 
                    style={{ width: `${Math.round((analytics.productModalViews / analytics.catalogViews) * 100)}%` }} 
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-stone-600 mb-1">
                  <span>3. Add to Cart Items</span>
                  <span className="font-bold text-stone-900">{analytics.cartAdditions} ({Math.round((analytics.cartAdditions / analytics.catalogViews) * 100)}%)</span>
                </div>
                <div className="w-full bg-stone-100 rounded-full h-2">
                  <div 
                    className="bg-emerald-500 h-full rounded-full" 
                    style={{ width: `${Math.round((analytics.cartAdditions / analytics.catalogViews) * 100)}%` }} 
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-stone-600 mb-1">
                  <span>4. Completed Orders</span>
                  <span className="font-bold text-emerald-800">{analytics.ordersCompleted} ({conversionRate}%)</span>
                </div>
                <div className="w-full bg-stone-100 rounded-full h-2">
                  <div 
                    className="bg-emerald-700 h-full rounded-full" 
                    style={{ width: `${Math.max(6, Number(conversionRate))}%` }} 
                  />
                </div>
              </div>
            </div>
          </div>

          {/* A/B Navigation & Theme Testing Dashboard */}
          <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold text-amber-950 text-sm flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-amber-800" />
                  <span>A/B Interface Experimentation</span>
                </h4>
                <p className="text-[11px] text-amber-800/80">
                  Testing visual contrast and navigation layouts to maximize click-throughs.
                </p>
              </div>
              <button
                id="toggle-ab-variant-btn"
                onClick={toggleAbVariant}
                className="px-3 py-1.5 bg-amber-800 hover:bg-amber-900 text-amber-100 font-bold rounded-xl text-xs flex items-center gap-1.5 transition-colors shadow-xs"
              >
                <span>Switch to Variant {abVariant === 'A' ? 'B' : 'A'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className={`p-4 rounded-xl border transition-all ${
                abVariant === 'A' 
                  ? 'bg-white border-amber-500 shadow-md ring-1 ring-amber-400' 
                  : 'bg-white/60 border-stone-200'
              }`}>
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-stone-900">Variant A: Classic Luxury Gold</span>
                  {abVariant === 'A' && (
                    <span className="bg-amber-100 text-amber-900 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      Active
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-stone-500 mb-3">
                  Warm amber tones, gold badges, high-contrast serif headlines for heritage luxury jewellery.
                </p>
                <div className="flex justify-between items-center text-xs font-semibold text-stone-700">
                  <span>Engagement Share:</span>
                  <span className="text-amber-900 font-bold font-serif text-sm">{variantAPercent}%</span>
                </div>
              </div>

              <div className={`p-4 rounded-xl border transition-all ${
                abVariant === 'B' 
                  ? 'bg-white border-amber-500 shadow-md ring-1 ring-amber-400' 
                  : 'bg-white/60 border-stone-200'
              }`}>
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-stone-900">Variant B: Modern Clean Boutique</span>
                  {abVariant === 'B' && (
                    <span className="bg-amber-100 text-amber-900 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      Active
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-stone-500 mb-3">
                  Neutral stone palette, minimalist lines, focused on fast modern mobile browsing.
                </p>
                <div className="flex justify-between items-center text-xs font-semibold text-stone-700">
                  <span>Engagement Share:</span>
                  <span className="text-amber-900 font-bold font-serif text-sm">{variantBPercent}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
