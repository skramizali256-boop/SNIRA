export type ProductCategory = 'All' | 'Earrings & Drops' | 'Bangles & Bracelets' | 'Necklaces & Chains' | 'Complete Jewellery Sets';

export interface ProductReview {
  id: string;
  productId: string;
  userName: string;
  userAvatar?: string;
  rating: number; // 1 to 5
  date: string;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  helpfulCount: number;
}

export interface Product {
  id: string;
  sku: string;
  title: string;
  category: ProductCategory;
  flipkartFsn: string;
  mrp: number;
  sellingPrice: number;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  additionalImages?: string[];
  description: string;
  material: string;
  plating?: string;
  stoneType?: string;
  type: string;
  inStock: boolean;
  stockCount: number;
  hsn: string;
  gstSlab: string;
  featured?: boolean;
  isBestSeller?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  productId: string;
  sku: string;
  title: string;
  price: number;
  quantity: number;
  imageUrl: string;
}

export type OrderStatus = 'Processing' | 'Packed at Mohanpur' | 'Shipped' | 'Out for Delivery' | 'Delivered';

export interface Order {
  id: string;
  date: string;
  items: OrderItem[];
  subtotal: number;
  gst: number;
  discount: number;
  shipping: number;
  total: number;
  paymentMethod: 'UPI' | 'Card' | 'NetBanking' | 'COD';
  paymentId?: string;
  shippingAddress: {
    fullName: string;
    phone: string;
    street: string;
    city: string;
    state: string;
    pincode: string;
  };
  status: OrderStatus;
  trackingNumber: string;
  estimatedDelivery: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  joinedDate: string;
  addresses: {
    id: string;
    isDefault: boolean;
    name: string;
    street: string;
    city: string;
    state: string;
    pincode: string;
    phone: string;
  }[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot' | 'agent';
  text: string;
  timestamp: string;
  suggestedAction?: {
    label: string;
    action: string;
  }[];
}

export interface PromoAlert {
  id: string;
  title: string;
  description: string;
  code: string;
  discountPercent: number;
  expiresIn: string;
  category?: ProductCategory;
}

export interface FilterState {
  searchQuery: string;
  selectedCategory: ProductCategory;
  minPrice: number;
  maxPrice: number;
  minRating: number;
  selectedMaterials: string[];
  inStockOnly: boolean;
  sortBy: 'featured' | 'price-low' | 'price-high' | 'rating' | 'discount';
}
