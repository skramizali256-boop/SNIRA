import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Product, 
  CartItem, 
  Order, 
  ProductReview, 
  UserProfile, 
  FilterState, 
  ChatMessage,
  ProductCategory 
} from '../types';
import { SNIRA_PRODUCTS, PROMO_CODES } from '../data/products';
import { INITIAL_REVIEWS } from '../data/mockReviews';

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'sale' | 'order' | 'stock' | 'system';
  read: boolean;
  code?: string;
}

interface AnalyticsStats {
  pageViews: number;
  catalogViews: number;
  productModalViews: number;
  cartAdditions: number;
  checkoutsInitiated: number;
  ordersCompleted: number;
  totalRevenue: number;
  variantAClicks: number;
  variantBClicks: number;
}

interface AppContextType {
  products: Product[];
  selectedProduct: Product | null;
  setSelectedProduct: (p: Product | null) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (p: Product | null) => void;
  
  // View navigation
  activeTab: 'catalog' | 'dashboard' | 'orders' | 'wishlist';
  setActiveTab: (tab: 'catalog' | 'dashboard' | 'orders' | 'wishlist') => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  appliedCoupon: string | null;
  couponDiscount: number;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  cartSubtotal: number;
  cartGst: number;
  cartShipping: number;
  cartTotal: number;

  // Wishlist
  wishlistIds: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;

  // Auth & Profile
  user: UserProfile | null;
  isAuthenticated: boolean;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  login: (email: string, name?: string) => void;
  signup: (name: string, email: string, phone: string) => void;
  logout: () => void;
  updateProfile: (updated: Partial<UserProfile>) => void;
  addAddress: (address: Omit<UserProfile['addresses'][0], 'id'>) => void;

  // Reviews
  reviews: ProductReview[];
  getProductReviews: (productId: string) => ProductReview[];
  addReview: (review: Omit<ProductReview, 'id' | 'date' | 'helpfulCount'>) => void;
  voteHelpful: (reviewId: string) => void;

  // Orders & Checkout
  orders: Order[];
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  latestOrder: Order | null;
  setLatestOrder: (order: Order | null) => void;
  placeOrder: (
    shippingAddress: Order['shippingAddress'],
    paymentMethod: Order['paymentMethod'],
    paymentId?: string
  ) => Order;

  // Filters & Search
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  filteredProducts: Product[];

  // Support Chat
  isChatOpen: boolean;
  setIsChatOpen: (open: boolean) => void;
  chatMessages: ChatMessage[];
  sendChatMessage: (text: string) => void;
  isAgentTyping: boolean;

  // Notifications
  notifications: NotificationItem[];
  unreadNotificationCount: number;
  markNotificationsAsRead: () => void;
  triggerSaleNotification: (title: string, message: string, code?: string) => void;
  isNotificationPanelOpen: boolean;
  setIsNotificationPanelOpen: (open: boolean) => void;
  floatingNotification: NotificationItem | null;
  dismissFloatingNotification: () => void;

  // A/B Testing & Analytics
  abVariant: 'A' | 'B';
  toggleAbVariant: () => void;
  analytics: AnalyticsStats;
  isAnalyticsOpen: boolean;
  setIsAnalyticsOpen: (open: boolean) => void;
  trackAction: (action: keyof AnalyticsStats) => void;

  // Email invoice modal
  emailReceiptModalOrder: Order | null;
  setEmailReceiptModalOrder: (order: Order | null) => void;

  // Custom Image Management
  customImages: Record<string, { imageUrl: string; additionalImages?: string[] }>;
  updateProductImage: (productId: string, imageUrl: string, additionalImages?: string[]) => void;
  resetProductImage: (productId: string) => void;
  resetAllProductImages: () => void;
  isChangeImageModalOpen: boolean;
  setIsChangeImageModalOpen: (open: boolean) => void;
  editingImageProduct: Product | null;
  setEditingImageProduct: (product: Product | null) => void;
}

