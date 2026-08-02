import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useMenu } from '../context/MenuContext';
import { CategoryId, MenuItem } from '../types';
import { Search, Star, Plus, Eye, Sparkles, Filter, Heart, ArrowUpDown, CheckCircle, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const PopularMenu: React.FC = () => {
  const { addToCart, setQuickViewItem, favorites, toggleFavorite, isFavorite } = useCart();
  const { menuItems, categories } = useMenu();

  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [priceFilter, setPriceFilter] = useState<'all' | 'under-1000' | '1000-2500' | '2500-plus'>('all');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  // Filter items logic
  const filteredItems = menuItems.filter((item) => {
    // 1. Category Filter
    const isCakeCategory = ['cakes', 'birthday-cakes', 'wedding-cakes', 'custom-cakes'].includes(item.category);
    let matchesCategory = false;
    if (selectedCategory === 'all') {
      matchesCategory = true;
    } else if (selectedCategory === 'cakes') {
      matchesCategory = isCakeCategory || item.category === 'cakes';
    } else {
      matchesCategory = item.category === selectedCategory;
    }

    // 2. Search Query Filter
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.categoryLabel && item.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (item.tags && item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())));

    // 3. Price Filter
    let matchesPrice = true;
    if (priceFilter === 'under-1000') {
      matchesPrice = item.price < 1000;
    } else if (priceFilter === '1000-2500') {
      matchesPrice = item.price >= 1000 && item.price <= 2500;
    } else if (priceFilter === '2500-plus') {
      matchesPrice = item.price > 2500;
    }

    // 4. Stock Filter
    const matchesStock = onlyInStock ? item.available : true;

    // 5. Favorites Filter
    const matchesFavorite = onlyFavorites ? isFavorite(item.id) : true;

    return matchesCategory && matchesSearch && matchesPrice && matchesStock && matchesFavorite;
  });

  // Sort items
  const sortedItems = [...filteredItems].sort((a, b) => {
    if (sortBy === 'price-asc') {
      return a.price - b.price;
    }
    if (sortBy === 'price-desc') {
      return b.price - a.price;
    }
    if (sortBy === 'rating') {
      return (b.rating || 0) - (a.rating || 0);
    }
    // Default featured / popular
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return 0;
  });

  return (
    <section id="popular-menu" className="py-24 relative overflow-hidden bg-[#041c16]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0b3329] border border-[#D4AF37]/30">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Tahzeeb Master Menu</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white">
            Discover Our <span className="gold-gradient-text">Gourmet Menu</span>
          </h2>

          <p className="text-sm sm:text-base text-emerald-100/70 font-normal">
            Freshly baked cakes, hot wood-fired pizzas, smashed beef burgers, and artisan specialty coffees.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="mt-10 bg-[#082d24]/90 p-4 sm:p-5 rounded-3xl border border-[#D4AF37]/30 space-y-4 backdrop-blur-md shadow-2xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 text-[#D4AF37] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search food by name, flavor, or tag..."
                className="w-full bg-[#041c16] border border-[#D4AF37]/30 rounded-2xl pl-11 pr-4 py-2.5 text-xs text-white placeholder-emerald-100/40 focus:outline-none focus:border-[#D4AF37]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-emerald-100/60 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Sort Dropdown & Price Filter */}
            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-between md:justify-end">
              {/* Sort selector */}
              <div className="flex items-center gap-1.5 bg-[#041c16] border border-[#D4AF37]/30 rounded-2xl px-3 py-2 text-xs text-emerald-100">
                <ArrowUpDown className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="text-[10px] text-emerald-100/60 uppercase">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-transparent text-xs text-[#D4AF37] font-bold focus:outline-none cursor-pointer"
                >
                  <option value="featured" className="bg-[#041c16] text-white">Featured First</option>
                  <option value="price-asc" className="bg-[#041c16] text-white">Price: Low to High</option>
                  <option value="price-desc" className="bg-[#041c16] text-white">Price: High to Low</option>
                  <option value="rating" className="bg-[#041c16] text-white">Highest Rated</option>
                </select>
              </div>

              {/* Price Filter dropdown */}
              <div className="flex items-center gap-1.5 bg-[#041c16] border border-[#D4AF37]/30 rounded-2xl px-3 py-2 text-xs text-emerald-100">
                <Filter className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="text-[10px] text-emerald-100/60 uppercase">Price:</span>
                <select
                  value={priceFilter}
                  onChange={(e) => setPriceFilter(e.target.value as any)}
                  className="bg-transparent text-xs text-[#D4AF37] font-bold focus:outline-none cursor-pointer"
                >
                  <option value="all" className="bg-[#041c16] text-white">All Prices</option>
                  <option value="under-1000" className="bg-[#041c16] text-white">Under Rs. 1,000</option>
                  <option value="1000-2500" className="bg-[#041c16] text-white">Rs. 1,000 - 2,500</option>
                  <option value="2500-plus" className="bg-[#041c16] text-white">Rs. 2,500+</option>
                </select>
              </div>
            </div>
          </div>

          {/* Quick Filter Checkboxes & Count */}
          <div className="pt-2 border-t border-[#D4AF37]/15 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer text-emerald-100/80 hover:text-white">
                <input
                  type="checkbox"
                  checked={onlyInStock}
                  onChange={(e) => setOnlyInStock(e.target.checked)}
                  className="rounded accent-[#D4AF37]"
                />
                <span>In Stock Only</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-emerald-100/80 hover:text-white">
                <input
                  type="checkbox"
                  checked={onlyFavorites}
                  onChange={(e) => setOnlyFavorites(e.target.checked)}
                  className="rounded accent-[#D4AF37]"
                />
                <span className="flex items-center gap-1">
                  <span>Favorites Only</span>
                  {favorites.length > 0 && (
                    <span className="px-1.5 py-0.2 rounded-full bg-[#D4AF37] text-[#041c16] font-bold text-[10px]">
                      {favorites.length}
                    </span>
                  )}
                </span>
              </label>
            </div>

            <div className="text-[11px] text-emerald-100/60">
              Showing <strong className="text-[#D4AF37] font-bold">{sortedItems.length}</strong> items
            </div>
          </div>
        </div>

        {/* Category Pills (Wrapped Grid/Flex for full visibility without swiping) */}
        <div className="mt-6 flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-2.5 pb-2">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 sm:px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 border cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-[#041c16] border-[#D4AF37] shadow-lg scale-105 font-bold'
                    : 'bg-[#0b3329]/60 text-emerald-100/80 border-[#D4AF37]/20 hover:border-[#D4AF37]/50 hover:text-[#D4AF37]'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Menu Grid */}
        {sortedItems.length === 0 ? (
          <div className="text-center py-20 glass-panel rounded-3xl mt-8 border border-[#D4AF37]/20 space-y-4">
            <p className="text-lg text-emerald-100/70 font-serif">No items match your selected filters.</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setPriceFilter('all');
                setOnlyInStock(false);
                setOnlyFavorites(false);
              }}
              className="btn-gold px-6 py-2.5 rounded-full text-xs uppercase font-bold"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence>
              {sortedItems.map((item) => {
                const fav = isFavorite(item.id);

                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col justify-between relative group border border-[#D4AF37]/20"
                  >
                    {/* Item Image & Badges */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#041c16]">
                      <img
                        src={item.image}
                        alt={item.name}
                        className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ${
                          !item.available ? 'opacity-40 grayscale' : ''
                        }`}
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#062019] via-transparent to-transparent opacity-60" />

                      {/* Top Left Badges */}
                      <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start z-10">
                        {!item.available && (
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-rose-600 text-white shadow-md flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            Out of Stock
                          </span>
                        )}
                        {item.isBestseller && item.available && (
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#D4AF37] text-[#041c16] shadow-md">
                            Bestseller
                          </span>
                        )}
                        {item.isNew && item.available && (
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500 text-white shadow-md">
                            New
                          </span>
                        )}
                      </div>

                      {/* Top Right Buttons: Favorite & Rating */}
                      <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
                        <button
                          onClick={() => toggleFavorite(item.id)}
                          className={`p-2 rounded-full backdrop-blur-md border transition-all ${
                            fav
                              ? 'bg-rose-500 border-rose-400 text-white scale-110'
                              : 'bg-[#041c16]/70 border-[#D4AF37]/30 text-emerald-100/70 hover:text-rose-400 hover:border-rose-400'
                          }`}
                          title={fav ? 'Remove from favorites' : 'Add to favorites'}
                        >
                          <Heart className={`w-3.5 h-3.5 ${fav ? 'fill-white' : ''}`} />
                        </button>

                        <div className="bg-[#041c16]/80 backdrop-blur-md border border-[#D4AF37]/30 px-2.5 py-1 rounded-full text-[11px] font-bold text-[#D4AF37] flex items-center gap-1 shadow-lg">
                          <Star className="w-3 h-3 fill-[#D4AF37]" />
                          <span>{item.rating}</span>
                        </div>
                      </div>

                      {/* Quick View Hover Button */}
                      <button
                        onClick={() => setQuickViewItem(item)}
                        className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-[#041c16]/90 border border-[#D4AF37] text-[#D4AF37] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100 shadow-2xl z-20"
                        title="Quick View Details"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Item Body */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="text-[10px] uppercase font-bold text-[#D4AF37] tracking-wider">
                          {item.categoryLabel}
                        </div>
                        <h3 className="text-lg font-serif font-bold text-white mt-1 group-hover:text-[#D4AF37] transition-colors line-clamp-1">
                          {item.name}
                        </h3>
                        <p className="text-xs text-emerald-100/70 mt-1.5 line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      {/* Card Footer */}
                      <div className="pt-3 border-t border-[#D4AF37]/15 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-emerald-100/50 uppercase block">Price</span>
                          <span className="font-serif text-lg font-bold text-[#D4AF37]">
                            Rs. {item.price.toLocaleString()}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setQuickViewItem(item)}
                            className="p-2 rounded-xl bg-[#0b3329] border border-[#D4AF37]/30 text-[#D4AF37] hover:bg-[#124e3f] transition-colors"
                            title="Customize Options"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          <button
                            onClick={() => item.available && addToCart(item, 1)}
                            disabled={!item.available}
                            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md transition-all ${
                              item.available
                                ? 'btn-gold hover:scale-105 active:scale-95'
                                : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                            }`}
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>{item.available ? 'Add' : 'Unavailable'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
};
