import React, { useState, useMemo } from 'react';
import { Search, RotateCcw } from 'lucide-react';
import { Department, Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { Reveal, StaggerItem } from '../components/Reveal';

interface ShopPageProps {
  products: Product[];
  selectedDepartment: Department | 'all';
  setSelectedDepartment: (dept: Department | 'all') => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  whatsappNumber: string;
  onQuickView: (product: Product) => void;
  initialSearchQuery?: string;
}

export const ShopPage: React.FC<ShopPageProps> = ({
  products,
  selectedDepartment,
  setSelectedDepartment,
  selectedCategory,
  setSelectedCategory,
  whatsappNumber,
  onQuickView,
  initialSearchQuery = '',
}) => {
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [sortBy, setSortBy] = useState<'featured' | 'newest' | 'price-low' | 'price-high'>('featured');

  // Department categories
  const categoriesForDept = useMemo(() => {
    if (selectedDepartment === 'women') {
      return [
        { id: 'all', label: 'All Women' },
        { id: 'dresses', label: 'Dresses' },
        { id: 'shoes', label: 'Women Shoes' },
        { id: 'bags', label: 'Bags' },
        { id: 'suits', label: 'Suits' },
        { id: 'accessories', label: 'Accessories' },
      ];
    } else if (selectedDepartment === 'men') {
      return [
        { id: 'all', label: 'All Men' },
        { id: 'shirts', label: 'Shirts' },
        { id: 'shoes', label: "Men's Shoes" },
        { id: 'jeans-chinos', label: 'Jeans & Chinos' },
        { id: 'suits', label: 'Suits' },
        { id: 'polos', label: 'Polos' },
        { id: 'sandals', label: 'Sandals' },
      ];
    } else if (selectedDepartment === 'boys') {
      return [
        { id: 'all', label: 'All Boys' },
        { id: 'clothing', label: "Boys' Clothing" },
        { id: 'shoes', label: "Boys' Shoes" },
      ];
    } else if (selectedDepartment === 'girls') {
      return [
        { id: 'all', label: 'All Girls' },
        { id: 'clothing', label: "Girls' Clothing" },
        { id: 'shoes', label: "Girls' Shoes" },
      ];
    }
    return [{ id: 'all', label: 'All Products' }];
  }, [selectedDepartment]);

  // Filter & sort logic
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (selectedDepartment !== 'all' && p.department !== selectedDepartment) {
          return false;
        }
        if (selectedCategory !== 'all') {
          const matchesPrimary = p.category === selectedCategory;
          const matchesExtra = p.categories?.includes(selectedCategory);
          if (!matchesPrimary && !matchesExtra) {
            return false;
          }
        }
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchName = p.name.toLowerCase().includes(q);
          const matchCat = p.categoryLabel.toLowerCase().includes(q);
          const matchDept = p.department.toLowerCase().includes(q);
          if (!matchName && !matchCat && !matchDept) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'newest') return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
        return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      });
  }, [products, selectedDepartment, selectedCategory, searchQuery, sortBy]);

  const resetFilters = () => {
    setSelectedDepartment('all');
    setSelectedCategory('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <div className="bg-white min-h-[70vh]">
      {/* Category Navigation Bar (Orange / Clean Grey) */}
      <div className="bg-[#F5F5F5] border-b border-stone-200 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal immediate duration={0.26} yOffset={10} className="text-center mb-5">
            <h1 className="font-heading text-2xl sm:text-3xl font-bold uppercase tracking-[0.12em] text-[#111111]">
              {selectedDepartment === 'all'
                ? 'Product Catalogue'
                : `${selectedDepartment.toUpperCase()}'S COLLECTION`}
            </h1>
            <p className="text-xs text-[#777777] mt-1 tracking-wide">
              Select an item to view sizes, colors, and place an order directly via WhatsApp
            </p>
          </Reveal>

          {/* Simple Department Tabs at Top */}
          <div className="flex items-center justify-center gap-2 overflow-x-auto pb-1">
            <button
              onClick={() => {
                setSelectedDepartment('all');
                setSelectedCategory('all');
              }}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] rounded-xs transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:scale-[1.02] active:-translate-y-0.5 active:scale-[1.02] will-change-transform ${
                selectedDepartment === 'all'
                  ? 'bg-[#FF7900] text-white'
                  : 'bg-white text-[#111111] hover:bg-stone-200 border border-stone-200'
              }`}
            >
              All Items
            </button>
            <button
              onClick={() => {
                setSelectedDepartment('women');
                setSelectedCategory('all');
              }}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] rounded-xs transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:scale-[1.02] active:-translate-y-0.5 active:scale-[1.02] will-change-transform ${
                selectedDepartment === 'women'
                  ? 'bg-[#FF7900] text-white'
                  : 'bg-white text-[#111111] hover:bg-stone-200 border border-stone-200'
              }`}
            >
              Women
            </button>
            <button
              onClick={() => {
                setSelectedDepartment('men');
                setSelectedCategory('all');
              }}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] rounded-xs transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:scale-[1.02] active:-translate-y-0.5 active:scale-[1.02] will-change-transform ${
                selectedDepartment === 'men'
                  ? 'bg-[#FF7900] text-white'
                  : 'bg-white text-[#111111] hover:bg-stone-200 border border-stone-200'
              }`}
            >
              Men
            </button>
            <button
              onClick={() => {
                setSelectedDepartment('boys');
                setSelectedCategory('all');
              }}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] rounded-xs transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:scale-[1.02] active:-translate-y-0.5 active:scale-[1.02] will-change-transform ${
                selectedDepartment === 'boys'
                  ? 'bg-[#FF7900] text-white'
                  : 'bg-white text-[#111111] hover:bg-stone-200 border border-stone-200'
              }`}
            >
              Boys
            </button>
            <button
              onClick={() => {
                setSelectedDepartment('girls');
                setSelectedCategory('all');
              }}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] rounded-xs transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:scale-[1.02] active:-translate-y-0.5 active:scale-[1.02] will-change-transform ${
                selectedDepartment === 'girls'
                  ? 'bg-[#FF7900] text-white'
                  : 'bg-white text-[#111111] hover:bg-stone-200 border border-stone-200'
              }`}
            >
              Girls
            </button>
          </div>

          {/* Sub-Category Chips */}
          {categoriesForDept.length > 1 && (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 pb-1">
              {categoriesForDept.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1 text-xs font-medium rounded-xs transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:scale-[1.02] active:-translate-y-0.5 active:scale-[1.02] will-change-transform ${
                    selectedCategory === cat.id
                      ? 'bg-[#111111] text-white'
                      : 'bg-white text-[#777777] hover:text-[#111111] border border-stone-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Top Control Bar: Search & Sort */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-stone-200">
          <div className="text-xs text-[#777777]">
            Showing <span className="font-semibold text-[#111111]">{filteredProducts.length}</span> products
            {(selectedDepartment !== 'all' || selectedCategory !== 'all' || searchQuery) && (
              <button
                onClick={resetFilters}
                className="ml-3 text-[#FF7900] hover:underline inline-flex items-center gap-1 font-medium transition-opacity duration-200"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            {/* Search Input */}
            <div className="relative w-full sm:w-48">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full text-xs p-2 pr-7 border border-stone-200 rounded-xs focus:outline-none focus:border-[#FF7900] transition-colors duration-200"
              />
              <Search className="w-3.5 h-3.5 text-stone-400 absolute right-2 top-2.5" />
            </div>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'featured' | 'newest' | 'price-low' | 'price-high')}
              className="text-xs p-2 border border-stone-200 rounded-xs bg-white text-[#111111] font-medium focus:outline-none focus:border-[#FF7900] transition-colors duration-200"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <Reveal immediate duration={0.25} className="py-16 text-center bg-[#F5F5F5] rounded-xs p-6">
            <p className="text-base font-semibold text-[#111111]">No products found</p>
            <p className="text-xs text-[#777777] mt-1 mb-4">
              Try searching for another style or browse our full catalogue.
            </p>
            <button
              onClick={resetFilters}
              className="bg-[#111111] hover:bg-black text-white text-xs font-semibold uppercase tracking-wider px-6 py-2.5 rounded-xs transition-[transform,background-color] duration-250 ease-out hover:-translate-y-0.5 hover:scale-[1.02] active:-translate-y-0.5 active:scale-[1.02] will-change-transform"
            >
              Reset Filters
            </button>
          </Reveal>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {filteredProducts.map((product, index) => (
              <StaggerItem
                key={`${selectedDepartment}-${selectedCategory}-${sortBy}-${product.id}`}
                index={index % 4}
                staggerStep={0.035}
                immediate={index < 4}
                className="h-full"
              >
                <ProductCard
                  product={product}
                  whatsappNumber={whatsappNumber}
                  onQuickView={onQuickView}
                />
              </StaggerItem>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