const DEFAULT_USER: UserProfile = {
  id: 'usr-demo-01',
  name: 'Ananya Sen',
  email: 'ananya.sen@example.com',
  phone: '+91 98765 43210',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80',
  joinedDate: 'July 2025',
  addresses: [
    {
      id: 'addr-1',
      isDefault: true,
      name: 'Ananya Sen (Home)',
      street: 'Flat 4B, Silver Oak Heights, Salt Lake Sector 2',
      city: 'Kolkata',
      state: 'West Bengal',
      pincode: '700091',
      phone: '+91 98765 43210',
    },
    {
      id: 'addr-2',
      isDefault: false,
      name: 'Ananya Sen (Office)',
      street: 'DLF IT Park 2, New Town',
      city: 'Kolkata',
      state: 'West Bengal',
      pincode: '700156',
      phone: '+91 98765 43210',
    }
  ]
};

const INITIAL_ORDERS: Order[] = [
  {
    id: 'SNIRA-ORD-98421',
    date: '2026-08-20',
    items: [
      {
        productId: 'prod-necklace-01-set',
        sku: 'NECKLACE01',
        title: 'SNIRA Oxidised Silver Silver Multicolor Jewellery Set (Pack of 3)',
        price: 497,
        quantity: 1,
        imageUrl: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=600&q=80',
      },
      {
        productId: 'prod-earring-05',
        sku: 'EARRING05',
        title: 'SNIRA BUTTERFLY CUT KOREAN STONE EARRING Agate Metal Clip-on Earring',
        price: 115,
        quantity: 1,
        imageUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80',
      }
    ],
    subtotal: 612,
    gst: 18.36,
    discount: 50,
    shipping: 0,
    total: 580.36,
    paymentMethod: 'UPI',
    paymentId: 'upi_snira_893240239',
    shippingAddress: {
      fullName: 'Ananya Sen',
      phone: '+91 98765 43210',
      street: 'Flat 4B, Silver Oak Heights, Salt Lake Sector 2',
      city: 'Kolkata',
      state: 'West Bengal',
      pincode: '700091',
    },
    status: 'Shipped',
    trackingNumber: 'BLUEDART-SN-871920',
    estimatedDelivery: '2026-08-26',
  }
];

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: '⚡ Limited Flash Sale: Flat 15% Off!',
    message: 'Use code SNIRA15 at checkout on all handcrafted Jhumkas and Chokers.',
    time: '10 mins ago',
    type: 'sale',
    read: false,
    code: 'SNIRA15'
  },
  {
    id: 'notif-2',
    title: '✨ Restock Alert: Korean Pearl Clip-ons',
    message: 'EARRING05 Butterfly Cut Agate Clip-ons are back in stock in Mohanpur facility.',
    time: '2 hours ago',
    type: 'stock',
    read: false
  },
  {
    id: 'notif-3',
    title: '📦 Order Dispatched',
    message: 'Your order #SNIRA-ORD-98421 has been packed and handed over to BlueDart courier.',
    time: 'Yesterday',
    type: 'order',
    read: true
  }
];

const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'agent',
    text: 'Namaste! Welcome to SNIRA Fine & Fashion Jewellery. I am Priya from our Mohanpur studio. How may I help you today with product sizing, care instructions, or order dispatch?',
    timestamp: 'Just now',
    suggestedAction: [
      { label: '🚚 Shipping & Dispatch times', action: 'shipping' },
      { label: '✨ Jewellery Care Guide', action: 'care' },
      { label: '💎 B2B Wholesale inquiries', action: 'b2b' },
      { label: '🏷️ Best discount coupons', action: 'discount' }
    ]
  }
];

