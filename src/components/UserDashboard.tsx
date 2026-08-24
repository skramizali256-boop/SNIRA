import React, { useState } from 'react';
import { 
  User, 
  Package, 
  Heart, 
  MapPin, 
  Bell, 
  Check, 
  Truck, 
  FileText, 
  Plus, 
  Trash2, 
  Mail, 
  ShieldCheck, 
  ShoppingBag,
  ExternalLink
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProductCard } from './ProductCard';

export const UserDashboard: React.FC = () => {
  const {
    user,
    updateProfile,
    addAddress,
    orders,
    wishlistIds,
    products,
    addToCart,
    toggleWishlist,
    setEmailReceiptModalOrder,
    setActiveTab
  } = useApp();

  const [currentTab, setCurrentTab] = useState<'orders' | 'wishlist' | 'addresses' | 'profile'>('orders');
  
  // Profile edit state
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editEmail, setEditEmail] = useState(user?.email || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');

  // Add Address state
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newAddrName, setNewAddrName] = useState('');
  const [newAddrStreet, setNewAddrStreet] = useState('');
  const [newAddrCity, setNewAddrCity] = useState('');
  const [newAddrState, setNewAddrState] = useState('West Bengal');
  const [newAddrPin, setNewAddrPin] = useState('');
  const [newAddrPhone, setNewAddrPhone] = useState('');

  // Email notifications preferences
  const [emailOrderUpdates, setEmailOrderUpdates] = useState(true);
  const [emailPromotions, setEmailPromotions] = useState(true);

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-4 text-center">
        <div className="p-6 bg-white rounded-2xl border border-stone-200 shadow-sm max-w-md mx-auto space-y-4">
          <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center mx-auto">
            <User className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-stone-900">Please Sign In to Access Dashboard</h2>
          <p className="text-xs text-stone-500">Manage your past orders, delivery addresses, and saved wishlist items.</p>
          <button
            onClick={() => setActiveTab('catalog')}
            className="px-4 py-2 bg-amber-700 hover:bg-amber-800 text-white rounded-xl text-xs font-semibold"
          >
            Back to Catalogue
          </button>
        </div>
      </div>
    );
  }

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: editName,
      email: editEmail,
      phone: editPhone,
    });
    setIsEditingProfile(false);
  };

  const handleAddAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddrStreet || !newAddrCity) return;
    addAddress({
      name: newAddrName || `${user.name} (Address)`,
      street: newAddrStreet,
      city: newAddrCity,
      state: newAddrState,
      pincode: newAddrPin,
      phone: newAddrPhone || user.phone,
      isDefault: false,
    });
    setIsAddingAddress(false);
    setNewAddrStreet('');
    setNewAddrCity('');
    setNewAddrPin('');
  };

  const wishlistedProducts = products.filter(p => wishlistIds.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Profile Summary Card */}
      <div className="bg-stone-900 text-stone-100 rounded-2xl p-6 sm:p-8 shadow-xl border border-stone-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-amber-400 shadow-md"
            referrerPolicy="no-referrer"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold font-serif text-amber-200">
                {user.name}
              </h1>
              <span className="bg-amber-500/20 text-amber-300 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded border border-amber-500/40">
                SNIRA Club Member
              </span>
            </div>
            <p className="text-xs text-stone-400 mt-1">{user.email} • {user.phone}</p>
            <p className="text-[11px] text-stone-500 mt-0.5">Member since {user.joinedDate}</p>
          </div>
        </div>

        <div className="flex items-center gap-4 sm:gap-6 text-center border-t md:border-t-0 md:border-l border-stone-800 pt-4 md:pt-0 md:pl-6 w-full md:w-auto justify-around md:justify-start">
          <div>
            <span className="block text-2xl font-bold font-serif text-amber-400">{orders.length}</span>
            <span className="text-[11px] text-stone-400 uppercase tracking-wider">Orders</span>
          </div>
          <div>
            <span className="block text-2xl font-bold font-serif text-rose-400">{wishlistIds.length}</span>
            <span className="text-[11px] text-stone-400 uppercase tracking-wider">Saved Items</span>
          </div>
          <div>
            <span className="block text-2xl font-bold font-serif text-emerald-400">{user.addresses.length}</span>
            <span className="text-[11px] text-stone-400 uppercase tracking-wider">Addresses</span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-stone-200 gap-2 sm:gap-6 overflow-x-auto pb-1 text-xs">
        <button
          id="dashboard-tab-orders"
          onClick={() => setCurrentTab('orders')}
          className={`pb-3 font-semibold uppercase tracking-wider transition-colors border-b-2 flex items-center gap-2 whitespace-nowrap ${
            currentTab === 'orders'
              ? 'border-amber-700 text-amber-950 font-bold'
              : 'border-transparent text-stone-500 hover:text-stone-900'
          }`}
        >
          <Package className="w-4 h-4 text-amber-700" />
          <span>My Orders & Live Tracking ({orders.length})</span>
        </button>

        <button
          id="dashboard-tab-wishlist"
          onClick={() => setCurrentTab('wishlist')}
          className={`pb-3 font-semibold uppercase tracking-wider transition-colors border-b-2 flex items-center gap-2 whitespace-nowrap ${
            currentTab === 'wishlist'
              ? 'border-amber-700 text-amber-950 font-bold'
              : 'border-transparent text-stone-500 hover:text-stone-900'
          }`}
        >
          <Heart className="w-4 h-4 text-rose-600" />
          <span>Saved Wishlist ({wishlistIds.length})</span>
        </button>

        <button
          id="dashboard-tab-addresses"
          onClick={() => setCurrentTab('addresses')}
          className={`pb-3 font-semibold uppercase tracking-wider transition-colors border-b-2 flex items-center gap-2 whitespace-nowrap ${
            currentTab === 'addresses'
              ? 'border-amber-700 text-amber-950 font-bold'
              : 'border-transparent text-stone-500 hover:text-stone-900'
          }`}
        >
          <MapPin className="w-4 h-4 text-emerald-600" />
          <span>Delivery Addresses ({user.addresses.length})</span>
        </button>

        <button
          id="dashboard-tab-profile"
          onClick={() => setCurrentTab('profile')}
          className={`pb-3 font-semibold uppercase tracking-wider transition-colors border-b-2 flex items-center gap-2 whitespace-nowrap ${
            currentTab === 'profile'
              ? 'border-amber-700 text-amber-950 font-bold'
              : 'border-transparent text-stone-500 hover:text-stone-900'
          }`}
        >
          <User className="w-4 h-4 text-stone-700" />
          <span>Profile & Email Settings</span>
        </button>
      </div>

      {/* TAB CONTENT: ORDERS */}
      {currentTab === 'orders' && (
        <div className="space-y-6">
          {orders.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-2xl border border-stone-200 text-stone-400 space-y-3">
              <Package className="w-10 h-10 mx-auto text-stone-300" />
              <p className="text-sm font-semibold text-stone-700">No orders placed yet</p>
              <p className="text-xs text-stone-400">Explore the Flipkart Seller catalogue items and place your first order.</p>
              <button
                onClick={() => setActiveTab('catalog')}
                className="mt-2 px-4 py-2 bg-amber-700 text-white rounded-xl text-xs font-semibold hover:bg-amber-800"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            orders.map(order => (
              <div
                key={order.id}
                className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 space-y-5"
              >
                {/* Top Order Meta */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-stone-100 text-xs">
                  <div>
                    <span className="text-stone-500">Order ID: </span>
                    <strong className="text-stone-900 font-mono">{order.id}</strong>
                    <span className="text-stone-400 ml-2">• Placed on {order.date}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-bold text-stone-900 font-serif text-sm">
                      Total: ₹{order.total}
                    </span>
                    <button
                      id={`view-invoice-btn-${order.id}`}
                      onClick={() => setEmailReceiptModalOrder(order)}
                      className="inline-flex items-center gap-1 text-amber-900 bg-amber-50 hover:bg-amber-100 px-3 py-1.5 rounded-lg font-semibold border border-amber-200 transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>View Email Invoice</span>
                    </button>
                  </div>
                </div>

                {/* Interactive Tracking Timeline */}
                <div className="p-4 bg-stone-50 rounded-xl border border-stone-200">
                  <div className="flex items-center justify-between text-xs mb-3">
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4 text-amber-700" />
                      <span className="font-bold text-stone-900">Shipment Status: {order.status}</span>
                    </div>
                    <span className="text-[11px] text-stone-500 font-mono">
                      AWB / Tracking: {order.trackingNumber}
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-2 text-center text-[10px] relative">
                    <div className="space-y-1">
                      <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto text-xs font-bold shadow-xs">
                        ✓
                      </div>
                      <span className="font-bold text-stone-800">Order Placed</span>
                      <span className="text-stone-400 block">{order.date}</span>
                    </div>

                    <div className="space-y-1">
                      <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto text-xs font-bold shadow-xs">
                        ✓
                      </div>
                      <span className="font-bold text-stone-800">Packed at Mohanpur</span>
                      <span className="text-stone-400 block">WB Studio</span>
                    </div>

                    <div className="space-y-1">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center mx-auto text-xs font-bold ${
                        order.status === 'Shipped' || order.status === 'Out for Delivery' || order.status === 'Delivered'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-stone-300 text-stone-600'
                      }`}>
                        3
                      </div>
                      <span className="font-bold text-stone-800">Shipped (BlueDart)</span>
                      <span className="text-stone-400 block">In Transit</span>
                    </div>

                    <div className="space-y-1">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center mx-auto text-xs font-bold ${
                        order.status === 'Delivered'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-stone-200 text-stone-500'
                      }`}>
                        4
                      </div>
                      <span className="font-bold text-stone-800">Delivery</span>
                      <span className="text-stone-400 block">Est: {order.estimatedDelivery}</span>
                    </div>
                  </div>
                </div>

                {/* Items in this order */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-stone-700 uppercase tracking-wider">Ordered Items</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {order.items.map(item => (
                      <div key={item.productId} className="flex gap-3 p-3 bg-stone-50/50 rounded-xl border border-stone-100 text-xs">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-14 h-14 rounded-lg object-cover border border-stone-200"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1">
                          <h5 className="font-semibold text-stone-900 line-clamp-1">{item.title}</h5>
                          <p className="text-[11px] text-amber-900 font-mono">SKU: {item.sku}</p>
                          <div className="flex justify-between items-baseline mt-1">
                            <span className="text-stone-500">Qty: {item.quantity}</span>
                            <span className="font-bold text-stone-900 font-serif">₹{item.price * item.quantity}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Shipping address footer */}
                <div className="pt-2 text-[11px] text-stone-500 flex items-center justify-between border-t border-stone-100">
                  <span>Delivering to: {order.shippingAddress.fullName}, {order.shippingAddress.street}, {order.shippingAddress.city} - {order.shippingAddress.pincode}</span>
                  <span className="font-medium text-stone-700">Payment: {order.paymentMethod}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB CONTENT: WISHLIST */}
      {currentTab === 'wishlist' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-stone-900">Your Saved Wishlist Items</h3>
              <p className="text-xs text-stone-500">Items you have saved for future purchases or gift planning.</p>
            </div>
            {wishlistedProducts.length > 0 && (
              <button
                id="move-all-wishlist-cart"
                onClick={() => {
                  wishlistedProducts.forEach(p => addToCart(p, 1));
                }}
                className="px-4 py-2 bg-amber-700 hover:bg-amber-800 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Move All to Cart</span>
              </button>
            )}
          </div>

          {wishlistedProducts.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-2xl border border-stone-200 text-stone-400 space-y-3">
              <Heart className="w-10 h-10 mx-auto text-rose-300" />
              <p className="text-sm font-semibold text-stone-700">Your wishlist is currently empty</p>
              <p className="text-xs text-stone-400">Click the heart icon on any jewellery piece in the catalog to save it here.</p>
              <button
                onClick={() => setActiveTab('catalog')}
                className="mt-2 px-4 py-2 bg-amber-700 text-white rounded-xl text-xs font-semibold hover:bg-amber-800"
              >
                Explore Catalogue
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {wishlistedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT: ADDRESSES */}
      {currentTab === 'addresses' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-stone-900">Manage Saved Addresses</h3>
              <p className="text-xs text-stone-500">Addresses used for quick checkout and dispatch delivery.</p>
            </div>
            <button
              id="add-address-btn"
              onClick={() => setIsAddingAddress(!isAddingAddress)}
              className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-amber-300 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isAddingAddress ? 'Cancel' : 'Add New Address'}</span>
            </button>
          </div>

          {isAddingAddress && (
            <form onSubmit={handleAddAddressSubmit} className="p-5 bg-white rounded-2xl border border-stone-200 shadow-sm space-y-3 text-xs">
              <h4 className="font-bold text-stone-900 text-sm">Add New Delivery Location</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">Address Label</label>
                  <input
                    type="text"
                    placeholder="e.g. Home, Office, Vacation Home"
                    value={newAddrName}
                    onChange={e => setNewAddrName(e.target.value)}
                    className="w-full p-2 rounded-lg border border-stone-300"
                  />
                </div>
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+91..."
                    value={newAddrPhone}
                    onChange={e => setNewAddrPhone(e.target.value)}
                    className="w-full p-2 rounded-lg border border-stone-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-700 font-semibold mb-1">Street Address</label>
                <input
                  required
                  type="text"
                  placeholder="Flat, building, area"
                  value={newAddrStreet}
                  onChange={e => setNewAddrStreet(e.target.value)}
                  className="w-full p-2 rounded-lg border border-stone-300"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">City</label>
                  <input
                    required
                    type="text"
                    value={newAddrCity}
                    onChange={e => setNewAddrCity(e.target.value)}
                    className="w-full p-2 rounded-lg border border-stone-300"
                  />
                </div>
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">State</label>
                  <input
                    required
                    type="text"
                    value={newAddrState}
                    onChange={e => setNewAddrState(e.target.value)}
                    className="w-full p-2 rounded-lg border border-stone-300"
                  />
                </div>
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">Pincode</label>
                  <input
                    required
                    type="text"
                    value={newAddrPin}
                    onChange={e => setNewAddrPin(e.target.value)}
                    className="w-full p-2 rounded-lg border border-stone-300"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddingAddress(false)}
                  className="px-3 py-1.5 text-stone-500 hover:text-stone-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-700 text-white font-semibold rounded-lg"
                >
                  Save Address
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {user.addresses.map(addr => (
              <div
                key={addr.id}
                className={`p-5 rounded-2xl border bg-white shadow-xs text-xs space-y-2 relative ${
                  addr.isDefault ? 'border-amber-400 ring-1 ring-amber-300' : 'border-stone-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-amber-700" />
                    <span className="font-bold text-stone-900">{addr.name}</span>
                  </div>
                  {addr.isDefault && (
                    <span className="bg-amber-100 text-amber-900 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      Default Delivery
                    </span>
                  )}
                </div>
                <p className="text-stone-600">{addr.street}</p>
                <p className="text-stone-600">{addr.city}, {addr.state} - {addr.pincode}</p>
                <p className="text-stone-500 font-mono text-[11px]">Phone: {addr.phone}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT: PROFILE & NOTIFICATIONS */}
      {currentTab === 'profile' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Profile Details Form */}
          <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm space-y-4 text-xs">
            <div className="flex items-center justify-between pb-2 border-b border-stone-200">
              <h3 className="font-bold text-stone-900 text-sm">Personal Details</h3>
              <button
                onClick={() => setIsEditingProfile(!isEditingProfile)}
                className="text-amber-800 hover:underline font-semibold"
              >
                {isEditingProfile ? 'Cancel' : 'Edit Info'}
              </button>
            </div>

            {isEditingProfile ? (
              <form onSubmit={handleSaveProfile} className="space-y-3">
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">Full Name</label>
                  <input
                    type="text"
                    value={editName}
                    onChange={e => setEditName(e.target.value)}
                    className="w-full p-2 rounded-lg border border-stone-300"
                  />
                </div>
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">Email Address</label>
                  <input
                    type="email"
                    value={editEmail}
                    onChange={e => setEditEmail(e.target.value)}
                    className="w-full p-2 rounded-lg border border-stone-300"
                  />
                </div>
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">Phone</label>
                  <input
                    type="tel"
                    value={editPhone}
                    onChange={e => setEditPhone(e.target.value)}
                    className="w-full p-2 rounded-lg border border-stone-300"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2 bg-amber-700 text-white font-semibold rounded-lg mt-2"
                >
                  Save Changes
                </button>
              </form>
            ) : (
              <div className="space-y-2 text-stone-700">
                <div className="flex justify-between py-1 border-b border-stone-100">
                  <span className="text-stone-500">Name</span>
                  <span className="font-semibold text-stone-900">{user.name}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-stone-100">
                  <span className="text-stone-500">Email</span>
                  <span className="font-semibold text-stone-900">{user.email}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-stone-100">
                  <span className="text-stone-500">Phone</span>
                  <span className="font-semibold text-stone-900">{user.phone}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-stone-500">Account Type</span>
                  <span className="font-semibold text-amber-900">Verified Buyer</span>
                </div>
              </div>
            )}
          </div>

          {/* Notification & Email Preferences */}
          <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm space-y-4 text-xs">
            <h3 className="font-bold text-stone-900 text-sm pb-2 border-b border-stone-200">
              Notification & Email Alerts
            </h3>

            <div className="space-y-3">
              <label className="flex items-center justify-between p-3 rounded-xl bg-stone-50 border border-stone-200 cursor-pointer">
                <div>
                  <span className="font-semibold text-stone-900 block">Order & Dispatch Updates</span>
                  <span className="text-[11px] text-stone-500">Receive tracking status from Mohanpur dispatch</span>
                </div>
                <input
                  type="checkbox"
                  checked={emailOrderUpdates}
                  onChange={e => setEmailOrderUpdates(e.target.checked)}
                  className="rounded text-amber-700 w-4 h-4 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl bg-stone-50 border border-stone-200 cursor-pointer">
                <div>
                  <span className="font-semibold text-stone-900 block">Flash Sales & VIP Discount Alerts</span>
                  <span className="text-[11px] text-stone-500">Exclusive 15-20% coupon notifications</span>
                </div>
                <input
                  type="checkbox"
                  checked={emailPromotions}
                  onChange={e => setEmailPromotions(e.target.checked)}
                  className="rounded text-amber-700 w-4 h-4 cursor-pointer"
                />
              </label>
            </div>

            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-[11px] text-amber-900">
              ⚡ SNIRA uses end-to-end encrypted dispatch notices. You can update your communication preferences anytime.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
