import React, { useState } from 'react';
import { 
  AppProvider, 
  useApp 
} from './context/AppContext';
import { Header } from './components/Header';
import { ProductCard } from './components/ProductCard';
import { FilterSidebar } from './components/FilterSidebar';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { UserDashboard } from './components/UserDashboard';
import { SupportChatModal } from './components/SupportChatModal';
import { PushNotificationCenter } from './components/PushNotificationCenter';
import { AnalyticsModal } from './components/AnalyticsModal';
import { AuthModal } from './components/AuthModal';
import { EmailReceiptModal } from './components/EmailReceiptModal';
import { JewelleryCareBanner } from './components/JewelleryCareBanner';
import { ChangeImageModal } from './components/ChangeImageModal';
import { 
  SlidersHorizontal, 
  Sparkles, 
  CheckCircle2, 
  Truck, 
  ShieldCheck, 
  Search, 
  RotateCcw, 
  Layers, 
  Heart,
  ShoppingBag
} from 'lucide-react';

const CatalogView: React.FC = () => {
  const {
    filteredProducts,
    filters,
    resetFilters,
    abVariant,
    products
  } = useApp();

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Catalogue Header Strip with Exact PDF Metrics */}
      <div className="bg-stone-900 text-stone-100 rounded-2xl p-6 sm:p-8 shadow-xl border border-stone-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[11px] font-mono tracking-widest uppercase px-2 py-0.5 rounded bg-amber-400/20 text-amber-300 border border-amber-400/30">
              Flipkart Seller Price Catalogue
            </span>
            <span className="text-stone-400 text-xs hidden sm:inline">•</span>
            <span className="text-stone-400 text-xs hidden sm:inline">HSN: 71179010 • GST Slab: 3%</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-amber-200 tracking-wide">
            Fashion & Fine Jewellery Collection
          </h1>
          <p className="text-xs sm:text-sm text-stone-300 max-w-2xl mt-1 leading-relaxed">
            Direct manufacturer catalogue from Mohanpur, West Bengal. Browse handcrafted Agate stone drops, Korean clip-on earrings, oxidized silver jhumkas, chokers, and combo sets.
          </p>
        </div>

        {/* Live Catalogue Stats */}
        <div className="flex items-center gap-4 sm:gap-6 text-center border-t md:border-t-0 md:border-l border-stone-800 pt-4 md:pt-0 md:pl-6 w-full md:w-auto justify-around md:justify-start">
          <div>
            <span className="block text-2xl font-bold font-serif text-amber-400">{products.length}</span>
            <span className="text-[10px] text-stone-400 uppercase tracking-wider">Total Listings</span>
          </div>
          <div>
            <span className="block text-2xl font-bold font-serif text-rose-400">4</span>
            <span className="text-[10px] text-stone-400 uppercase tracking-wider">Categories</span>
          </div>
          <div>
            <span className="block text-2xl font-bold font-serif text-emerald-400">₹77</span>
            <span className="text-[10px] text-stone-400 uppercase tracking-wider">Starting From</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Sidebar Filters + Products Catalogue */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Desktop Filter Sidebar */}
        <div className="hidden lg:block lg:col-span-1">
          <div className="sticky top-28">
            <FilterSidebar />
          </div>
        </div>

        {/* Mobile Filter Trigger Button */}
        <div className="lg:hidden flex items-center justify-between bg-white p-3 rounded-xl border border-stone-200">
          <div className="text-xs font-semibold text-stone-800">
            Showing {filteredProducts.length} of {products.length} items
          </div>
          <button
            id="mobile-filter-drawer-btn"
            onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
            className="px-3 py-1.5 bg-stone-900 text-amber-300 rounded-lg text-xs font-semibold flex items-center gap-1.5"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters & Sort</span>
          </button>
        </div>

        {/* Mobile Filter Drawer Overlay */}
        {isMobileFilterOpen && (
          <div 
            className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex justify-end lg:hidden"
            onClick={() => setIsMobileFilterOpen(false)}
          >
            <div 
              className="w-80 bg-white h-full p-4 overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center pb-3 mb-3 border-b">
                <span className="font-bold text-sm text-stone-900">Filters</span>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="text-stone-500 font-bold"
                >
                  ✕
                </button>
              </div>
              <FilterSidebar />
            </div>
          </div>
        )}

        {/* Products Grid Section */}
        <div className="lg:col-span-3 space-y-4">
          
          {/* Active Filter summary */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-stone-600">
              <span className="font-semibold text-stone-900">
                {filters.selectedCategory === 'All' ? 'All Jewellery Listings' : filters.selectedCategory}
              </span>
              <span>({filteredProducts.length} items found)</span>
              {filters.searchQuery && (
                <span className="bg-amber-100 text-amber-900 px-2 py-0.5 rounded text-[11px] font-mono">
                  "{filters.searchQuery}"
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] text-stone-500">
                Variant {abVariant}: {abVariant === 'A' ? 'Luxury Gold Theme' : 'Clean Modern Theme'}
              </span>
            </div>
          </div>

          {/* Product Cards Grid */}
          {filteredProducts.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-2xl border border-stone-200 text-stone-400 space-y-3">
              <Search className="w-10 h-10 mx-auto text-stone-300" />
              <h3 className="text-base font-bold text-stone-800">No matching jewellery items</h3>
              <p className="text-xs text-stone-500 max-w-sm mx-auto">
                We couldn't find any products matching your current filters. Try changing your search query or adjusting the price range.
              </p>
              <button
                id="empty-reset-filters-btn"
                onClick={resetFilters}
                className="px-4 py-2 bg-amber-700 hover:bg-amber-800 text-white text-xs font-semibold rounded-xl inline-flex items-center gap-1.5 transition-colors shadow-sm"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset All Filters</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 gap-3.5 sm:gap-4">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* Jewellery Care & Mohanpur Quality Standards Banner */}
          <JewelleryCareBanner />
        </div>

      </div>
    </div>
  );
};

const MainAppContent: React.FC = () => {
  const { activeTab } = useApp();

  return (
    <div className="min-h-screen bg-stone-100/70 text-stone-900 flex flex-col justify-between selection:bg-amber-300 selection:text-stone-900 font-sans">
      <div>
        <Header />
        <main>
          {activeTab === 'catalog' && <CatalogView />}
          {(activeTab === 'dashboard' || activeTab === 'orders' || activeTab === 'wishlist') && (
            <UserDashboard />
          )}
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-300 text-xs border-t border-stone-800 mt-12 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl font-bold tracking-[0.25em] text-amber-400">
                SNIRA
              </span>
            </div>
            <p className="text-stone-400 text-[11px] leading-relaxed">
              Fashion & Fine Jewellery Collection. Indian manufacturer and Flipkart seller partner based in Mohanpur, West Bengal.
            </p>
            <p className="text-[10px] text-stone-500 font-mono">
              HSN Code: 71179010 • GST Slab: 3%
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-amber-200 text-xs uppercase tracking-wider">Catalogue Collections</h4>
            <ul className="space-y-1 text-stone-400 text-[11px]">
              <li>Earrings & Drops (23 Listings)</li>
              <li>Bangles & Bracelets (4 Listings)</li>
              <li>Necklaces & Chains (3 Listings)</li>
              <li>Complete 3-Piece Jewellery Sets</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-amber-200 text-xs uppercase tracking-wider">Packaging & Dispatch</h4>
            <ul className="space-y-1 text-stone-400 text-[11px]">
              <li>Zero-damage cushioned boxing</li>
              <li>24–48 hours ready stock dispatch</li>
              <li>Insured transit via BlueDart / Ekart</li>
              <li>Airtight anti-oxidation pouches</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-amber-200 text-xs uppercase tracking-wider">B2B & Customer Support</h4>
            <p className="text-stone-400 text-[11px]">
              For order inquiries, bulk purchases, or distributor catalogues:
            </p>
            <p className="text-amber-300 font-mono text-[11px]">
              b2b@snirajewellery.in
            </p>
            <p className="text-stone-400 text-[11px]">
              Mohanpur, West Bengal, India
            </p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 mt-8 border-t border-stone-800 text-center text-stone-500 text-[11px] flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 SNIRA Jewellery • All rights reserved.</span>
          <span>Flipkart Seller Price Catalogue Platform</span>
        </div>
      </footer>

      {/* Global Interactive Modals and Drawers */}
      <ProductDetailModal />
      <CartDrawer />
      <CheckoutModal />
      <AuthModal />
      <SupportChatModal />
      <PushNotificationCenter />
      <AnalyticsModal />
      <EmailReceiptModal />
      <ChangeImageModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
