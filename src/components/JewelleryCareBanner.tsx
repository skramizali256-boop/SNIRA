import React from 'react';
import { Droplets, Package, Sparkles, Truck, ShieldCheck, PhoneCall } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const JewelleryCareBanner: React.FC = () => {
  const { setIsChatOpen } = useApp();

  return (
    <div className="bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 text-stone-100 rounded-2xl p-6 sm:p-8 shadow-xl border border-stone-700 my-8 space-y-6">
      {/* Top Banner Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-stone-700/80 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-[0.2em] text-amber-400">
              SNIRA
            </span>
            <span className="text-[10px] tracking-widest uppercase px-2 py-0.5 rounded bg-amber-400/20 text-amber-300 border border-amber-400/40">
              CRAFT & QUALITY STANDARDS
            </span>
          </div>
          <p className="text-xs text-stone-300 mt-1">
            SNIRA Jewellery • Mohanpur, West Bengal • Manufacturer & Brand Owner
          </p>
          <p className="text-[11px] text-stone-400">
            HSN: 71179010 • GST Slab: 3% • Origin: India
          </p>
        </div>

        <button
          onClick={() => setIsChatOpen(true)}
          className="px-4 py-2 bg-amber-700 hover:bg-amber-600 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors shadow-sm"
        >
          <PhoneCall className="w-3.5 h-3.5" />
          <span>Contact SNIRA Support / B2B</span>
        </button>
      </div>

      {/* 4 Standards Columns from PDF Page 2 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-stone-800/80 border border-stone-700/70 space-y-1.5">
          <div className="flex items-center gap-2 text-amber-300 font-bold">
            <Droplets className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Moisture Protection</span>
          </div>
          <p className="text-stone-300 text-[11px] leading-relaxed">
            Keep away from water, perfumes, lotions, and sanitizers to protect fine alloy plating and agate stones.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-stone-800/80 border border-stone-700/70 space-y-1.5">
          <div className="flex items-center gap-2 text-amber-300 font-bold">
            <Package className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Airtight Storage</span>
          </div>
          <p className="text-stone-300 text-[11px] leading-relaxed">
            Store separately in airtight zip-pouches to avoid atmospheric oxidation and abrasive friction between pieces.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-stone-800/80 border border-stone-700/70 space-y-1.5">
          <div className="flex items-center gap-2 text-amber-300 font-bold">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Gentle Cleaning</span>
          </div>
          <p className="text-stone-300 text-[11px] leading-relaxed">
            Wipe gently with a soft, dry microfiber cloth after each wear to restore the radiant sparkle.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-stone-800/80 border border-stone-700/70 space-y-1.5">
          <div className="flex items-center gap-2 text-amber-300 font-bold">
            <Truck className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Protective Boxing</span>
          </div>
          <p className="text-stone-300 text-[11px] leading-relaxed">
            Cushioned packaging engineered for secure zero-damage transit. Ready stock processed in 24–48 hours across India.
          </p>
        </div>
      </div>
    </div>
  );
};
