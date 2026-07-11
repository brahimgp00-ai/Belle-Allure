import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, SlidersHorizontal, Filter, X, ArrowUpDown, RefreshCw } from 'lucide-react';
import { Product, Category } from '../types';
import { PRODUCTS, CATEGORIES } from '../data/products';
import ProductCard from '../components/ProductCard';
import SectionHeading from '../components/SectionHeading';
import GlassCard from '../components/GlassCard';

interface ShopViewProps {
  onNavigate: (tab: string, slug?: string) => void;
  onAddToCart: (p: Product) => void;
  initialCategory?: string;
}

export default function ShopView({ onNavigate, onAddToCart, initialCategory }: ShopViewProps) {
  // Search text state
  const [searchQuery, setSearchQuery] = useState('');
  
  // Selected category slug state
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'all');
  
  // Maximum price range slider state
  const [priceRange, setPriceRange] = useState<number>(200);

  // Sorting method state
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  // Filter drawer toggle for mobile
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  // Parse URL search params if any to initialize state
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category');
    if (cat) {
      setSelectedCategory(cat);
    }
    const q = params.get('q');
    if (q) {
      setSearchQuery(q);
    }
  }, []);

  // Update URL search parameters to keep sync
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (selectedCategory && selectedCategory !== 'all') {
      params.set('category', selectedCategory);
    } else {
      params.delete('category');
    }
    if (searchQuery) {
      params.set('q', searchQuery);
    } else {
      params.delete('q');
    }
    
    // We can push State to window without reloading
    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState({}, '', params.toString() ? newUrl : window.location.pathname);
  }, [selectedCategory, searchQuery]);

  // Handle category pill presses
  const selectCategory = (catId: string) => {
    setSelectedCategory(catId);
  };

  // Reset all active filters
  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setPriceRange(200);
    setSortBy('featured');
  };

  // 1. Filter products based on search, category, and price range
  let filteredProducts = PRODUCTS.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesPrice = product.price <= priceRange;

    return matchesSearch && matchesCategory && matchesPrice;
  });

  // 2. Sort filtered products
  if (sortBy === 'price-asc') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filteredProducts.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  }

  return (
    <div className="pt-28 pb-16 min-h-screen">
      
      {/* Small Ambient Hero Banner */}
      <div className="relative py-12 bg-ba-blush/20 border-b border-ba-gold/5 overflow-hidden">
        <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] rounded-full bg-ba-blush/45 blur-2xl -translate-y-1/2 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <SectionHeading
            eyebrow="Boutique en ligne"
            title="The Belle Allure Collection"
            description="Explore our curated modest masterpieces. Pure brass gold accessories, precision premium watches, and exquisite scents."
            className="mb-0"
          />
        </div>
      </div>

      {/* Main Shop Container */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 mt-12 grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* =========================================
            DESKTOP SIDEBAR FILTERS (Column 1)
            ========================================= */}
        <aside className="hidden lg:flex flex-col gap-8">
          
          {/* Category Filters Box */}
          <GlassCard hoverEffect={false} className="p-6">
            <h4 className="font-serif text-lg font-medium text-ba-mocha mb-4 flex items-center gap-2">
              <Filter className="w-4 h-4 text-ba-gold" />
              <span>Categories</span>
            </h4>
            <div className="flex flex-col gap-2.5">
              <button
                onClick={() => selectCategory('all')}
                className={`text-left py-2 px-3 rounded-lg text-xs font-medium uppercase tracking-wider transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-ba-mocha text-white font-semibold shadow-sm'
                    : 'text-ba-text-light hover:bg-ba-blush/20'
                }`}
              >
                All Collections
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => selectCategory(cat.id)}
                  className={`text-left py-2 px-3 rounded-lg text-xs font-medium uppercase tracking-wider transition-colors ${
                    selectedCategory === cat.id
                      ? 'bg-ba-mocha text-white font-semibold shadow-sm'
                      : 'text-ba-text-light hover:bg-ba-blush/20'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </GlassCard>

          {/* Price Range Slider Filter Box */}
          <GlassCard hoverEffect={false} className="p-6">
            <h4 className="font-serif text-lg font-medium text-ba-mocha mb-4">
              Budget Range
            </h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs font-medium text-ba-text-light">
                <span>Min: 0 DH</span>
                <span>Max: {priceRange} DH</span>
              </div>
              <input
                type="range"
                min="30"
                max="200"
                step="5"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full h-1 bg-ba-gold/20 rounded-lg appearance-none cursor-pointer accent-ba-gold"
              />
              <div className="text-[10px] text-ba-text-light/60 font-light">
                Prices shown in Moroccan Dirhams (DH). Cash on delivery.
              </div>
            </div>
          </GlassCard>

          {/* Reset Filters Trigger */}
          <button
            onClick={resetFilters}
            className="w-full border border-ba-mocha/20 hover:border-ba-gold hover:text-ba-gold text-ba-mocha text-xs font-semibold uppercase tracking-widest py-3 rounded-full transition-all flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset All Filters</span>
          </button>

        </aside>

        {/* =========================================
            PRODUCTS CATALOGUE AREA (Column 2-4)
            ========================================= */}
        <main className="lg:col-span-3 space-y-6">
          
          {/* Top Actions Panel: Search & Sorting */}
          <GlassCard hoverEffect={false} className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Search Input Bar */}
            <div className="relative w-full md:max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ba-text-light/60" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-ba-ivory/50 border border-ba-gold/15 rounded-full py-2.5 pl-10 pr-4 text-xs focus:outline-none focus:border-ba-gold placeholder:text-ba-text-light/50 font-sans"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ba-text-light/60 hover:text-ba-mocha"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Quick Actions for Mobile Filters / Desktop Sorts */}
            <div className="w-full md:w-auto flex items-center justify-between md:justify-end gap-3 self-stretch md:self-auto">
              
              {/* Mobile Filter Toggle Trigger */}
              <button
                onClick={() => setIsFilterDrawerOpen(true)}
                className="lg:hidden bg-white/80 border border-ba-gold/10 hover:border-ba-gold text-ba-mocha px-4 py-2.5 rounded-full text-xs font-medium uppercase tracking-wider flex items-center gap-2 shadow-sm transition-colors"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filters</span>
              </button>

              {/* Sorting Selection Dropdown */}
              <div className="flex items-center gap-2 bg-ba-ivory/30 border border-ba-gold/10 px-3.5 py-1.5 rounded-full text-xs">
                <ArrowUpDown className="w-3.5 h-3.5 text-ba-gold" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-transparent focus:outline-none text-ba-mocha font-medium pr-1 text-xs cursor-pointer"
                >
                  <option value="featured">Featured Style</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>

            </div>

          </GlassCard>

          {/* Active filter pills row */}
          {(selectedCategory !== 'all' || searchQuery || priceRange < 200) && (
            <div className="flex flex-wrap items-center gap-2 py-1">
              <span className="text-xs text-ba-text-light/80">Active Filters:</span>
              
              {selectedCategory !== 'all' && (
                <span className="text-[10px] bg-ba-mocha text-white uppercase tracking-wider px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                  <span>Category: {selectedCategory}</span>
                  <button onClick={() => setSelectedCategory('all')}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              
              {searchQuery && (
                <span className="text-[10px] bg-ba-mocha text-white uppercase tracking-wider px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                  <span>Search: "{searchQuery}"</span>
                  <button onClick={() => setSearchQuery('')}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}

              {priceRange < 200 && (
                <span className="text-[10px] bg-ba-mocha text-white uppercase tracking-wider px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                  <span>Max Budget: {priceRange} DH</span>
                  <button onClick={() => setPriceRange(200)}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
            </div>
          )}

          {/* Products grid display */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, idx) => (
                <div key={product.id}>
                  <ProductCard
                    product={product}
                    index={idx}
                    onAddToCart={onAddToCart}
                    onViewProduct={(slug) => onNavigate('product', slug)}
                  />
                </div>
              ))}
            </AnimatePresence>
          </div>

          {/* Fallback empty message if no products found */}
          {filteredProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="font-serif text-2xl text-ba-mocha font-medium mb-3">
                No Modestwear Found
              </div>
              <p className="text-sm font-light text-ba-text-light max-w-sm mx-auto mb-6">
                We couldn't find any piece matching your selection. Try adjusting or resetting your filter criteria.
              </p>
              <button
                onClick={resetFilters}
                className="bg-ba-mocha hover:bg-ba-gold text-white text-xs font-semibold uppercase tracking-widest py-3 px-6 rounded-full transition-all"
              >
                Reset Filters
              </button>
            </motion.div>
          )}

        </main>

      </div>

      {/* =========================================
          MOBILE FILTERS DRAWER / SLIDE-IN
          ========================================= */}
      <AnimatePresence>
        {isFilterDrawerOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterDrawerOpen(false)}
              className="fixed inset-0 bg-ba-mocha/40 backdrop-blur-sm z-50 lg:hidden"
            />

            {/* Filter Drawer Body */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 bottom-0 right-0 w-80 max-w-[85vw] bg-ba-ivory p-6 shadow-2xl z-50 lg:hidden flex flex-col justify-between border-l border-ba-gold/15 overflow-y-auto"
            >
              <div className="space-y-8">
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-ba-gold/10">
                  <h3 className="font-serif text-xl font-medium text-ba-mocha flex items-center gap-2">
                    <Filter className="w-5 h-5 text-ba-gold" />
                    <span>Filter Collection</span>
                  </h3>
                  <button
                    onClick={() => setIsFilterDrawerOpen(false)}
                    className="p-1 text-ba-mocha hover:text-ba-gold"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Categories block */}
                <div className="space-y-3">
                  <h4 className="font-sans text-xs uppercase tracking-wider font-semibold text-ba-text-light/80">
                    Collections
                  </h4>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => { selectCategory('all'); setIsFilterDrawerOpen(false); }}
                      className={`text-left py-2 px-3 rounded-lg text-xs font-medium uppercase tracking-wider ${
                        selectedCategory === 'all' ? 'bg-ba-mocha text-white' : 'text-ba-text-light bg-white/40'
                      }`}
                    >
                      All collections
                    </button>
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => { selectCategory(cat.id); setIsFilterDrawerOpen(false); }}
                        className={`text-left py-2 px-3 rounded-lg text-xs font-medium uppercase tracking-wider ${
                          selectedCategory === cat.id ? 'bg-ba-mocha text-white' : 'text-ba-text-light bg-white/40'
                        }`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price block */}
                <div className="space-y-4">
                  <h4 className="font-sans text-xs uppercase tracking-wider font-semibold text-ba-text-light/80">
                    Budget Maximum
                  </h4>
                  <div className="flex justify-between items-center text-xs font-medium text-ba-text-light">
                    <span>Min: 0 DH</span>
                    <span>Max: {priceRange} DH</span>
                  </div>
                  <input
                    type="range"
                    min="30"
                    max="200"
                    step="5"
                    value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    className="w-full h-1 bg-ba-gold/20 rounded-lg appearance-none cursor-pointer accent-ba-gold"
                  />
                </div>

              </div>

              {/* Bottom Drawer buttons */}
              <div className="pt-6 border-t border-ba-gold/10 space-y-3">
                <button
                  onClick={() => { resetFilters(); setIsFilterDrawerOpen(false); }}
                  className="w-full border border-ba-mocha/20 text-ba-mocha text-xs font-medium uppercase py-3 rounded-full tracking-wider"
                >
                  Reset Filters
                </button>
                <button
                  onClick={() => setIsFilterDrawerOpen(false)}
                  className="w-full bg-ba-mocha text-white text-xs font-medium uppercase py-3 rounded-full tracking-wider"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
