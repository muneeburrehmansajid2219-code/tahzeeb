import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { PlacedOrder } from '../types';
import { doc, getDoc } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../firebase';
import { Search, PackageCheck, Clock, Truck, CheckCircle2, XCircle, ArrowLeft, PhoneCall, MapPin, Calendar, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

export const OrderTrackingPage: React.FC = () => {
  const { trackingQuery, setTrackingQuery, setActiveView, showToast, siteSettings } = useCart();
  const [inputQuery, setInputQuery] = useState(trackingQuery || '');
  const [searchedOrder, setSearchedOrder] = useState<PlacedOrder | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [recentOrders, setRecentOrders] = useState<PlacedOrder[]>([]);

  // Load orders from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('tahzeeb_orders');
      if (saved) {
        const parsed: PlacedOrder[] = JSON.parse(saved);
        setRecentOrders(parsed);
        // If query was prefilled, auto search
        if (trackingQuery) {
          handleSearch(trackingQuery, parsed);
        } else if (parsed.length > 0) {
          // Pre-select latest order
          setSearchedOrder(parsed[0]);
          setHasSearched(true);
        }
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleSearch = async (q: string, ordersList: PlacedOrder[] = recentOrders) => {
    const queryTerm = q.trim();
    if (!queryTerm) {
      showToast('Please enter an Order Number or Phone Number', 'info');
      return;
    }

    setIsSearching(true);
    setHasSearched(true);

    // 1. Search in local storage list first
    const cleanQuery = queryTerm.toLowerCase().replace('#', '');
    const foundLocal = ordersList.find(
      (o) =>
        o.orderId.toLowerCase().replace('#', '') === cleanQuery ||
        o.phone.replaceAll(' ', '').includes(cleanQuery)
    );

    if (foundLocal) {
      setSearchedOrder(foundLocal);
      setIsSearching(false);
      return;
    }

    // 2. Search in Firestore if configured
    if (isFirebaseConfigured()) {
      try {
        const docRef = doc(db, 'orders', queryTerm.toUpperCase());
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data() as PlacedOrder;
          setSearchedOrder(data);
          setIsSearching(false);
          return;
        }
      } catch (err) {
        console.error("Firestore search error:", err);
      }
    }

    setSearchedOrder(null);
    setIsSearching(false);
  };

  const statusSteps = [
    { key: 'Received', label: 'Order Received', desc: 'Received at branch kitchen', icon: PackageCheck },
    { key: 'Preparing', label: 'Preparing Fresh', desc: 'Baking & packing hot', icon: Clock },
    { key: 'Out for Delivery', label: 'Out for Delivery', desc: 'Rider is en route', icon: Truck },
    { key: 'Delivered', label: 'Delivered', desc: 'Arrived at your doorstep', icon: CheckCircle2 },
  ];

  const getStepStatus = (stepKey: string, currentStatus: string) => {
    if (currentStatus === 'Cancelled') return 'cancelled';
    const orderIndex = statusSteps.findIndex((s) => s.key === currentStatus);
    const stepIndex = statusSteps.findIndex((s) => s.key === stepKey);

    if (orderIndex === -1) return stepIndex === 0 ? 'active' : 'upcoming';
    if (stepIndex < orderIndex) return 'completed';
    if (stepIndex === orderIndex) return 'active';
    return 'upcoming';
  };

  return (
    <div className="min-h-screen pt-28 pb-20 bg-[#041c16] text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation back */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#D4AF37]/20">
          <button
            onClick={() => setActiveView('home')}
            className="flex items-center gap-2 text-xs font-bold text-[#D4AF37] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Main Website</span>
          </button>
          <span className="text-xs text-emerald-100/60">Live Dispatch Tracker</span>
        </div>

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0b3329] border border-[#D4AF37]/30">
            <Truck className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Order Dispatch Status</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Track Your <span className="gold-gradient-text">Tahzeeb Order</span>
          </h1>

          <p className="text-xs sm:text-sm text-emerald-100/70">
            Enter your Order ID (e.g. TZB-94821) or registered phone number to view real-time prep & rider status.
          </p>
        </div>

        {/* Search Input Card */}
        <div className="glass-card p-6 rounded-3xl border border-[#D4AF37]/30 max-w-xl mx-auto mb-10 shadow-xl">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch(inputQuery);
            }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#D4AF37] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                placeholder="Order # (e.g. TZB-12345) or Phone (0300...)"
                className="w-full bg-[#041c16] border border-[#D4AF37]/30 rounded-2xl pl-11 pr-4 py-3 text-xs text-white placeholder-emerald-100/40 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <button
              type="submit"
              disabled={isSearching}
              className="btn-gold px-6 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shrink-0 shadow-lg"
            >
              {isSearching ? (
                <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>Track Order</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Recent order pills */}
          {recentOrders.length > 0 && (
            <div className="mt-4 pt-3 border-t border-[#D4AF37]/20 flex items-center gap-2 overflow-x-auto pb-1">
              <span className="text-[10px] text-emerald-100/60 shrink-0">Recent Orders:</span>
              {recentOrders.slice(0, 3).map((ro) => (
                <button
                  key={ro.orderId}
                  onClick={() => {
                    setInputQuery(ro.orderId);
                    setSearchedOrder(ro);
                    setHasSearched(true);
                  }}
                  className="px-2.5 py-1 rounded-full bg-[#0b3329] border border-[#D4AF37]/30 text-[10px] text-[#D4AF37] hover:border-[#D4AF37] shrink-0 font-mono"
                >
                  #{ro.orderId}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Tracking Details Results */}
        {hasSearched && (
          <div>
            {!searchedOrder ? (
              <div className="text-center py-16 glass-card rounded-3xl border border-[#D4AF37]/20 space-y-3">
                <XCircle className="w-12 h-12 text-rose-400 mx-auto" />
                <h3 className="font-serif text-xl font-bold text-white">Order Not Found</h3>
                <p className="text-xs text-emerald-100/70 max-w-md mx-auto">
                  We could not find an active order matching <strong>"{inputQuery}"</strong>. Please check your order reference number or call helpline.
                </p>
                <a
                  href={`tel:${siteSettings.phonePrimary.replace(/[^0-9+]/g, '')}`}
                  className="inline-flex items-center gap-2 btn-gold px-5 py-2 rounded-full text-xs font-bold uppercase"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Call Helpline: {siteSettings.phonePrimary}</span>
                </a>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                {/* Main Order Card */}
                <div className="glass-card p-6 sm:p-8 rounded-3xl border border-[#D4AF37]/40 shadow-2xl space-y-6">
                  {/* Top Bar */}
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-[#D4AF37]/20 pb-5 gap-3">
                    <div>
                      <div className="text-[10px] uppercase font-bold text-[#D4AF37] tracking-widest">
                        Order Reference #
                      </div>
                      <h2 className="font-serif text-2xl font-bold text-white font-mono mt-0.5">
                        {searchedOrder.orderId}
                      </h2>
                      <div className="flex items-center gap-3 text-xs text-emerald-100/60 mt-1">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                          {searchedOrder.createdAt}
                        </span>
                        <span>•</span>
                        <span>{searchedOrder.fullName}</span>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#0b3329] border border-[#D4AF37]/40">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                      <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">
                        Status: {searchedOrder.status}
                      </span>
                    </div>
                  </div>

                  {/* Visual Timeline Progress Bar */}
                  <div className="space-y-4 pt-2">
                    <h3 className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">
                      Live Delivery Progress
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                      {statusSteps.map((step, idx) => {
                        const state = getStepStatus(step.key, searchedOrder.status);
                        const StepIcon = step.icon;

                        return (
                          <div
                            key={step.key}
                            className={`p-4 rounded-2xl border flex flex-col items-center text-center relative transition-all ${
                              state === 'completed' || state === 'active'
                                ? 'bg-[#0b3b2f] border-[#D4AF37] text-white shadow-lg'
                                : 'bg-[#041c16]/50 border-white/10 text-emerald-100/40'
                            }`}
                          >
                            <div
                              className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2 ${
                                state === 'active'
                                  ? 'bg-[#D4AF37] text-[#041c16] font-bold shadow-lg scale-110'
                                  : state === 'completed'
                                  ? 'bg-[#0b3329] border border-[#D4AF37] text-[#D4AF37]'
                                  : 'bg-[#041c16] text-emerald-100/30'
                              }`}
                            >
                              <StepIcon className="w-5 h-5" />
                            </div>

                            <span className="font-serif font-bold text-xs text-white">{step.label}</span>
                            <span className="text-[10px] text-emerald-100/60 mt-1">{step.desc}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Ordered Items Breakdown */}
                  <div className="pt-6 border-t border-[#D4AF37]/20 space-y-4">
                    <h3 className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider flex items-center gap-2">
                      <ShoppingBag className="w-4 h-4" />
                      <span>Ordered Items ({searchedOrder.items.length})</span>
                    </h3>

                    <div className="divide-y divide-[#D4AF37]/10 bg-[#041c16]/60 rounded-2xl p-4 border border-[#D4AF37]/20">
                      {searchedOrder.items.map((it, idx) => (
                        <div key={idx} className="py-3 flex items-center justify-between text-xs first:pt-0 last:pb-0">
                          <div className="flex items-center gap-3">
                            <img
                              src={it.item.image}
                              alt={it.item.name}
                              className="w-10 h-10 rounded-xl object-cover border border-[#D4AF37]/30"
                              referrerPolicy="no-referrer"
                            />
                            <div>
                              <div className="font-bold text-white">{it.item.name}</div>
                              <div className="text-[10px] text-emerald-100/60">
                                Qty: {it.quantity} {it.selectedOption ? `(${it.selectedOption.label})` : ''}
                              </div>
                            </div>
                          </div>
                          <span className="font-serif font-bold text-[#D4AF37]">
                            Rs. {(it.unitPrice * it.quantity).toLocaleString()}
                          </span>
                        </div>
                      ))}

                      {/* Financial Total */}
                      <div className="pt-4 border-t border-[#D4AF37]/20 flex items-center justify-between text-sm font-bold text-white">
                        <span>Total Paid ({searchedOrder.paymentMethod}):</span>
                        <span className="gold-gradient-text text-base">
                          {siteSettings.currencySymbol || 'Rs.'} {searchedOrder.totalPrice.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Delivery Location Info */}
                  <div className="p-4 rounded-2xl bg-[#0b3329] border border-[#D4AF37]/30 flex items-start gap-3 text-xs">
                    <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-white">Delivery Location</div>
                      <div className="text-emerald-100/80 mt-0.5">
                        {searchedOrder.address}, {searchedOrder.city} • Contact: {searchedOrder.phone}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => setActiveView('home')}
                      className="flex-1 btn-gold py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-center"
                    >
                      Back to Menu & Order More
                    </button>

                    <a
                      href={`https://wa.me/923008521978?text=Hi%20Tahzeeb!%20Checking%20status%20for%20order%20${searchedOrder.orderId}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-3 rounded-xl bg-[#25D366] text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                    >
                      <PhoneCall className="w-4 h-4" />
                      <span>Need Help? Chat on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