const DEFAULT_FILTERS: FilterState = {
  searchQuery: '',
  selectedCategory: 'All',
  minPrice: 0,
  maxPrice: 600,
  minRating: 0,
  selectedMaterials: [],
  inStockOnly: false,
  sortBy: 'featured',
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Custom Images state
  const [customImages, setCustomImages] = useState<Record<string, { imageUrl: string; additionalImages?: string[] }>>(() => {
    const saved = localStorage.getItem('snira_custom_images');
    return saved ? JSON.parse(saved) : {};
  });
  const [isChangeImageModalOpen, setIsChangeImageModalOpen] = useState(false);
  const [editingImageProduct, setEditingImageProduct] = useState<Product | null>(null);

  // Products computed with custom images applied
  const products = React.useMemo(() => {
    return SNIRA_PRODUCTS.map(p => {
      const custom = customImages[p.id];
      if (custom) {
        return {
          ...p,
          imageUrl: custom.imageUrl || p.imageUrl,
          additionalImages: custom.additionalImages || p.additionalImages,
        };
      }
      return p;
    });
  }, [customImages]);

  const updateProductImage = (productId: string, imageUrl: string, additionalImages?: string[]) => {
    setCustomImages(prev => {
      const updated = {
        ...prev,
        [productId]: {
          imageUrl,
          additionalImages: additionalImages !== undefined ? additionalImages : (prev[productId]?.additionalImages)
        }
      };
      localStorage.setItem('snira_custom_images', JSON.stringify(updated));
      return updated;
    });

    // Also update currently viewed product if it matches
    if (quickViewProduct && quickViewProduct.id === productId) {
      setQuickViewProduct(prev => prev ? {
        ...prev,
        imageUrl,
        additionalImages: additionalImages !== undefined ? additionalImages : prev.additionalImages
      } : null);
    }
  };

  const resetProductImage = (productId: string) => {
    setCustomImages(prev => {
      const updated = { ...prev };
      delete updated[productId];
      localStorage.setItem('snira_custom_images', JSON.stringify(updated));
      return updated;
    });

    const defaultProd = SNIRA_PRODUCTS.find(p => p.id === productId);
    if (defaultProd && quickViewProduct && quickViewProduct.id === productId) {
      setQuickViewProduct(defaultProd);
    }
  };

  const resetAllProductImages = () => {
    setCustomImages({});
    localStorage.removeItem('snira_custom_images');
  };

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [activeTab, setActiveTab] = useState<'catalog' | 'dashboard' | 'orders' | 'wishlist'>('catalog');

  // Cart
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('snira_cart');
    return saved ? JSON.parse(saved) : [
      { product: SNIRA_PRODUCTS[0], quantity: 1 }
    ];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>('SNIRA15');
  const [couponDiscount, setCouponDiscount] = useState<number>(0);

  // Wishlist
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('snira_wishlist');
    return saved ? JSON.parse(saved) : ['prod-necklace-01-set', 'prod-earring-05', 'prod-bracelet-06'];
  });

  // Auth
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('snira_user');
    return saved ? JSON.parse(saved) : DEFAULT_USER;
  });
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Reviews
  const [reviews, setReviews] = useState<ProductReview[]>(() => {
    const saved = localStorage.getItem('snira_reviews');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  // Orders
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('snira_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [latestOrder, setLatestOrder] = useState<Order | null>(null);
  const [emailReceiptModalOrder, setEmailReceiptModalOrder] = useState<Order | null>(null);

  // Filters
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  // Support Chat
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);
  const [isAgentTyping, setIsAgentTyping] = useState(false);

  // Notifications
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [isNotificationPanelOpen, setIsNotificationPanelOpen] = useState(false);
  const [floatingNotification, setFloatingNotification] = useState<NotificationItem | null>(null);

  // A/B Testing & Analytics
  const [abVariant, setAbVariant] = useState<'A' | 'B'>('A');
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);
  const [analytics, setAnalytics] = useState<AnalyticsStats>({
    pageViews: 1240,
    catalogViews: 860,
    productModalViews: 412,
    cartAdditions: 198,
    checkoutsInitiated: 84,
    ordersCompleted: 58,
    totalRevenue: 28940,
    variantAClicks: 610,
    variantBClicks: 520,
  });

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem('snira_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('snira_wishlist', JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('snira_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('snira_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('snira_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('snira_orders', JSON.stringify(orders));
  }, [orders]);

  // Periodic sale alerts
  useEffect(() => {
    const timer = setTimeout(() => {
      triggerSaleNotification(
        '🔥 Special Offer for You!',
        'Get an extra 20% off with coupon FIRSTBUY on your jewellery collection today.',
        'FIRSTBUY'
      );
    }, 6000);
    return () => clearTimeout(timer);
  }, []);

  const trackAction = (action: keyof AnalyticsStats) => {
    setAnalytics(prev => ({
      ...prev,
      [action]: typeof prev[action] === 'number' ? (prev[action] as number) + 1 : prev[action]
    }));
  };

  const toggleAbVariant = () => {
    setAbVariant(prev => {
      const next = prev === 'A' ? 'B' : 'A';
      if (next === 'A') trackAction('variantAClicks');
      else trackAction('variantBClicks');
      return next;
    });
  };

  // Cart calculations
  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.sellingPrice * item.quantity, 0);
  const cartGst = +(cartSubtotal * 0.03).toFixed(2); // 3% GST on jewellery
  const cartShipping = cartSubtotal > 499 || cartSubtotal === 0 ? 0 : 49;

  useEffect(() => {
    if (appliedCoupon === 'SNIRA15') {
      setCouponDiscount(+(cartSubtotal * 0.15).toFixed(2));
    } else if (appliedCoupon === 'FIRSTBUY') {
      setCouponDiscount(+(cartSubtotal * 0.20).toFixed(2));
    } else if (appliedCoupon === 'SPARKLE50') {
      setCouponDiscount(Math.min(50, cartSubtotal));
    } else if (appliedCoupon === 'FREESHIP') {
      setCouponDiscount(0);
    } else {
      setCouponDiscount(0);
    }
  }, [cartSubtotal, appliedCoupon]);

  const cartTotal = Math.max(0, +(cartSubtotal + cartGst + cartShipping - couponDiscount).toFixed(2));

  const addToCart = (product: Product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    trackAction('cartAdditions');
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const applyCoupon = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    const found = PROMO_CODES.find(p => p.code === cleanCode);
    if (found) {
      setAppliedCoupon(found.code);
      return { success: true, message: `Coupon ${found.code} applied! ${found.description}` };
    }
    return { success: false, message: 'Invalid or expired coupon code. Try SNIRA15 or FIRSTBUY' };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponDiscount(0);
  };

  // Wishlist
  const toggleWishlist = (productId: string) => {
    setWishlistIds(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const isWishlisted = (productId: string) => wishlistIds.includes(productId);

  // Auth
  const login = (email: string, name?: string) => {
    setUser({
      id: 'usr-' + Date.now(),
      name: name || email.split('@')[0] || 'SNIRA Customer',
      email,
      phone: '+91 98765 00000',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80',
      joinedDate: 'August 2026',
      addresses: DEFAULT_USER.addresses,
    });
    setIsAuthModalOpen(false);
  };

  const signup = (name: string, email: string, phone: string) => {
    setUser({
      id: 'usr-' + Date.now(),
      name,
      email,
      phone,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80',
      joinedDate: 'August 2026',
      addresses: [
        {
          id: 'addr-new-1',
          isDefault: true,
          name: `${name} (Home)`,
          street: 'Main Street',
          city: 'Kolkata',
          state: 'West Bengal',
          pincode: '700001',
          phone,
        }
      ],
    });
    setIsAuthModalOpen(false);
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (updated: Partial<UserProfile>) => {
    if (!user) return;
    setUser({ ...user, ...updated });
  };

  const addAddress = (address: Omit<UserProfile['addresses'][0], 'id'>) => {
    if (!user) return;
    const newAddr = {
      ...address,
      id: 'addr-' + Date.now(),
    };
    setUser({
      ...user,
      addresses: [...user.addresses, newAddr],
    });
  };

  // Reviews
  const getProductReviews = (productId: string) => {
    return reviews.filter(r => r.productId === productId);
  };

  const addReview = (newRev: Omit<ProductReview, 'id' | 'date' | 'helpfulCount'>) => {
    const review: ProductReview = {
      ...newRev,
      id: 'rev-' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      helpfulCount: 0,
    };
    setReviews(prev => [review, ...prev]);
  };

  const voteHelpful = (reviewId: string) => {
    setReviews(prev =>
      prev.map(r => (r.id === reviewId ? { ...r, helpfulCount: r.helpfulCount + 1 } : r))
    );
  };

  // Orders
  const placeOrder = (
    shippingAddress: Order['shippingAddress'],
    paymentMethod: Order['paymentMethod'],
    paymentId?: string
  ): Order => {
    const orderNumber = 'SNIRA-ORD-' + Math.floor(10000 + Math.random() * 90000);
    const trackingCode = 'BLUEDART-SN-' + Math.floor(100000 + Math.random() * 900000);
    
    // Delivery in 3-5 days
    const estDate = new Date();
    estDate.setDate(estDate.getDate() + 4);
    const estimatedDelivery = estDate.toISOString().split('T')[0];

    const newOrder: Order = {
      id: orderNumber,
      date: new Date().toISOString().split('T')[0],
      items: cart.map(item => ({
        productId: item.product.id,
        sku: item.product.sku,
        title: item.product.title,
        price: item.product.sellingPrice,
        quantity: item.quantity,
        imageUrl: item.product.imageUrl,
      })),
      subtotal: cartSubtotal,
      gst: cartGst,
      discount: couponDiscount,
      shipping: cartShipping,
      total: cartTotal,
      paymentMethod,
      paymentId: paymentId || `pay_${Date.now()}`,
      shippingAddress,
      status: 'Processing',
      trackingNumber: trackingCode,
      estimatedDelivery,
    };

    setOrders(prev => [newOrder, ...prev]);
    setLatestOrder(newOrder);
    clearCart();
    setIsCheckoutOpen(false);

    // Track analytics
    trackAction('ordersCompleted');
    setAnalytics(prev => ({
      ...prev,
      totalRevenue: prev.totalRevenue + newOrder.total
    }));

    // Trigger confirmation notification
    triggerSaleNotification(
      '🎉 Order Placed Successfully!',
      `Order #${newOrder.id} has been confirmed. Confirmation email & tracking details have been generated.`,
    );

    return newOrder;
  };

  // Filters
  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const filteredProducts = products.filter(product => {
    // Search
    if (filters.searchQuery.trim()) {
      const q = filters.searchQuery.toLowerCase();
      const matchTitle = product.title.toLowerCase().includes(q);
      const matchSku = product.sku.toLowerCase().includes(q);
      const matchFsn = product.flipkartFsn.toLowerCase().includes(q);
      const matchMat = product.material.toLowerCase().includes(q);
      const matchType = product.type.toLowerCase().includes(q);
      if (!matchTitle && !matchSku && !matchFsn && !matchMat && !matchType) {
        return false;
      }
    }

    // Category
    if (filters.selectedCategory !== 'All' && product.category !== filters.selectedCategory) {
      return false;
    }

    // Price
    if (product.sellingPrice < filters.minPrice || product.sellingPrice > filters.maxPrice) {
      return false;
    }

    // Rating
    if (filters.minRating > 0 && product.rating < filters.minRating) {
      return false;
    }

    // Materials
    if (filters.selectedMaterials.length > 0) {
      const hasMat = filters.selectedMaterials.some(m => product.material.toLowerCase().includes(m.toLowerCase()));
      if (!hasMat) return false;
    }

    // Stock
    if (filters.inStockOnly && !product.inStock) {
      return false;
    }

    return true;
  }).sort((a, b) => {
    if (filters.sortBy === 'price-low') return a.sellingPrice - b.sellingPrice;
    if (filters.sortBy === 'price-high') return b.sellingPrice - a.sellingPrice;
    if (filters.sortBy === 'rating') return b.rating - a.rating;
    if (filters.sortBy === 'discount') {
      const discA = ((a.mrp - a.sellingPrice) / a.mrp);
      const discB = ((b.mrp - b.sellingPrice) / b.mrp);
      return discB - discA;
    }
    // Default featured
    return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
  });

  // Support Chat
  const sendChatMessage = (text: string) => {
    const userMsg: ChatMessage = {
      id: 'msg-' + Date.now(),
      sender: 'user',
      text,
      timestamp: 'Just now',
    };
    setChatMessages(prev => [...prev, userMsg]);
    setIsAgentTyping(true);

    setTimeout(() => {
      let reply = '';
      const lower = text.toLowerCase();
      
      if (lower.includes('ship') || lower.includes('dispatch') || lower.includes('track') || lower.includes('deliver') || lower.includes('mohanpur')) {
        reply = '🚚 All SNIRA jewellery orders are carefully cushioned and dispatched within 24–48 hours directly from our Mohanpur, West Bengal facility. Transit across India takes 3–5 business days via BlueDart/Ekart with live SMS & tracking updates.';
      } else if (lower.includes('care') || lower.includes('water') || lower.includes('clean') || lower.includes('tarnish') || lower.includes('storage')) {
        reply = '✨ Official SNIRA Care Instructions: Keep your jewellery away from water, perfumes, and sanitizers. Store each item in separate airtight zip-pouches to prevent oxidation. Clean with a dry microfiber cloth after every wear!';
      } else if (lower.includes('b2b') || lower.includes('wholesale') || lower.includes('bulk') || lower.includes('distributor')) {
        reply = '💎 B2B & Wholesale Orders: We provide custom wholesale pricing and bulk dispatch direct from our Mohanpur manufacturing unit. You can contact our seller desk or place a direct distributor request via email at b2b@snirajewellery.in.';
      } else if (lower.includes('coupon') || lower.includes('discount') || lower.includes('offer') || lower.includes('sale') || lower.includes('code')) {
        reply = '🏷️ Active Discounts: Use code SNIRA15 for 15% off your entire cart, or FIRSTBUY for 20% off your first purchase. Plus, orders above ₹499 qualify for Free Express Shipping!';
      } else if (lower.includes('return') || lower.includes('exchange') || lower.includes('refund')) {
        reply = '🔄 We offer a hassle-free 7-day replacement guarantee if any item arrives damaged or defective in transit.';
      } else if (lower.includes('earring') || lower.includes('jhumka') || lower.includes('clip-on')) {
        reply = '👂 We have 23 handcrafted earring styles in our catalog, including non-pierced Korean clip-ons (EARRING05, EART01) and traditional Bengali oxidized jhumkis (EARRING06). Would you like me to filter for them?';
      } else {
        reply = `Thank you for reaching out! I've noted: "${text}". Our expert jewellery consultant Priya is ready to help you pick the best matching earrings, bangles, or necklaces. Is there a specific occasion you are dressing up for?`;
      }

      const botMsg: ChatMessage = {
        id: 'msg-' + (Date.now() + 1),
        sender: 'agent',
        text: reply,
        timestamp: 'Just now',
      };
      setChatMessages(prev => [...prev, botMsg]);
      setIsAgentTyping(false);
    }, 1000);
  };

  // Notifications
  const unreadNotificationCount = notifications.filter(n => !n.read).length;

  const markNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const triggerSaleNotification = (title: string, message: string, code?: string) => {
    const notif: NotificationItem = {
      id: 'notif-' + Date.now(),
      title,
      message,
      time: 'Just now',
      type: 'sale',
      read: false,
      code,
    };
    setNotifications(prev => [notif, ...prev]);
    setFloatingNotification(notif);
  };

  const dismissFloatingNotification = () => {
    setFloatingNotification(null);
  };

  return (
    <AppContext.Provider
      value={{
        products,
        selectedProduct,
        setSelectedProduct,
        quickViewProduct,
        setQuickViewProduct,
        activeTab,
        setActiveTab,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        appliedCoupon,
        couponDiscount,
        applyCoupon,
        removeCoupon,
        cartSubtotal,
        cartGst,
        cartShipping,
        cartTotal,
        wishlistIds,
        toggleWishlist,
        isWishlisted,
        user,
        isAuthenticated: !!user,
        isAuthModalOpen,
        setIsAuthModalOpen,
        login,
        signup,
        logout,
        updateProfile,
        addAddress,
        reviews,
        getProductReviews,
        addReview,
        voteHelpful,
        orders,
        isCheckoutOpen,
        setIsCheckoutOpen,
        latestOrder,
        setLatestOrder,
        placeOrder,
        filters,
        setFilters,
        resetFilters,
        filteredProducts,
        isChatOpen,
        setIsChatOpen,
        chatMessages,
        sendChatMessage,
        isAgentTyping,
        notifications,
        unreadNotificationCount,
        markNotificationsAsRead,
        triggerSaleNotification,
        isNotificationPanelOpen,
        setIsNotificationPanelOpen,
        floatingNotification,
        dismissFloatingNotification,
        abVariant,
        toggleAbVariant,
        analytics,
        isAnalyticsOpen,
        setIsAnalyticsOpen,
        trackAction,
        emailReceiptModalOrder,
        setEmailReceiptModalOrder,
        customImages,
        updateProductImage,
        resetProductImage,
        resetAllProductImages,
        isChangeImageModalOpen,
        setIsChangeImageModalOpen,
        editingImageProduct,
        setEditingImageProduct,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
