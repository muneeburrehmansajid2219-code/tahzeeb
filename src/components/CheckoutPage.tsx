import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { OrderFormData, PlacedOrder } from '../types';
import { doc, setDoc } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../firebase';
import { ArrowLeft, CheckCircle2, ShieldCheck, Truck, CreditCard, Banknote, Calendar, Clock, Sparkles, Copy, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    subtotal,
    deliveryFee,
    discountAmount,
    totalAmount,
    appliedCoupon,
    clearCart,
    setActiveView,
    showToast,
    siteSettings,
  } = useCart();

  const [formData, setFormData] = useState<OrderFormData>({
    fullName: '',
    phone: '',
    email: '',
    city: 'Islamabad',
    address: '',
    deliveryTime: 'As soon as possible',
    orderNotes: '',
    paymentMethod: 'Cash on Delivery',
  });

  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isSubmitting) return; // Prevent double submission

    if (!formData.fullName.trim() || !formData.phone.trim() || !formData.address.trim()) {
      showToast('Please complete all required contact and shipping fields.', 'error');
      return;
    }

    if (cart.length === 0) {
      showToast('Your cart is empty!', 'error');
      return;
    }

    setIsSubmitting(true);

    try {
      const uniqueSuffix = `${Date.now().toString().slice(-5)}${Math.floor(10 + Math.random() * 90)}`;
      const newOrderId = `TZB-${uniqueSuffix}`;
      const currency = siteSettings.currencySymbol || 'Rs.';

      const newOrder: PlacedOrder = {
        ...formData,
        orderId: newOrderId,
        items: [...cart],
        subtotal,
        discount: discountAmount,
        deliveryFee,
        totalPrice: totalAmount,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'Received',
      };

      // Save to Firestore if configured
      if (isFirebaseConfigured()) {
        try {
          await setDoc(doc(db, 'orders', newOrderId), {
            ...newOrder,
            createdAtTimestamp: Date.now(),
          });
        } catch (err) {
          console.error("Error saving order to Firestore:", err);
        }
      }

      // Always save to localStorage for local/admin sync
      try {
        const existing = JSON.parse(localStorage.getItem('tahzeeb_orders') || '[]');
        localStorage.setItem('tahzeeb_orders', JSON.stringify([newOrder, ...existing]));
      } catch (e) {
        console.error(e);
      }

      setPlacedOrder(newOrder);
      clearCart();
      showToast(`Order #${newOrderId} successfully placed! Total: ${currency} ${totalAmount.toLocaleString()}`, 'success');
    } catch (err) {
      console.error(err);
      showToast('An unexpected error occurred while placing your order. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-20 bg-[#041c16] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Back Navigation */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#D4AF37]/20">
          <button
            onClick={() => setActiveView('home')}
            className="flex items-center gap-2 text-xs font-bold text-[#D4AF37] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back To Restaurant Menu</span>
          </button>

          <div className="flex items-center gap-2 text-xs text-emerald-100/70">
            <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
            <span>SSL Encrypted Checkout</span>
          </div>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-2">
          Tahzeeb <span className="gold-gradient-text">Express Checkout</span>
        </h1>
        <p className="text-xs sm:text-sm text-emerald-100/70 mb-8">
          Complete your delivery information below for fresh temperature-controlled delivery.
        </p>

        {cart.length === 0 && !placedOrder ? (
          <div className="text-center py-20 glass-card rounded-3xl space-y-4">
            <p className="text-lg font-serif text-emerald-100/80">You have no items in your cart to checkout.</p>
            <button
              onClick={() => setActiveView('home')}
              className="btn-gold px-8 py-3 rounded-full text-xs uppercase font-bold"
            >
              Return to Menu & Add Items
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Column: Delivery Form */}
            <form onSubmit={handleSubmitOrder} className="lg:col-span-7 space-y-6">
              
              {/* Section 1: Customer Info */}
              <div className="glass-card p-6 sm:p-8 rounded-3xl border border-[#D4AF37]/30 space-y-4">
                <h3 className="font-serif font-bold text-xl text-white flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-[#0b3329] border border-[#D4AF37] text-xs flex items-center justify-center text-[#D4AF37]">1</span>
                  <span>Contact & Delivery Address</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-[#D4AF37] uppercase block mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Ahmed Raza"
                      className="w-full bg-[#041c16]/80 border border-[#D4AF37]/30 rounded-xl p-3 text-xs text-white placeholder-emerald-100/40 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#D4AF37] uppercase block mb-1">Phone Number (For Delivery Call) *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 0300 8521978"
                      className="w-full bg-[#041c16]/80 border border-[#D4AF37]/30 rounded-xl p-3 text-xs text-white placeholder-emerald-100/40 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#D4AF37] uppercase block mb-1">Delivery City *</label>
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-[#041c16] border border-[#D4AF37]/30 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value="Islamabad">Islamabad</option>
                    <option value="Rawalpindi">Rawalpindi</option>
                    <option value="Lahore">Lahore</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#D4AF37] uppercase block mb-1">Complete Street Address *</label>
                  <textarea
                    required
                    rows={2}
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="e.g. House 42, Street 18, Sector F-7/2, Islamabad"
                    className="w-full bg-[#041c16]/80 border border-[#D4AF37]/30 rounded-xl p-3 text-xs text-white placeholder-emerald-100/40 focus:outline-none focus:border-[#D4AF37] resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="text-xs font-bold text-[#D4AF37] uppercase block mb-1">Delivery Time Slot</label>
                    <select
                      value={formData.deliveryTime}
                      onChange={(e) => setFormData({ ...formData, deliveryTime: e.target.value as any })}
                      className="w-full bg-[#041c16] border border-[#D4AF37]/30 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                    >
                      <option value="As soon as possible">As Soon As Possible (30-45 mins)</option>
                      <option value="Today Evening">Today Evening (6:00 PM - 8:00 PM)</option>
                      <option value="Tomorrow Morning">Tomorrow Morning (10:00 AM - 12:00 PM)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#D4AF37] uppercase block mb-1">Order / Cake Gift Notes</label>
                    <input
                      type="text"
                      value={formData.orderNotes}
                      onChange={(e) => setFormData({ ...formData, orderNotes: e.target.value })}
                      placeholder="e.g. Cake message, candle count, cutlery..."
                      className="w-full bg-[#041c16]/80 border border-[#D4AF37]/30 rounded-xl p-3 text-xs text-white placeholder-emerald-100/40 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Payment Method */}
              <div className="glass-card p-6 sm:p-8 rounded-3xl border border-[#D4AF37]/30 space-y-4">
                <h3 className="font-serif font-bold text-xl text-white flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-[#0b3329] border border-[#D4AF37] text-xs flex items-center justify-center text-[#D4AF37]">2</span>
                  <span>Payment Method</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { id: 'Cash on Delivery', title: 'Cash on Delivery', desc: 'Pay cash to rider upon arrival', icon: <Banknote className="w-5 h-5 text-[#D4AF37]" /> },
                    { id: 'Card on Delivery', title: 'Card on Delivery', desc: 'Rider brings wireless POS terminal', icon: <CreditCard className="w-5 h-5 text-[#D4AF37]" /> },
                    { id: 'Online Card Payment', title: 'Online Credit/Debit Card', desc: 'Instant Visa/Mastercard processing', icon: <ShieldCheck className="w-5 h-5 text-[#D4AF37]" /> },
                    { id: 'Bank Transfer', title: 'Direct Bank Transfer', desc: 'Transfer to Meezan/HBL Tahzeeb Account', icon: <Sparkles className="w-5 h-5 text-[#D4AF37]" /> },
                  ].map((method) => {
                    const isSelected = formData.paymentMethod === method.id;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setFormData({ ...formData, paymentMethod: method.id as any })}
                        className={`p-4 rounded-2xl border text-left flex items-start gap-3 transition-all ${
                          isSelected
                            ? 'bg-[#0b3b2f] border-[#D4AF37] text-white shadow-lg'
                            : 'bg-[#041c16]/60 border-[#D4AF37]/20 text-emerald-100/70 hover:border-[#D4AF37]/40'
                        }`}
                      >
                        <div className="shrink-0 mt-0.5">{method.icon}</div>
                        <div>
                          <div className="font-serif font-bold text-xs text-white">{method.title}</div>
                          <div className="text-[10px] text-emerald-100/60 mt-0.5">{method.desc}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Submit Order Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 rounded-full text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-2xl transition-all ${
                  isSubmitting
                    ? 'bg-amber-500/50 text-slate-900 cursor-not-allowed opacity-75'
                    : 'btn-gold hover:scale-[1.01]'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                    <span>Processing Order...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Confirm & Place Order • {siteSettings.currencySymbol || 'Rs.'} {totalAmount.toLocaleString()}</span>
                  </>
                )}
              </button>
            </form>

            {/* Right Column: Order Summary */}
            <div className="lg:col-span-5 space-y-6">
              <div className="glass-card p-6 sm:p-8 rounded-3xl border border-[#D4AF37]/30 space-y-6">
                <h3 className="font-serif font-bold text-xl text-white border-b border-[#D4AF37]/20 pb-4">
                  Order Summary
                </h3>

                {/* Items preview list */}
                <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                  {cart.map((cItem) => (
                    <div key={cItem.id} className="flex items-center gap-3 text-xs">
                      <img
                        src={cItem.item.image}
                        alt={cItem.item.name}
                        className="w-12 h-12 rounded-xl object-cover border border-[#D4AF37]/30 shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-white truncate">{cItem.item.name}</h4>
                        <p className="text-[10px] text-emerald-100/60">
                          Qty: {cItem.quantity} {cItem.selectedOption ? `(${cItem.selectedOption.label})` : ''}
                        </p>
                      </div>
                      <span className="font-serif font-bold text-[#D4AF37]">
                        Rs. {(cItem.unitPrice * cItem.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Price Breakdown */}
                <div className="pt-4 border-t border-[#D4AF37]/20 space-y-2 text-xs text-emerald-100/80">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>Rs. {subtotal.toLocaleString()}</span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-400 font-bold">
                      <span>Applied Promo Discount</span>
                      <span>- Rs. {discountAmount.toLocaleString()}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Express Delivery Fee</span>
                    <span>{deliveryFee === 0 ? <strong className="text-emerald-400">FREE</strong> : `Rs. ${deliveryFee}`}</span>
                  </div>

                  <div className="flex justify-between pt-3 border-t border-[#D4AF37]/20 text-lg font-serif font-bold text-white">
                    <span>Grand Total</span>
                    <span className="gold-gradient-text">Rs. {totalAmount.toLocaleString()}</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#0b3329] border border-[#D4AF37]/30 text-xs text-emerald-100/80 space-y-1">
                  <div className="font-bold text-[#D4AF37]">🚀 30-Minute Guaranteed Delivery</div>
                  <p className="text-[11px] leading-relaxed">
                    Orders in Islamabad & Lahore are dispatched in insulated thermal boxes to maintain fresh bakery temperatures.
                  </p>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* Order Placed Success Confirmation Modal */}
        <AnimatePresence>
          {placedOrder && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="max-w-xl w-full bg-[#082e25] border-2 border-[#D4AF37] rounded-3xl p-6 sm:p-8 space-y-6 text-center shadow-2xl relative"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#8C6D13] flex items-center justify-center mx-auto text-[#041c16] shadow-xl">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div>
                  <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block">
                    Order Confirmed
                  </span>
                  <h3 className="font-serif text-3xl font-bold text-white mt-1">
                    Thank You, {placedOrder.fullName}!
                  </h3>
                  <p className="text-xs text-emerald-100/80 mt-1">
                    Order Reference: <strong className="text-[#D4AF37] font-mono text-sm">{placedOrder.orderId}</strong>
                  </p>
                </div>

                {/* Delivery Tracker Box */}
                <div className="glass-panel p-4 rounded-2xl border border-[#D4AF37]/30 text-left space-y-2 text-xs">
                  <div className="flex justify-between items-center text-[#D4AF37] font-bold">
                    <span>Status: Preparing Fresh Bake</span>
                    <span>Est. Delivery: 35 mins</span>
                  </div>
                  <div className="w-full bg-[#041c16] h-2 rounded-full overflow-hidden border border-[#D4AF37]/20">
                    <div className="bg-gradient-to-r from-[#D4AF37] to-[#F5E5A3] h-full w-1/3 animate-pulse" />
                  </div>
                  <p className="text-[11px] text-emerald-100/70 pt-1">
                    Delivering to: <strong>{placedOrder.address}, {placedOrder.city}</strong>
                  </p>
                </div>

                {/* Summary list */}
                <div className="text-left text-xs space-y-1.5 border-t border-[#D4AF37]/20 pt-4">
                  <div className="font-bold text-white mb-2">Items Ordered ({placedOrder.items.length}):</div>
                  {placedOrder.items.map((it, i) => (
                    <div key={i} className="flex justify-between text-emerald-100/80">
                      <span>{it.quantity}x {it.item.name} {it.selectedOption ? `(${it.selectedOption.label})` : ''}</span>
                      <span>Rs. {(it.unitPrice * it.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                  <div className="flex justify-between pt-2 text-sm font-bold text-[#D4AF37]">
                    <span>Total Paid ({placedOrder.paymentMethod}):</span>
                    <span>Rs. {placedOrder.totalPrice.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    onClick={() => {
                      setPlacedOrder(null);
                      setActiveView('home');
                    }}
                    className="flex-1 btn-gold py-3 rounded-xl text-xs font-bold uppercase tracking-wider"
                  >
                    Back to Home
                  </button>

                  <a
                    href={`https://wa.me/923008521978?text=Hello%20Tahzeeb!%20I%20placed%20order%20${placedOrder.orderId}%20for%20Rs.%20${placedOrder.totalPrice}.`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 px-4 py-3 rounded-xl bg-[#25D366] text-black text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Track on WhatsApp</span>
                  </a>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
