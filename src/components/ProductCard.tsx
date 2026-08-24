import React from 'react';
import { Heart, ShoppingBag, Star, Eye, Check, Sparkles, Camera } from 'lucide-react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { 
    addToCart, 
    toggleWishlist, 
    isWishlisted, 
    setQuickViewProduct,
    abVariant,
    setEditingImageProduct,
    setIsChangeImageModalOpen
  } = useApp();

  const wishlisted = isWishlisted(product.id);
  const discountPercent = Math.round(((product.mrp - product.sellingPrice) / product.mrp) * 100);

  const handleOpenChangeImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingImageProduct(product);
    setIsChangeImageModalOpen(true);
  };

  return (
    <div 
      id={`product-card-${product.id}`}
      className={`group relative flex flex-col justify-between rounded-xl bg-white border border-stone-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden ${
        abVariant === 'A' ? 'hover:border-amber-400/80' : 'hover:border-stone-400'
      }`}
    >
      {/* Top Image Section */}
      <div className="relative aspect-square w-full overflow-hidden bg-stone-100">
        <img
          src={product.imageUrl}
          alt={product.title}
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          referrerPolicy="no-referrer"
        />

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
          {product.isBestSeller && (
            <span className="inline-flex items-center gap-1 bg-amber-700 text-amber-50 text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">
              <Sparkles className="w-2.5 h-2.5" /> Best Seller
            </span>
          )}
          {discountPercent > 0 && (
            <span className="bg-rose-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Action Buttons Top Right */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5 z-10">
          {/* Wishlist Button */}
          <button
            id={`wishlist-toggle-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`p-2 rounded-full shadow-sm backdrop-blur-md transition-all ${
              wishlisted
                ? 'bg-rose-50 text-rose-600 ring-1 ring-rose-300'
                : 'bg-white/80 text-stone-600 hover:text-rose-600 hover:bg-white'
            }`}
          >
            <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
          </button>

          {/* Quick Change Image Button */}
          <button
            id={`change-image-btn-${product.id}`}
            onClick={handleOpenChangeImage}
            title="Change this product photo"
            aria-label="Change product photo"
            className="p-2 rounded-full shadow-sm backdrop-blur-md bg-white/80 text-stone-600 hover:text-amber-700 hover:bg-white opacity-0 group-hover:opacity-100 transition-all transform translate-x-1 group-hover:translate-x-0"
          >
            <Camera className="w-4 h-4" />
          </button>
        </div>

        {/* Quick View Hover Button */}
        <div className="absolute inset-0 bg-stone-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
          <button
            id={`quick-view-btn-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              setQuickViewProduct(product);
            }}
            className="pointer-events-auto bg-stone-900/90 text-stone-100 text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-lg hover:bg-stone-800 flex items-center gap-1.5 transition-transform transform translate-y-2 group-hover:translate-y-0"
          >
            <Eye className="w-3.5 h-3.5 text-amber-400" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-3.5 flex-1 flex flex-col justify-between">
        <div>
          {/* SKU & Category Tag */}
          <div className="flex items-center justify-between text-[11px] text-stone-500 mb-1">
            <span className="font-mono font-medium text-amber-900 bg-amber-50 px-1.5 py-0.2 rounded border border-amber-200">
              SKU: {product.sku}
            </span>
            <span className="truncate max-w-[120px] text-stone-400">{product.category}</span>
          </div>

          {/* Title */}
          <h3 
            onClick={() => setQuickViewProduct(product)}
            className="text-xs sm:text-sm font-semibold text-stone-900 line-clamp-2 hover:text-amber-800 cursor-pointer transition-colors leading-snug mb-1.5"
            title={product.title}
          >
            {product.title}
          </h3>

          {/* Material Specs */}
          <p className="text-[11px] text-stone-500 line-clamp-1 mb-2">
            {product.material}
          </p>

          {/* Rating & Review Counter */}
          <div className="flex items-center gap-1.5 mb-2.5">
            <div className="flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-200 px-1.5 py-0.5 rounded text-[11px] font-bold">
              <span>{product.rating}</span>
              <Star className="w-3 h-3 fill-emerald-700 text-emerald-700" />
            </div>
            <span className="text-[11px] text-stone-400">({product.reviewCount} reviews)</span>
          </div>
        </div>

        {/* Price & Action Section */}
        <div className="pt-2 border-t border-stone-100 flex items-end justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base sm:text-lg font-bold text-stone-900 font-serif">
                ₹{product.sellingPrice}
              </span>
              <span className="text-xs text-stone-400 line-through">
                ₹{product.mrp}
              </span>
            </div>
            <span className="block text-[10px] text-stone-400 font-mono">
              FSN: {product.flipkartFsn.slice(0, 10)}...
            </span>
          </div>

          {/* Add to Cart Button */}
          <button
            id={`add-cart-btn-${product.id}`}
            onClick={() => addToCart(product, 1)}
            disabled={!product.inStock}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm ${
              product.inStock
                ? 'bg-amber-600 hover:bg-amber-700 text-white active:scale-95'
                : 'bg-stone-200 text-stone-400 cursor-not-allowed'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};
