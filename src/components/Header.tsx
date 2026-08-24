import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  User, 
  Bell, 
  SlidersHorizontal, 
  Sparkles, 
  BarChart3, 
  X, 
  Check, 
  ChevronDown, 
  Layers, 
  ShieldCheck,
  Truck,
  Image as ImageIcon
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/products';

export const Header: React.FC = () => {
  const {
    filters,
    setFilters,
    cart,
    setIsCartOpen,
    wishlistIds,
    user,
    isAuthenticated,
    setIsAuthModalOpen,
    logout,
    activeTab,
    setActiveTab,
    unreadNotificationCount,
    setIsNotificationPanelOpen,
    abVariant,
    toggleAbVariant,
    setIsAnalyticsOpen,
    products,
    setQuickViewProduct,
    setIsChangeImageModalOpen
  } = useApp();

  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Close menus on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filtered search recommendations
  const searchSuggestions = filters.searchQuery.trim()
    ? products
        .filter(p => 
          p.title.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
          p.sku.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
          p.material.toLowerCase().includes(filters.searchQuery.toLowerCase())
        )
        .slice(0, 5)
    : [];

  return (
    <header className="sticky top-0 z-40 bg-stone-900 text-stone-100 shadow-md">
      {/* Top Notification / Promo Marquee Bar */}
      <div className="bg-amber-900/80 border-b border-amber-800/60 px-4 py-1.5 text-xs text-amber-200 flex items-center justify-between">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center space-x-3 text-xs tracking-wide">
            <span className="inline-flex items-center gap-1 font-semibold text-amber-300">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              FLIPKART SELLER PRICE CATALOGUE
            </span>
            <span className="hidden sm:inline text-amber-300/60">•</span>
            <span className="hidden sm:inline">HSN: 71179010 • GST: 3% • Mohanpur, West Bengal</span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <span className="hidden md:inline-flex items-center gap-1 text-amber-200/90">
              <Truck className="w-3 h-3 text-amber-400" /> Ready stock dispatched in 24–48 hrs
            </span>

            {/* Image Studio / Change Photos Trigger */}
            <button
              id="header-change-images-btn"
              onClick={() => setIsChangeImageModalOpen(true)}
              title="Open Jewellery Image Studio & Custom Media Manager"
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-[11px] font-medium transition-colors"
            >
              <ImageIcon className="w-3 h-3 text-amber-400" />
              <span>Change Images</span>
            </button>

            {/* A/B Test Variant Switcher */}
            <button
              id="header-ab-toggle"
              onClick={toggleAbVariant}
              title="Toggle A/B Testing Variant"
              className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-stone-800/80 hover:bg-stone-700 text-amber-300 border border-amber-700/50 text-[11px] transition-colors"
            >
              <Layers className="w-3 h-3" />
              <span>Variant {abVariant}</span>
              <span className="text-[10px] text-stone-400">({abVariant === 'A' ? 'Gold Luxury' : 'Modern Clean'})</span>
            </button>

            {/* Analytics Dashboard Trigger */}
            <button
              id="header-analytics-btn"
              onClick={() => setIsAnalyticsOpen(true)}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-stone-800/80 hover:bg-stone-700 text-stone-200 border border-stone-700 text-[11px] transition-colors"
            >
              <BarChart3 className="w-3 h-3 text-emerald-400" />
              <span className="hidden sm:inline">Analytics</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo & Brand */}
          <div 
            id="brand-logo-btn"
            onClick={() => setActiveTab('catalog')} 
            className="cursor-pointer flex flex-col items-start select-none group"
          >
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl sm:text-3xl tracking-[0.25em] font-bold text-amber-400 group-hover:text-amber-300 transition-colors">
                SNIRA
              </span>
              <span className="text-[10px] tracking-widest uppercase px-1.5 py-0.5 rounded bg-amber-400/10 border border-amber-400/30 text-amber-300">
                FINE JEWELLERY
              </span>
            </div>
            <span className="text-[10px] tracking-[0.2em] text-stone-400 uppercase font-light">
              Crafted in West Bengal
            </span>
          </div>

          {/* Real-time Search Input with Live Suggestions */}
          <div ref={searchContainerRef} className="relative flex-1 max-w-lg hidden md:block">
            <div className="relative">
              <input
                id="global-search-input"
                type="text"
                value={filters.searchQuery}
                onChange={e => {
                  setFilters(prev => ({ ...prev, searchQuery: e.target.value }));
                  if (activeTab !== 'catalog') setActiveTab('catalog');
                }}
                onFocus={() => setIsSearchFocused(true)}
                placeholder="Search by SKU, Jhumkas, Agate, Korean Clip-on, Choker..."
                className="w-full bg-stone-800/90 text-stone-100 placeholder-stone-400 text-sm rounded-full pl-10 pr-10 py-2 border border-stone-700 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all"
              />
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              
              {filters.searchQuery && (
                <button
                  id="clear-search-btn"
                  onClick={() => setFilters(prev => ({ ...prev, searchQuery: '' }))}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-200"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Instant Search Suggestions Dropdown */}
            {isSearchFocused && filters.searchQuery.trim() && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-stone-800 border border-stone-700 rounded-xl shadow-2xl py-2 z-50 overflow-hidden">
                <div className="px-3 py-1 text-[11px] uppercase tracking-wider text-amber-400 font-semibold border-b border-stone-700/60">
                  Matching Catalogue Items ({searchSuggestions.length})
                </div>
                {searchSuggestions.length === 0 ? (
                  <div className="px-4 py-3 text-xs text-stone-400 text-center">
                    No matching jewellery found for "{filters.searchQuery}"
                  </div>
                ) : (
                  searchSuggestions.map(item => (
                    <div
                      key={item.id}
                      onClick={() => {
                        setQuickViewProduct(item);
                        setIsSearchFocused(false);
                      }}
                      className="px-3 py-2 hover:bg-stone-700/80 cursor-pointer flex items-center justify-between text-xs transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <img 
                          src={item.imageUrl} 
                          alt={item.title} 
                          className="w-8 h-8 rounded object-cover border border-stone-700" 
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <p className="font-medium text-stone-200 line-clamp-1">{item.title}</p>
                          <p className="text-[11px] text-amber-400/80 font-mono">SKU: {item.sku} • {item.material}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="font-semibold text-amber-300">₹{item.sellingPrice}</span>
                        <span className="block text-[10px] text-stone-400 line-through">₹{item.mrp}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Right Action Icons & Controls */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Catalog Tab Button */}
            <button
              id="nav-catalog-tab"
              onClick={() => setActiveTab('catalog')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                activeTab === 'catalog'
                  ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40'
                  : 'text-stone-300 hover:text-stone-100 hover:bg-stone-800'
              }`}
            >
              Catalogue
            </button>

            {/* Notifications Bell */}
            <button
              id="notifications-bell-btn"
              onClick={() => setIsNotificationPanelOpen(true)}
              aria-label="View notifications and discount alerts"
              className="relative p-2 rounded-full text-stone-300 hover:text-amber-300 hover:bg-stone-800 transition-colors"
            >
              <Bell className="w-5 h-5" />
              {unreadNotificationCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-[10px] font-bold text-white rounded-full flex items-center justify-center animate-pulse">
                  {unreadNotificationCount}
                </span>
              )}
            </button>

            {/* Wishlist Button */}
            <button
              id="nav-wishlist-btn"
              onClick={() => setActiveTab('wishlist')}
              aria-label="View Saved Wishlist items"
              className={`relative p-2 rounded-full transition-colors ${
                activeTab === 'wishlist'
                  ? 'text-rose-400 bg-rose-500/20'
                  : 'text-stone-300 hover:text-rose-400 hover:bg-stone-800'
              }`}
            >
              <Heart className="w-5 h-5" />
              {wishlistIds.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-[10px] font-bold text-white rounded-full flex items-center justify-center">
                  {wishlistIds.length}
                </span>
              )}
            </button>

            {/* Cart Drawer Trigger */}
            <button
              id="nav-cart-btn"
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-2 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-stone-950 font-semibold px-3.5 py-1.5 rounded-full shadow-sm transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-xs font-bold">{totalCartCount}</span>
            </button>

            {/* User Profile / Auth Button */}
            <div ref={profileMenuRef} className="relative">
              {isAuthenticated && user ? (
                <button
                  id="user-profile-menu-btn"
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  className="flex items-center gap-2 p-1 pl-2 pr-2.5 rounded-full bg-stone-800 hover:bg-stone-700 border border-stone-700 text-xs text-stone-200 transition-colors"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-6 h-6 rounded-full object-cover border border-amber-400/50"
                    referrerPolicy="no-referrer"
                  />
                  <span className="hidden sm:inline font-medium text-stone-200 max-w-[100px] truncate">{user.name.split(' ')[0]}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-stone-400" />
                </button>
              ) : (
                <button
                  id="open-auth-btn"
                  onClick={() => setIsAuthModalOpen(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-800 hover:bg-stone-700 text-amber-300 border border-amber-500/40 text-xs font-medium transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span>Sign In</span>
                </button>
              )}

              {/* User Dropdown Menu */}
              {isProfileMenuOpen && isAuthenticated && user && (
                <div className="absolute right-0 mt-2 w-56 bg-stone-800 border border-stone-700 rounded-xl shadow-2xl py-1 z-50 divide-y divide-stone-700/60">
                  <div className="px-4 py-2.5">
                    <p className="text-xs font-semibold text-stone-200">{user.name}</p>
                    <p className="text-[11px] text-stone-400 truncate">{user.email}</p>
                  </div>
                  <div className="py-1">
                    <button
                      id="menu-dashboard-btn"
                      onClick={() => {
                        setActiveTab('dashboard');
                        setIsProfileMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs text-stone-300 hover:bg-stone-700 hover:text-amber-300 flex items-center justify-between"
                    >
                      <span>My Profile & Addresses</span>
                      <User className="w-3.5 h-3.5" />
                    </button>
                    <button
                      id="menu-orders-btn"
                      onClick={() => {
                        setActiveTab('orders');
                        setIsProfileMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs text-stone-300 hover:bg-stone-700 hover:text-amber-300 flex items-center justify-between"
                    >
                      <span>My Orders & Tracking</span>
                      <Truck className="w-3.5 h-3.5" />
                    </button>
                    <button
                      id="menu-wishlist-btn"
                      onClick={() => {
                        setActiveTab('wishlist');
                        setIsProfileMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs text-stone-300 hover:bg-stone-700 hover:text-rose-400 flex items-center justify-between"
                    >
                      <span>Saved Wishlist ({wishlistIds.length})</span>
                      <Heart className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="py-1">
                    <button
                      id="menu-logout-btn"
                      onClick={() => {
                        logout();
                        setIsProfileMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs text-rose-400 hover:bg-stone-700"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="mt-3 md:hidden">
          <div className="relative">
            <input
              id="mobile-search-input"
              type="text"
              value={filters.searchQuery}
              onChange={e => {
                setFilters(prev => ({ ...prev, searchQuery: e.target.value }));
                if (activeTab !== 'catalog') setActiveTab('catalog');
              }}
              placeholder="Search jhumka, agate, clip-on, bangles..."
              className="w-full bg-stone-800 text-stone-100 placeholder-stone-400 text-xs rounded-full pl-9 pr-8 py-2 border border-stone-700 focus:outline-none focus:border-amber-400"
            />
            <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            {filters.searchQuery && (
              <button
                onClick={() => setFilters(prev => ({ ...prev, searchQuery: '' }))}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Quick Category Chips Strip */}
        <div className="flex items-center gap-2 overflow-x-auto pt-3 pb-1 scrollbar-none text-xs">
          {CATEGORIES.map(category => (
            <button
              key={category}
              id={`cat-chip-${category.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              onClick={() => {
                setFilters(prev => ({ ...prev, selectedCategory: category }));
                if (activeTab !== 'catalog') setActiveTab('catalog');
              }}
              className={`whitespace-nowrap px-3 py-1 rounded-full text-xs font-medium transition-all ${
                filters.selectedCategory === category
                  ? 'bg-amber-400 text-stone-950 font-semibold shadow-sm'
                  : 'bg-stone-800/80 text-stone-300 hover:bg-stone-700 hover:text-white border border-stone-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

      </div>
    </header>
  );
};
