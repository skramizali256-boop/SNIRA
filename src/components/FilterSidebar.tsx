import React from 'react';
import { SlidersHorizontal, RotateCcw, Star, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CATEGORIES, MATERIALS } from '../data/products';
import { ProductCategory } from '../types';

export const FilterSidebar: React.FC = () => {
  const { filters, setFilters, resetFilters, products } = useApp();

  const handleCategoryChange = (category: ProductCategory) => {
    setFilters(prev => ({ ...prev, selectedCategory: category }));
  };

  const handleMaterialToggle = (material: string) => {
    setFilters(prev => {
      const exists = prev.selectedMaterials.includes(material);
      return {
        ...prev,
        selectedMaterials: exists
          ? prev.selectedMaterials.filter(m => m !== material)
          : [...prev.selectedMaterials, material]
      };
    });
  };

  // Calculate counts per category
  const getCategoryCount = (cat: ProductCategory) => {
    if (cat === 'All') return products.length;
    return products.filter(p => p.category === cat).length;
  };

  const activeFiltersCount = 
    (filters.selectedCategory !== 'All' ? 1 : 0) +
    (filters.minPrice > 0 || filters.maxPrice < 600 ? 1 : 0) +
    (filters.minRating > 0 ? 1 : 0) +
    filters.selectedMaterials.length +
    (filters.inStockOnly ? 1 : 0);

  return (
    <aside className="w-full bg-white rounded-xl border border-stone-200 p-4 shadow-sm space-y-6">
      {/* Header with Clear Button */}
      <div className="flex items-center justify-between pb-3 border-b border-stone-200">
        <div className="flex items-center gap-2 text-stone-900 font-semibold text-sm">
          <SlidersHorizontal className="w-4 h-4 text-amber-700" />
          <span>Filters & Sort</span>
          {activeFiltersCount > 0 && (
            <span className="bg-amber-100 text-amber-900 text-[11px] font-bold px-2 py-0.5 rounded-full">
              {activeFiltersCount}
            </span>
          )}
        </div>

        {activeFiltersCount > 0 && (
          <button
            id="clear-all-filters-btn"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-amber-800 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Sort By Dropdown */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-stone-800 uppercase tracking-wider block">
          Sort By
        </label>
        <select
          id="sort-by-select"
          value={filters.sortBy}
          onChange={e => setFilters(prev => ({ ...prev, sortBy: e.target.value as any }))}
          className="w-full bg-stone-50 border border-stone-300 rounded-lg px-3 py-2 text-xs text-stone-800 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
        >
          <option value="featured">Featured & Best Sellers</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="discount">Highest Discount %</option>
          <option value="rating">Customer Rating</option>
        </select>
      </div>

      {/* Category Selection */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-stone-800 uppercase tracking-wider block">
          Category
        </label>
        <div className="space-y-1">
          {CATEGORIES.map(cat => {
            const count = getCategoryCount(cat);
            const isSelected = filters.selectedCategory === cat;
            return (
              <button
                key={cat}
                id={`filter-cat-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                onClick={() => handleCategoryChange(cat)}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                  isSelected
                    ? 'bg-amber-50 text-amber-900 font-semibold border border-amber-200'
                    : 'text-stone-600 hover:bg-stone-50'
                }`}
              >
                <span>{cat}</span>
                <span className={`text-[11px] px-1.5 py-0.2 rounded-full ${isSelected ? 'bg-amber-200/80 text-amber-900' : 'bg-stone-100 text-stone-400'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range Slider */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold text-stone-800 uppercase tracking-wider">
            Max Price (₹)
          </label>
          <span className="text-xs font-bold text-amber-900 font-serif">
            ₹{filters.maxPrice}
          </span>
        </div>
        <input
          id="price-range-slider"
          type="range"
          min="50"
          max="600"
          step="10"
          value={filters.maxPrice}
          onChange={e => setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
          className="w-full h-1.5 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-amber-700"
        />
        <div className="flex justify-between text-[11px] text-stone-400">
          <span>₹50</span>
          <span>₹300</span>
          <span>₹600</span>
        </div>
      </div>

      {/* Material Filters */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-stone-800 uppercase tracking-wider block">
          Materials & Plating
        </label>
        <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
          {MATERIALS.map(mat => {
            const isChecked = filters.selectedMaterials.includes(mat);
            return (
              <label
                key={mat}
                className="flex items-center gap-2 text-xs text-stone-700 hover:text-stone-900 cursor-pointer select-none"
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => handleMaterialToggle(mat)}
                  className="rounded border-stone-300 text-amber-700 focus:ring-amber-500 w-3.5 h-3.5"
                />
                <span className="truncate">{mat}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Rating Filter */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-stone-800 uppercase tracking-wider block">
          Minimum Rating
        </label>
        <div className="flex items-center gap-1.5">
          {[0, 4.0, 4.5, 4.7].map(rating => (
            <button
              key={rating}
              id={`filter-rating-${rating}`}
              onClick={() => setFilters(prev => ({ ...prev, minRating: rating }))}
              className={`flex-1 py-1 px-1.5 rounded-lg text-xs font-medium border flex items-center justify-center gap-0.5 transition-colors ${
                filters.minRating === rating
                  ? 'bg-amber-100 border-amber-400 text-amber-900 font-bold'
                  : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
              }`}
            >
              {rating === 0 ? (
                'All'
              ) : (
                <>
                  <span>{rating}</span>
                  <Star className="w-2.5 h-2.5 fill-amber-600 text-amber-600" />
                </>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* In Stock Only Switch */}
      <div className="pt-2 border-t border-stone-200 flex items-center justify-between">
        <label htmlFor="in-stock-checkbox" className="text-xs font-medium text-stone-700 cursor-pointer">
          In-Stock Only
        </label>
        <input
          id="in-stock-checkbox"
          type="checkbox"
          checked={filters.inStockOnly}
          onChange={e => setFilters(prev => ({ ...prev, inStockOnly: e.target.checked }))}
          className="rounded border-stone-300 text-amber-700 focus:ring-amber-500 w-4 h-4 cursor-pointer"
        />
      </div>
    </aside>
  );
};
