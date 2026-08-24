import React, { useState, useEffect } from 'react';
import { 
  X, 
  Star, 
  Heart, 
  ShoppingBag, 
  Zap, 
  ShieldCheck, 
  Truck, 
  Droplets, 
  Package, 
  Sparkles, 
  ThumbsUp, 
  MessageSquarePlus,
  CheckCircle2,
  Share2,
  Camera,
  Layers
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';

export const ProductDetailModal: React.FC = () => {
  const { 
    quickViewProduct, 
    setQuickViewProduct, 
    addToCart, 
    toggleWishlist, 
    isWishlisted,
    getProductReviews,
    addReview,
    voteHelpful,
    user,
    setIsAuthModalOpen,
    setIsCheckoutOpen,
    setEditingImageProduct,
    setIsChangeImageModalOpen
  } = useApp();

  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'care' | 'reviews'>('details');
  const [selectedImage, setSelectedImage] = useState<string>('');
  
  // Write Review form state
  const [isWritingReview, setIsWritingReview] = useState(false);
  const [newRating, setNewRating] = useState(5);
  const [newTitle, setNewTitle] = useState('');
  const [newComment, setNewComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedImage(quickViewProduct.imageUrl);
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const wishlisted = isWishlisted(product.id);
  const discountPercent = Math.round(((product.mrp - product.sellingPrice) / product.mrp) * 100);
  const reviews = getProductReviews(product.id);

  // All gallery angles
  const allImages = [product.imageUrl, ...(product.additionalImages || [])].filter((url, idx, arr) => arr.indexOf(url) === idx);

  const handleOpenChangeImage = () => {
    setEditingImageProduct(product);
    setIsChangeImageModalOpen(true);
  };

  const handleAddReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    addReview({
      productId: product.id,
      userName: user ? user.name : 'Verified Customer',
      userAvatar: user?.avatar,
      rating: newRating,
      title: newTitle || 'Great Jewellery Item!',
      comment: newComment,
      verifiedPurchase: true,
    });

    setIsWritingReview(false);
    setNewTitle('');
    setNewComment('');
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 4000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    setQuickViewProduct(null);
    setIsCheckoutOpen(true);
  };

  return (
    <div 
      id="product-detail-modal-backdrop"
      className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
      onClick={() => setQuickViewProduct(null)}
    >
      <div 
        id="product-detail-modal-container"
        onClick={e => e.stopPropagation()}
        className="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-stone-200 divide-y divide-stone-100"
      >
        {/* Close Button */}
        <button
          id="close-product-modal-btn"
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-stone-100/90 text-stone-600 hover:bg-stone-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
          {/* Left: Product Image & Badges */}
          <div className="space-y-3">
            <div className="relative aspect-square rounded-xl overflow-hidden bg-stone-100 border border-stone-200 group">
              <img
                src={selectedImage || product.imageUrl}
                alt={product.title}
                className="w-full h-full object-cover object-center transition-all duration-300"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                {product.isBestSeller && (
                  <span className="bg-amber-700 text-amber-50 text-xs font-bold px-2.5 py-0.5 rounded shadow-sm flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Best Seller
                  </span>
                )}
                {discountPercent > 0 && (
                  <span className="bg-rose-600 text-white text-xs font-bold px-2.5 py-0.5 rounded shadow-sm">
                    {discountPercent}% OFF
                  </span>
                )}
              </div>

              {/* Change Image Button Overlay */}
              <button
                id="modal-change-image-btn"
                onClick={handleOpenChangeImage}
                title="Change or upload custom photo for this product"
                className="absolute bottom-3 right-3 px-3 py-1.5 bg-stone-900/85 hover:bg-stone-900 text-amber-300 text-xs font-semibold rounded-full shadow-lg backdrop-blur-xs flex items-center gap-1.5 transition-all transform group-hover:scale-105"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Change Image</span>
              </button>
            </div>

            {/* Multi-angle Thumbnail Strip */}
            {allImages.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                {allImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(img)}
                    className={`relative w-14 h-14 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                      (selectedImage || product.imageUrl) === img
                        ? 'border-amber-600 ring-2 ring-amber-400/40 scale-105'
                        : 'border-stone-200 opacity-70 hover:opacity-100 hover:border-stone-400'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Angle ${i + 1}`}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}
                
                {/* Quick Add / Manage Button */}
                <button
                  onClick={handleOpenChangeImage}
                  className="w-14 h-14 rounded-lg border-2 border-dashed border-stone-300 hover:border-amber-500 text-stone-400 hover:text-amber-700 flex flex-col items-center justify-center text-[10px] font-semibold shrink-0 transition-colors"
                >
                  <Camera className="w-4 h-4 mb-0.5" />
                  <span>More</span>
                </button>
              </div>
            )}

            {/* Quick trust metrics */}
            <div className="grid grid-cols-2 gap-2 text-xs text-stone-600">
              <div className="p-2.5 rounded-lg bg-stone-50 border border-stone-200 flex items-center gap-2">
                <Truck className="w-4 h-4 text-amber-700 shrink-0" />
                <span>Ready Stock (Mohanpur WB)</span>
              </div>
              <div className="p-2.5 rounded-lg bg-stone-50 border border-stone-200 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>GST Slab 3% (HSN: 71179010)</span>
              </div>
            </div>
          </div>

          {/* Right: Info, Price, Actions */}
          <div className="flex flex-col justify-between space-y-4">
            <div>
              {/* Category & SKU */}
              <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
                <span className="font-mono font-medium text-amber-900 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                  SKU: {product.sku}
                </span>
                <span className="font-mono text-[11px] text-stone-400">
                  FSN: {product.flipkartFsn}
                </span>
              </div>

              {/* Title */}
              <h2 className="text-lg sm:text-xl font-bold text-stone-900 leading-snug">
                {product.title}
              </h2>

              {/* Rating */}
              <div className="flex items-center gap-2 my-2">
                <div className="flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded text-xs font-bold">
                  <span>{product.rating}</span>
                  <Star className="w-3.5 h-3.5 fill-emerald-700 text-emerald-700" />
                </div>
                <span className="text-xs text-stone-500">
                  {product.reviewCount} customer ratings • Verified Flipkart Catalogue
                </span>
              </div>

              {/* Price */}
              <div className="my-3 p-3 bg-stone-50 rounded-xl border border-stone-200 flex items-baseline justify-between">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-stone-900 font-serif">
                      ₹{product.sellingPrice}
                    </span>
                    <span className="text-sm text-stone-400 line-through">
                      MRP ₹{product.mrp}
                    </span>
                    <span className="text-xs font-bold text-rose-600">
                      Save ₹{product.mrp - product.sellingPrice} ({discountPercent}%)
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    Inclusive of all taxes & 3% GST
                  </p>
                </div>
                <div className="text-right">
                  <span className="inline-block px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[11px] font-bold rounded-full">
                    {product.stockCount} In Stock
                  </span>
                </div>
              </div>

              {/* Description & specs */}
              <div className="text-xs text-stone-600 space-y-1.5 mb-4">
                <p className="leading-relaxed">{product.description}</p>
                <div className="pt-2 grid grid-cols-2 gap-2 text-stone-700">
                  <div><strong>Material:</strong> {product.material}</div>
                  <div><strong>Style:</strong> {product.type}</div>
                  <div><strong>Origin:</strong> Mohanpur, India</div>
                  <div><strong>Packaging:</strong> Cushioned Box</div>
                </div>
              </div>
            </div>

            {/* Actions: Quantity + Add to Cart + Buy Now */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-stone-300 rounded-lg overflow-hidden bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1.5 text-stone-600 hover:bg-stone-100 text-sm font-semibold"
                  >
                    -
                  </button>
                  <span className="px-3 py-1.5 text-xs font-bold text-stone-900">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))}
                    className="px-3 py-1.5 text-stone-600 hover:bg-stone-100 text-sm font-semibold"
                  >
                    +
                  </button>
                </div>

                {/* Wishlist Button */}
                <button
                  id="modal-wishlist-toggle"
                  onClick={() => toggleWishlist(product.id)}
                  className={`flex-1 py-2 px-3 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                    wishlisted
                      ? 'bg-rose-50 border-rose-300 text-rose-600'
                      : 'border-stone-300 text-stone-700 hover:bg-stone-50'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current text-rose-600' : ''}`} />
                  <span>{wishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  id="modal-add-cart-btn"
                  onClick={() => {
                    addToCart(product, quantity);
                    setQuickViewProduct(null);
                  }}
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-all active:scale-95"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>

                <button
                  id="modal-buy-now-btn"
                  onClick={handleBuyNow}
                  className="w-full bg-stone-900 hover:bg-stone-800 text-amber-300 font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-all active:scale-95"
                >
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span>Fast Buy Now</span>
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Sub-tabs: Care Instructions & Customer Reviews */}
        <div className="p-6 bg-stone-50/50">
          <div className="flex border-b border-stone-200 mb-4 gap-6">
            <button
              id="tab-btn-care"
              onClick={() => setActiveTab('details')}
              className={`pb-2 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 ${
                activeTab === 'details'
                  ? 'border-amber-600 text-amber-900'
                  : 'border-transparent text-stone-400 hover:text-stone-700'
              }`}
            >
              Jewellery Care & Dispatch
            </button>
            <button
              id="tab-btn-reviews"
              onClick={() => setActiveTab('reviews')}
              className={`pb-2 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 flex items-center gap-1.5 ${
                activeTab === 'reviews'
                  ? 'border-amber-600 text-amber-900'
                  : 'border-transparent text-stone-400 hover:text-stone-700'
              }`}
            >
              <span>Customer Reviews</span>
              <span className="px-1.5 py-0.2 rounded-full bg-stone-200 text-stone-700 text-[10px]">
                {reviews.length}
              </span>
            </button>
          </div>

          {/* Care Guidelines Tab */}
          {activeTab === 'details' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-white rounded-xl border border-stone-200">
                <div className="flex items-center gap-1.5 text-amber-800 font-semibold mb-1">
                  <Droplets className="w-4 h-4 text-amber-600" />
                  <span>Moisture Protection</span>
                </div>
                <p className="text-stone-600 text-[11px] leading-relaxed">
                  Keep away from water, perfumes, lotions, and sanitizers to prevent surface tarnishing.
                </p>
              </div>
              <div className="p-3 bg-white rounded-xl border border-stone-200">
                <div className="flex items-center gap-1.5 text-amber-800 font-semibold mb-1">
                  <Package className="w-4 h-4 text-amber-600" />
                  <span>Airtight Storage</span>
                </div>
                <p className="text-stone-600 text-[11px] leading-relaxed">
                  Store each piece separately in airtight zip-pouches to prevent oxidation and friction damage.
                </p>
              </div>
              <div className="p-3 bg-white rounded-xl border border-stone-200">
                <div className="flex items-center gap-1.5 text-amber-800 font-semibold mb-1">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  <span>Gentle Cleaning</span>
                </div>
                <p className="text-stone-600 text-[11px] leading-relaxed">
                  Wipe gently with a soft, dry microfiber cloth after every wear before placing in pouches.
                </p>
              </div>
            </div>
          )}

          {/* Reviews Tab */}
          {activeTab === 'reviews' && (
            <div className="space-y-4">
              {/* Header & Write Review Action */}
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-stone-900">
                    Ratings & Reviews ({reviews.length})
                  </h4>
                  <p className="text-[11px] text-stone-500">
                    Real feedback from verified SNIRA jewellery buyers.
                  </p>
                </div>
                <button
                  id="toggle-write-review-btn"
                  onClick={() => setIsWritingReview(!isWritingReview)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-semibold transition-colors"
                >
                  <MessageSquarePlus className="w-3.5 h-3.5" />
                  <span>{isWritingReview ? 'Cancel' : 'Write a Review'}</span>
                </button>
              </div>

              {reviewSubmitted && (
                <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Thank you! Your verified review has been published.</span>
                </div>
              )}

              {/* Write Review Form */}
              {isWritingReview && (
                <form onSubmit={handleAddReviewSubmit} className="p-4 bg-white rounded-xl border border-stone-200 space-y-3">
                  <div className="flex items-center gap-2">
                    <label className="text-xs font-semibold text-stone-700">Rating:</label>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setNewRating(star)}
                          className="p-1 text-amber-500 hover:scale-110 transition-transform"
                        >
                          <Star className={`w-5 h-5 ${star <= newRating ? 'fill-amber-500' : 'text-stone-300'}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <input
                      id="review-title-input"
                      type="text"
                      placeholder="Headline or summary (e.g. Stunning craftsmanship!)"
                      value={newTitle}
                      onChange={e => setNewTitle(e.target.value)}
                      className="w-full text-xs p-2 rounded-lg border border-stone-300 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <textarea
                      id="review-comment-input"
                      required
                      rows={3}
                      placeholder="Share details about the fit, finish, sparkle, packaging, or comfort..."
                      value={newComment}
                      onChange={e => setNewComment(e.target.value)}
                      className="w-full text-xs p-2 rounded-lg border border-stone-300 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setIsWritingReview(false)}
                      className="px-3 py-1.5 text-xs text-stone-500 hover:text-stone-800"
                    >
                      Cancel
                    </button>
                    <button
                      id="submit-review-btn"
                      type="submit"
                      className="px-4 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-semibold shadow-sm"
                    >
                      Post Review
                    </button>
                  </div>
                </form>
              )}

              {/* Reviews List */}
              <div className="space-y-3">
                {reviews.length === 0 ? (
                  <p className="text-xs text-stone-400 py-3 text-center">
                    No reviews yet for this listing. Be the first to write one!
                  </p>
                ) : (
                  reviews.map(rev => (
                    <div key={rev.id} className="p-3.5 bg-white rounded-xl border border-stone-200 text-xs space-y-1.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-stone-900">{rev.userName}</span>
                          {rev.verifiedPurchase && (
                            <span className="inline-flex items-center gap-0.5 text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200">
                              <CheckCircle2 className="w-2.5 h-2.5" /> Verified Purchase
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-stone-400">{rev.date}</span>
                      </div>

                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map(st => (
                          <Star
                            key={st}
                            className={`w-3 h-3 ${st <= rev.rating ? 'fill-amber-500 text-amber-500' : 'text-stone-200'}`}
                          />
                        ))}
                        {rev.title && <span className="font-bold text-stone-800 ml-1.5">{rev.title}</span>}
                      </div>

                      <p className="text-stone-600 text-[11px] leading-relaxed">
                        {rev.comment}
                      </p>

                      <div className="pt-1 flex items-center justify-between text-[11px] text-stone-400">
                        <span>Reviewed in India</span>
                        <button
                          onClick={() => voteHelpful(rev.id)}
                          className="inline-flex items-center gap-1 text-stone-500 hover:text-amber-800"
                        >
                          <ThumbsUp className="w-3 h-3" />
                          <span>Helpful ({rev.helpfulCount})</span>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
