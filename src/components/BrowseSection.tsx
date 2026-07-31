import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, Tag, Send, Sparkles, User, RefreshCw, CheckCircle2, PackageCheck } from 'lucide-react';
import { DonatedItem } from '../types';

interface BrowseSectionProps {
  items: DonatedItem[];
  loading: boolean;
  onRefresh: () => void;
  onRequestClick: (item: DonatedItem) => void;
}

const CATEGORY_FILTERS = [
  'All',
  'Textbooks',
  'Electronics',
  'Furniture',
  'Clothing',
  'Lab Equipment',
  'Sports & Recreation',
  'Accessories',
  'Other'
];

export const BrowseSection: React.FC<BrowseSectionProps> = ({
  items,
  loading,
  onRefresh,
  onRequestClick
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.item_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.owner && item.owner.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <section id="browse" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border-cyan-500/30 text-xs font-semibold text-cyan-300">
              <PackageCheck className="w-4 h-4 text-cyan-400" />
              <span>Campus Catalog</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Browse Available <span className="text-gradient-cyan">Items</span>
            </h2>

            <p className="text-gray-300 text-sm max-w-xl">
              Explore donated items available across college campuses. Request any resource for free.
            </p>
          </div>

          <button
            onClick={onRefresh}
            disabled={loading}
            className="self-start md:self-auto flex items-center gap-2 px-4 py-2.5 rounded-xl glass-panel text-xs font-semibold text-gray-300 hover:text-white hover:border-cyan-500/40 transition-all disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-cyan-400' : ''}`} />
            <span>Refresh Inventory</span>
          </button>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="space-y-6 mb-12">
          {/* Search Input */}
          <div className="relative max-w-2xl">
            <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by textbook title, laptop model, chair, or donor..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl glass-input text-sm shadow-xl"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {CATEGORY_FILTERS.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-600/25 border border-cyan-400/40'
                    : 'glass-panel text-gray-400 hover:text-white border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Item Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((idx) => (
              <div key={idx} className="glass-panel rounded-3xl p-6 space-y-4 animate-pulse">
                <div className="h-5 bg-white/10 rounded-md w-1/3" />
                <div className="h-7 bg-white/10 rounded-md w-3/4" />
                <div className="h-16 bg-white/5 rounded-md w-full" />
                <div className="h-10 bg-white/10 rounded-xl w-full" />
              </div>
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="glass-panel rounded-3xl p-12 text-center max-w-lg mx-auto space-y-4">
            <Sparkles className="w-10 h-10 text-violet-400 mx-auto opacity-60" />
            <h3 className="text-xl font-bold text-white">No Items Found</h3>
            <p className="text-xs text-gray-400">
              No donated items matched your search filters. Try selecting "All" or donate an item to kickstart this category!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="glass-panel glass-panel-hover rounded-3xl p-6 flex flex-col justify-between border border-white/10 group relative"
                >
                  <div className="space-y-4">
                    {/* Category & Condition Tags */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/30">
                        {item.category}
                      </span>
                      <span className="text-[11px] font-semibold text-emerald-300 bg-emerald-500/15 px-2.5 py-0.5 rounded-md border border-emerald-500/20">
                        {item.condition}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-white font-['Outfit'] group-hover:text-violet-300 transition-colors line-clamp-2">
                      {item.item_name}
                    </h3>

                    {/* Description */}
                    <p className="text-xs text-gray-300 leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  {/* Card Footer Details & Request Button */}
                  <div className="pt-5 mt-6 border-t border-white/10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-gray-400 min-w-0">
                      <User className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                      <span className="truncate">{item.owner || 'Generous Donor'}</span>
                    </div>

                    <button
                      onClick={() => onRequestClick(item)}
                      className="shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-violet-600 via-pink-600 to-cyan-500 hover:opacity-90 transition-all shadow-lg shadow-violet-600/20 hover:scale-[1.03]"
                    >
                      <span>Request Item</span>
                      <Send className="w-3 h-3" />
                    </button>
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

      </div>
    </section>
  );
};
