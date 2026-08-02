import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag, Sparkles, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    deliveryFee,
    appliedCoupon,
    discountAmount,
    totalAmount,
    applyCoupon,
    removeCoupon,
    setActiveView,
  } = useCart();

  const [promoInput, setPromoInput] = useState('');

  if (!isCartOpen) return null;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput) return;
    applyCoupon(promoInput);
    setPromoInput('');
  };

  const handleProceedCheckout = () => {
    setIsCartOpen(false);
    setActiveView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCartOpen(false)}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* Drawer Panel */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="absolute inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10"
        >
          <div className="w-screen max-w-md bg-[#06241b] border-l border-[#D4AF37]/40 shadow-2xl flex flex-col justify-between text-white">
            
            {/* Header */}
            <div className="p-6 border-b border-[#D4AF37]/20 flex items-center justify-between bg-[#041c16]/80 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#0b3329] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-white">Your Shopping Cart</h3>
                  <p className="text-[11px] text-emerald-100/60">
                    {cart.length} {cart.length === 1 ? 'item' : 'items'} selected
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-full bg-[#0b3329] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#041c16] transition-colors"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-20 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#0b3329] border border-[#D4AF37]/30 flex items-center justify-center mx-auto text-[#D4AF37]">
                    <ShoppingBag className="w-8 h-8 opacity-60" />
                  </div>
                  <h4 className="font-serif text-xl font-bold text-white">Your Cart is Empty</h4>
                  <p className="text-xs text-emerald-100/70 max-w-xs mx-auto">
                    Explore our bakery and restaurant menu to add delicious cakes, pizzas, and burgers.
                  </p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="btn-gold px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                cart.map((cartItem) => (
                  <div
                    key={cartItem.id}
                    className="glass-panel p-4 rounded-2xl border border-[#D4AF37]/20 flex items-center gap-4 relative group"
                  >
                    {/* Item Thumbnail */}
                    <img
                      src={cartItem.item.image}
                      alt={cartItem.item.name}
                      className="w-16 h-16 rounded-xl object-cover border border-[#D4AF37]/30 shrink-0"
                      referrerPolicy="no-referrer"
                    />

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif font-bold text-sm text-white truncate">
                        {cartItem.item.name}
                      </h4>
                      {cartItem.selectedOption && (
                        <p className="text-[10px] text-[#D4AF37] font-medium mt-0.5">
                          {cartItem.selectedOption.label}
                        </p>
                      )}
                      {cartItem.customNotes && (
                        <p className="text-[10px] text-emerald-100/60 italic truncate mt-0.5">
                          Note: "{cartItem.customNotes}"
                        </p>
                      )}

                      <div className="flex items-center justify-between mt-2">
                        {/* Quantity controls */}
                        <div className="flex items-center bg-[#041c16] rounded-full border border-[#D4AF37]/30 p-1">
                          <button
                            onClick={() => updateQuantity(cartItem.id, cartItem.quantity - 1)}
                            className="w-6 h-6 rounded-full bg-[#0b3329] text-[#D4AF37] flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#041c16]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 font-bold text-xs">{cartItem.quantity}</span>
                          <button
                            onClick={() => updateQuantity(cartItem.id, cartItem.quantity + 1)}
                            className="w-6 h-6 rounded-full bg-[#0b3329] text-[#D4AF37] flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#041c16]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Line Total */}
                        <span className="font-serif font-bold text-sm text-[#D4AF37]">
                          Rs. {(cartItem.unitPrice * cartItem.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {/* Trash Button */}
                    <button
                      onClick={() => removeFromCart(cartItem.id)}
                      className="p-1.5 rounded-lg text-emerald-100/40 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary & Checkout CTA */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-[#D4AF37]/20 bg-[#041c16] space-y-4">
                
                {/* Promo Code Input */}
                {appliedCoupon ? (
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#0b3329] border border-[#D4AF37]/40 text-xs">
                    <span className="text-[#D4AF37] font-bold">Promo "{appliedCoupon}" Applied</span>
                    <button
                      onClick={removeCoupon}
                      className="text-emerald-100/60 hover:text-red-400 underline text-[11px]"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo Code (e.g. TAHZEEB20)"
                      className="flex-1 bg-[#082b22] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-xs text-white uppercase placeholder-emerald-100/40 focus:outline-none focus:border-[#D4AF37]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-[#0b3329] border border-[#D4AF37]/40 text-xs font-bold text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#041c16]"
                    >
                      Apply
                    </button>
                  </form>
                )}

                {/* Price Breakdown */}
                <div className="space-y-1.5 text-xs text-emerald-100/80 pt-2 border-t border-[#D4AF37]/15">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>Rs. {subtotal.toLocaleString()}</span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-400 font-bold">
                      <span>Discount</span>
                      <span>- Rs. {discountAmount.toLocaleString()}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span>{deliveryFee === 0 ? <strong className="text-emerald-400">FREE</strong> : `Rs. ${deliveryFee}`}</span>
                  </div>

                  <div className="flex justify-between pt-2 border-t border-[#D4AF37]/20 text-base font-serif font-bold text-white">
                    <span>Total Amount</span>
                    <span className="gold-gradient-text">Rs. {totalAmount.toLocaleString()}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-2 pt-2">
                  <button
                    onClick={handleProceedCheckout}
                    className="w-full btn-gold py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl"
                  >
                    <span>Proceed To Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="flex items-center justify-between pt-1">
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="text-xs text-emerald-100/70 hover:text-white underline"
                    >
                      Continue Shopping
                    </button>

                    <button
                      onClick={clearCart}
                      className="text-xs text-red-400/80 hover:text-red-400 underline"
                    >
                      Clear Cart
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
