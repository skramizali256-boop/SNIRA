import React, { useState, useEffect } from 'react';
import { 
  X, 
  Upload, 
  Image as ImageIcon, 
  Link as LinkIcon, 
  RotateCcw, 
  Check, 
  Sparkles, 
  Search, 
  Plus, 
  Trash2, 
  Eye,
  Sliders,
  CheckCircle2,
  FolderOpen
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { JEWELRY_PRESET_IMAGES, JewelryPresetImage } from '../data/jewelryImages';
import { Product } from '../types';

export const ChangeImageModal: React.FC = () => {
  const { 
    isChangeImageModalOpen, 
    setIsChangeImageModalOpen, 
    editingImageProduct, 
    setEditingImageProduct, 
    products, 
    updateProductImage, 
    resetProductImage,
    resetAllProductImages
  } = useApp();

  const [selectedProductId, setSelectedProductId] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'presets' | 'upload' | 'url' | 'gallery'>('presets');
  const [presetCategory, setPresetCategory] = useState<string>('All');
  const [presetSearch, setPresetSearch] = useState<string>('');
  
  // Custom URL input
  const [urlInput, setUrlInput] = useState<string>('');
  const [urlPreviewValid, setUrlPreviewValid] = useState<boolean | null>(null);
  
  // Staged image to apply
  const [stagedImageUrl, setStagedImageUrl] = useState<string>('');
  const [stagedAdditionalImages, setStagedAdditionalImages] = useState<string[]>([]);
  const [newGalleryUrl, setNewGalleryUrl] = useState<string>('');
  
  // Toast feedback
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Sync selected product when modal opens or editingImageProduct changes
  useEffect(() => {
    if (editingImageProduct) {
      setSelectedProductId(editingImageProduct.id);
      setStagedImageUrl(editingImageProduct.imageUrl);
      setStagedAdditionalImages(editingImageProduct.additionalImages || []);
      setUrlInput(editingImageProduct.imageUrl);
    } else if (products.length > 0 && !selectedProductId) {
      setSelectedProductId(products[0].id);
      setStagedImageUrl(products[0].imageUrl);
      setStagedAdditionalImages(products[0].additionalImages || []);
      setUrlInput(products[0].imageUrl);
    }
  }, [editingImageProduct, isChangeImageModalOpen, products]);

  // Handle dropdown product change
  const handleProductSelect = (id: string) => {
    setSelectedProductId(id);
    const prod = products.find(p => p.id === id);
    if (prod) {
      setStagedImageUrl(prod.imageUrl);
      setStagedAdditionalImages(prod.additionalImages || []);
      setUrlInput(prod.imageUrl);
    }
  };

  if (!isChangeImageModalOpen) return null;

  const currentProduct = products.find(p => p.id === selectedProductId) || products[0];

  // Handle Preset Selection
  const handleSelectPreset = (preset: JewelryPresetImage) => {
    setStagedImageUrl(preset.imageUrl);
    setUrlInput(preset.imageUrl);
  };

  // Handle File Upload from Device
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Read as Data URL
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        const dataUrl = event.target.result as string;
        setStagedImageUrl(dataUrl);
        setUrlInput(dataUrl);
      }
    };
    reader.readAsDataURL(file);
  };

  // Handle Drag & Drop
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        const dataUrl = event.target.result as string;
        setStagedImageUrl(dataUrl);
        setUrlInput(dataUrl);
      }
    };
    reader.readAsDataURL(file);
  };

  // Handle URL Apply
  const handleApplyUrl = () => {
    if (!urlInput.trim()) return;
    setStagedImageUrl(urlInput.trim());
    setUrlPreviewValid(true);
  };

  // Add Additional Gallery Image
  const handleAddGalleryImage = () => {
    if (!newGalleryUrl.trim()) return;
    setStagedAdditionalImages(prev => [...prev, newGalleryUrl.trim()]);
    setNewGalleryUrl('');
  };

  // Remove Gallery Image
  const handleRemoveGalleryImage = (index: number) => {
    setStagedAdditionalImages(prev => prev.filter((_, i) => i !== index));
  };

  // Apply Changes to App State & LocalStorage
  const handleSaveChanges = () => {
    if (!currentProduct) return;
    updateProductImage(currentProduct.id, stagedImageUrl, stagedAdditionalImages);
    setToastMessage(`Image updated for SKU: ${currentProduct.sku}`);
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 3000);
  };

  // Reset this Product to Mohanpur original
  const handleResetProduct = () => {
    if (!currentProduct) return;
    resetProductImage(currentProduct.id);
    const prod = products.find(p => p.id === currentProduct.id);
    if (prod) {
      setStagedImageUrl(prod.imageUrl);
      setStagedAdditionalImages(prod.additionalImages || []);
      setUrlInput(prod.imageUrl);
    }
    setToastMessage(`Restored original photo for SKU: ${currentProduct.sku}`);
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 3000);
  };

  // Filter presets
  const filteredPresets = JEWELRY_PRESET_IMAGES.filter(preset => {
    const matchesCat = presetCategory === 'All' || preset.category === presetCategory;
    const matchesSearch = !presetSearch.trim() || 
      preset.title.toLowerCase().includes(presetSearch.toLowerCase()) ||
      preset.tags.some(t => t.toLowerCase().includes(presetSearch.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  return (
    <div 
      id="change-image-modal-backdrop"
      className="fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
      onClick={() => setIsChangeImageModalOpen(false)}
    >
      <div 
        id="change-image-modal-container"
        onClick={e => e.stopPropagation()}
        className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto border border-stone-200 flex flex-col"
      >
        {/* Header Bar */}
        <div className="p-4 sm:p-5 bg-stone-900 text-stone-100 rounded-t-2xl flex items-center justify-between border-b border-stone-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-400/20 text-amber-300 border border-amber-400/30">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-amber-200 font-serif">
                Change & Customize Product Images
              </h2>
              <p className="text-xs text-stone-400">
                Select high-definition jewellery presets, upload from your device, or paste image URLs.
              </p>
            </div>
          </div>

          <button
            id="close-image-modal-btn"
            onClick={() => setIsChangeImageModalOpen(false)}
            className="p-2 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Product Selector Header Strip */}
        <div className="p-4 bg-stone-50 border-b border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 flex-1 max-w-md">
            <label className="font-semibold text-stone-700 whitespace-nowrap">Target Product:</label>
            <select
              id="product-image-select-dropdown"
              value={selectedProductId}
              onChange={e => handleProductSelect(e.target.value)}
              className="w-full bg-white border border-stone-300 rounded-lg px-3 py-1.5 text-xs text-stone-800 font-medium focus:outline-none focus:border-amber-500 shadow-sm"
            >
              {products.map(prod => (
                <option key={prod.id} value={prod.id}>
                  [{prod.sku}] {prod.title.slice(0, 45)}... (₹{prod.sellingPrice})
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="reset-current-image-btn"
              onClick={handleResetProduct}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-300 bg-white hover:bg-stone-100 text-stone-700 text-xs font-semibold transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Original</span>
            </button>
            <button
              id="reset-all-images-btn"
              onClick={resetAllProductImages}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 bg-stone-100 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 text-stone-600 text-xs font-semibold transition-colors"
            >
              <span>Reset All</span>
            </button>
          </div>
        </div>

        {/* Modal Body: Left Preview & Right Controls */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-4 sm:p-6 flex-1">
          
          {/* Left Column: Live Preview & Gallery Thumbs (4 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">
                Live Image Preview
              </span>
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-stone-100 border border-stone-300 shadow-inner group">
                <img
                  src={stagedImageUrl || currentProduct?.imageUrl}
                  alt={currentProduct?.title || 'Preview'}
                  className="w-full h-full object-cover object-center transition-all duration-300"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80';
                  }}
                />
                <div className="absolute top-2.5 left-2.5 bg-stone-900/80 backdrop-blur-xs text-amber-300 text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                  SKU: {currentProduct?.sku}
                </div>
                <div className="absolute bottom-2.5 right-2.5 bg-white/90 backdrop-blur-xs text-stone-900 text-[11px] font-bold px-2 py-1 rounded shadow">
                  ₹{currentProduct?.sellingPrice}
                </div>
              </div>
            </div>

            {/* Product Meta Info */}
            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs space-y-1">
              <h4 className="font-bold text-stone-900 line-clamp-1">{currentProduct?.title}</h4>
              <p className="text-stone-500 text-[11px]">{currentProduct?.category} • {currentProduct?.material}</p>
              <div className="flex items-center gap-2 pt-1">
                <span className="text-[11px] font-mono text-amber-900 bg-amber-100 px-1.5 py-0.2 rounded">
                  HSN: {currentProduct?.hsn}
                </span>
                <span className="text-[11px] text-emerald-700 font-semibold">
                  {currentProduct?.stockCount} units in stock
                </span>
              </div>
            </div>

            {/* Save Button for Desktop */}
            <button
              id="apply-image-changes-btn"
              onClick={handleSaveChanges}
              className="w-full py-3 px-4 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition-all active:scale-95"
            >
              <Check className="w-4 h-4" />
              <span>Apply & Save Photo to SKU</span>
            </button>
          </div>

          {/* Right Column: 4 Tabs (7 cols) */}
          <div className="md:col-span-7 flex flex-col space-y-4">
            
            {/* Tab navigation */}
            <div className="flex border-b border-stone-200 gap-2 overflow-x-auto text-xs pb-1">
              <button
                id="tab-btn-presets"
                onClick={() => setActiveTab('presets')}
                className={`pb-2 px-3 font-bold transition-colors border-b-2 whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === 'presets'
                    ? 'border-amber-600 text-amber-900'
                    : 'border-transparent text-stone-400 hover:text-stone-700'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Jewellery Presets ({filteredPresets.length})</span>
              </button>

              <button
                id="tab-btn-upload"
                onClick={() => setActiveTab('upload')}
                className={`pb-2 px-3 font-bold transition-colors border-b-2 whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === 'upload'
                    ? 'border-amber-600 text-amber-900'
                    : 'border-transparent text-stone-400 hover:text-stone-700'
                }`}
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload File</span>
              </button>

              <button
                id="tab-btn-url"
                onClick={() => setActiveTab('url')}
                className={`pb-2 px-3 font-bold transition-colors border-b-2 whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === 'url'
                    ? 'border-amber-600 text-amber-900'
                    : 'border-transparent text-stone-400 hover:text-stone-700'
                }`}
              >
                <LinkIcon className="w-3.5 h-3.5" />
                <span>Image URL</span>
              </button>

              <button
                id="tab-btn-gallery"
                onClick={() => setActiveTab('gallery')}
                className={`pb-2 px-3 font-bold transition-colors border-b-2 whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === 'gallery'
                    ? 'border-amber-600 text-amber-900'
                    : 'border-transparent text-stone-400 hover:text-stone-700'
                }`}
              >
                <FolderOpen className="w-3.5 h-3.5" />
                <span>Gallery Angles ({stagedAdditionalImages.length})</span>
              </button>
            </div>

            {/* TAB 1: CURATED PRESETS */}
            {activeTab === 'presets' && (
              <div className="space-y-3 flex-1 flex flex-col">
                {/* Search & Category filter */}
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <input
                      id="preset-search-input"
                      type="text"
                      placeholder="Search presets: jhumka, agate, pearl, gold, choker..."
                      value={presetSearch}
                      onChange={e => setPresetSearch(e.target.value)}
                      className="w-full text-xs p-2 pl-8 rounded-lg border border-stone-300 focus:outline-none focus:border-amber-500"
                    />
                    <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  </div>
                  
                  <select
                    id="preset-cat-filter"
                    value={presetCategory}
                    onChange={e => setPresetCategory(e.target.value)}
                    className="text-xs p-2 rounded-lg border border-stone-300 bg-white font-medium focus:outline-none focus:border-amber-500"
                  >
                    <option value="All">All Categories</option>
                    <option value="Earrings & Drops">Earrings & Drops</option>
                    <option value="Bangles & Bracelets">Bangles & Bracelets</option>
                    <option value="Necklaces & Chains">Necklaces & Chains</option>
                    <option value="Complete Jewellery Sets">Complete Jewellery Sets</option>
                    <option value="Studio Details">Studio Details</option>
                  </select>
                </div>

                {/* Presets Grid */}
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 max-h-[360px] overflow-y-auto pr-1">
                  {filteredPresets.map(preset => {
                    const isSelected = stagedImageUrl === preset.imageUrl;
                    return (
                      <div
                        key={preset.id}
                        id={`preset-card-${preset.id}`}
                        onClick={() => handleSelectPreset(preset)}
                        className={`group relative aspect-square rounded-xl overflow-hidden cursor-pointer border-2 transition-all shadow-xs ${
                          isSelected
                            ? 'border-amber-600 ring-2 ring-amber-400/50 scale-[0.98]'
                            : 'border-stone-200 hover:border-amber-400'
                        }`}
                      >
                        <img
                          src={preset.thumbnailUrl}
                          alt={preset.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          referrerPolicy="no-referrer"
                        />
                        {isSelected && (
                          <div className="absolute top-1.5 right-1.5 bg-amber-600 text-white rounded-full p-0.5 shadow">
                            <Check className="w-3 h-3" />
                          </div>
                        )}
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-1.5 text-[10px] text-white font-medium leading-tight">
                          <p className="line-clamp-1">{preset.title}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 2: UPLOAD FILE */}
            {activeTab === 'upload' && (
              <div className="space-y-4 flex-1 flex flex-col justify-center">
                <div
                  id="image-dropzone"
                  onDragOver={e => e.preventDefault()}
                  onDrop={handleDrop}
                  className="border-2 border-dashed border-stone-300 hover:border-amber-500 bg-stone-50 hover:bg-amber-50/40 rounded-2xl p-8 text-center transition-all flex flex-col items-center justify-center space-y-3 cursor-pointer"
                >
                  <div className="p-3 bg-white rounded-full shadow-sm text-amber-700 border border-stone-200">
                    <Upload className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-stone-800">
                      Drag & Drop photo here, or click to browse
                    </h3>
                    <p className="text-xs text-stone-500 mt-1">
                      Supports JPG, PNG, WEBP, and SVG (Instant high-res preview)
                    </p>
                  </div>

                  <label 
                    id="file-upload-input-label"
                    className="cursor-pointer px-4 py-2 bg-stone-900 hover:bg-stone-800 text-amber-300 rounded-xl text-xs font-semibold shadow transition-all"
                  >
                    Select File from Computer
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900">
                  <p className="font-semibold mb-0.5">📸 Photography Tip for Jewellery:</p>
                  <p className="text-[11px] text-amber-800">
                    Use clear diffused lighting with a solid white or warm neutral background for clean Flipkart catalogue presentation.
                  </p>
                </div>
              </div>
            )}

            {/* TAB 3: CUSTOM IMAGE URL */}
            {activeTab === 'url' && (
              <div className="space-y-4 flex-1">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Direct Image URL:
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="custom-image-url-input"
                      type="url"
                      placeholder="https://images.unsplash.com/photo-... or https://..."
                      value={urlInput}
                      onChange={e => {
                        setUrlInput(e.target.value);
                        setUrlPreviewValid(null);
                      }}
                      className="flex-1 text-xs p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:border-amber-500 font-mono"
                    />
                    <button
                      id="test-apply-url-btn"
                      type="button"
                      onClick={handleApplyUrl}
                      className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-amber-300 rounded-xl text-xs font-semibold transition-colors"
                    >
                      Test & Preview
                    </button>
                  </div>
                </div>

                {/* Sample quick picks */}
                <div className="space-y-2">
                  <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">
                    Quick Sample Jewellery URLs:
                  </span>
                  <div className="space-y-1.5 text-xs">
                    {[
                      {
                        label: 'Emerald Agate Luxury Drops',
                        url: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1000&q=85'
                      },
                      {
                        label: 'Bengali Oxidised Silver Jhumkas',
                        url: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=1000&q=85'
                      },
                      {
                        label: '18K Gold Cubic Zirconia Bangles',
                        url: 'https://images.unsplash.com/photo-1611591475155-4286fa7c2e7f?auto=format&fit=crop&w=1000&q=85'
                      },
                      {
                        label: 'Heritage Brass Stone Choker',
                        url: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1000&q=85'
                      }
                    ].map((sample, idx) => (
                      <div
                        key={idx}
                        onClick={() => {
                          setUrlInput(sample.url);
                          setStagedImageUrl(sample.url);
                        }}
                        className="p-2 rounded-lg bg-stone-50 hover:bg-amber-50 border border-stone-200 hover:border-amber-300 cursor-pointer flex items-center justify-between text-stone-700 transition-colors"
                      >
                        <span className="font-medium text-[11px]">{sample.label}</span>
                        <span className="text-[10px] text-amber-800 font-mono">Select ➔</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: MULTI-ANGLE GALLERY */}
            {activeTab === 'gallery' && (
              <div className="space-y-4 flex-1">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Add Alternate Angle / Detail Shot URL:
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="new-gallery-url-input"
                      type="url"
                      placeholder="https://..."
                      value={newGalleryUrl}
                      onChange={e => setNewGalleryUrl(e.target.value)}
                      className="flex-1 text-xs p-2 rounded-xl border border-stone-300 focus:outline-none focus:border-amber-500 font-mono"
                    />
                    <button
                      id="add-gallery-angle-btn"
                      onClick={handleAddGalleryImage}
                      className="px-3.5 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Angle</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-bold text-stone-600">
                    Current Angle Thumbnails ({stagedAdditionalImages.length}):
                  </span>
                  {stagedAdditionalImages.length === 0 ? (
                    <div className="p-4 bg-stone-50 rounded-xl text-center text-xs text-stone-400 border border-dashed border-stone-200">
                      No alternate angles added yet. Add URLs above to let customers flip through multiple photos.
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                      {stagedAdditionalImages.map((imgUrl, i) => (
                        <div key={i} className="relative aspect-square rounded-xl overflow-hidden border border-stone-200 group bg-stone-100">
                          <img
                            src={imgUrl}
                            alt={`Angle ${i + 1}`}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <button
                            onClick={() => handleRemoveGalleryImage(i)}
                            className="absolute top-1 right-1 p-1 rounded-full bg-rose-600 text-white opacity-0 group-hover:opacity-100 transition-opacity shadow"
                            title="Remove angle"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                          <span className="absolute bottom-1 left-1 bg-black/60 text-white text-[9px] px-1 rounded">
                            #{i + 1}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Success Toast */}
        {showSuccessToast && (
          <div className="mx-6 mb-4 p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs flex items-center justify-between animate-fadeIn">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{toastMessage}</span>
            </div>
            <button onClick={() => setShowSuccessToast(false)} className="text-emerald-700 font-bold">
              ✕
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
