import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { X, Star, Clock, Plus, Minus, ShoppingBag, Sparkles, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MenuItemOption } from '../types';

export const QuickViewModal: React.FC = () => {
  const { quickViewItem, setQuickViewItem, addToCart } = useCart();
  const [selectedOption, setSelectedOption] = useState<MenuItemOption | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);
  const [customNotes, setCustomNotes] = useState('');

  if (!quickViewItem) return null;

  // Initialize selected option if options exist
  const options = quickViewItem.options || [];
  const currentOption = selectedOption || (options.length > 0 ? options[0] : undefined);
  const unitPrice = quickViewItem.price + (currentOption ? currentOption.priceModifier : 0);
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    addToCart(quickViewItem, quantity, currentOption, customNotes);
    setQuickViewItem(null);
    setQuantity(1);
    setCustomNotes('');
    setSelectedOption(undefined);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl bg-[#082b22] border border-[#D4AF37]/40 rounded-3xl overflow-hidden shadow-2xl text-white max-h-[90vh] flex flex-col"
        >
          {/* Close Button */}
          <button
            onClick={() => setQuickViewItem(null)}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#041c16]/80 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#041c16] transition-colors border border-[#D4AF37]/30"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
              
              {/* Food Image */}
              <div className="sm:col-span-5 relative rounded-2xl overflow-hidden border border-[#D4AF37]/30 aspect-square">
                <img
                  src={quickViewItem.image}
                  alt={quickViewItem.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-[#041c16]/90 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold text-[#D4AF37] border border-[#D4AF37]/30">
                  {quickViewItem.categoryLabel}
                </div>
              </div>

              {/* Basic Info */}
              <div className="sm:col-span-7 space-y-3">
                <div className="flex items-center gap-2 text-xs text-[#D4AF37]">
                  <Star className="w-4 h-4 fill-[#D4AF37]" />
                  <span className="font-bold">{quickViewItem.rating}</span>
                  <span className="text-emerald-100/60">({quickViewItem.reviewCount} reviews)</span>
                  {quickViewItem.prepTime && (
                    <span className="flex items-center gap-1 ml-auto text-emerald-100/60">
                      <Clock className="w-3.5 h-3.5" />
                      {quickViewItem.prepTime}
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-serif font-bold text-white">{quickViewItem.name}</h3>

                <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed">
                  {quickViewItem.description}
                </p>

                <div className="pt-2 font-serif text-2xl font-extrabold gold-gradient-text">
                  Rs. {totalPrice.toLocaleString()}
                </div>
              </div>
            </div>

            {/* Options Selection (Sizes/Weights) */}
            {options.length > 0 && (
              <div className="space-y-3 pt-2 border-t border-[#D4AF37]/20">
                <label className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider block">
                  Select Size / Portion:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {options.map((opt, idx) => {
                    const isSelected = (currentOption?.label === opt.label);
                    const optPrice = quickViewItem.price + opt.priceModifier;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedOption(opt)}
                        className={`p-3 rounded-xl text-left border text-xs transition-all flex flex-col justify-between ${
                          isSelected
                            ? 'bg-[#0b3b2f] border-[#D4AF37] text-white shadow-md'
                            : 'bg-[#041c16]/60 border-[#D4AF37]/20 text-emerald-100/70 hover:border-[#D4AF37]/50'
                        }`}
                      >
                        <div className="font-semibold flex items-center justify-between">
                          <span>{opt.label}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-[#D4AF37]" />}
                        </div>
                        <div className="text-[11px] text-[#D4AF37] font-bold mt-1">
                          Rs. {optPrice.toLocaleString()}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Customization Notes */}
            <div className="space-y-2 pt-2 border-t border-[#D4AF37]/20">
              <label className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider block">
                Custom Instructions / Cake Name Message:
              </label>
              <textarea
                value={customNotes}
                onChange={(e) => setCustomNotes(e.target.value)}
                placeholder="e.g. Please write 'Happy 25th Birthday Fatima' on cake, or Less spicy pizza sauce..."
                rows={2}
                className="w-full bg-[#041c16]/80 border border-[#D4AF37]/30 rounded-xl p-3 text-xs text-white placeholder-emerald-100/40 focus:outline-none focus:border-[#D4AF37] resize-none"
              />
            </div>

            {/* Quantity and Add to Cart */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t border-[#D4AF37]/20">
              <div className="flex items-center bg-[#041c16] rounded-full border border-[#D4AF37]/30 p-1.5 w-full sm:w-auto justify-between sm:justify-start">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-9 h-9 rounded-full bg-[#0b3329] text-[#D4AF37] flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#041c16] transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-6 font-bold text-sm text-white">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-9 h-9 rounded-full bg-[#0b3329] text-[#D4AF37] flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#041c16] transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="btn-gold py-3.5 px-8 rounded-full text-xs font-bold uppercase tracking-wider flex-1 w-full flex items-center justify-center gap-2 shadow-xl"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add To Cart • Rs. {totalPrice.toLocaleString()}</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
