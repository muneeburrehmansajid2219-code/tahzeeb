import React from 'react';
import { useCart } from '../context/CartContext';
import { useMenu } from '../context/MenuContext';
import { SPECIAL_OFFERS } from '../data/siteData';
import { Tag, Sparkles, Copy, Check, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const SpecialOffers: React.FC = () => {
  const { applyCoupon, appliedCoupon, addToCart, siteSettings } = useCart();
  const { menuItems } = useMenu();
  const [copiedCode, setCopiedCode] = React.useState<string | null>(null);

  const displayOffers = siteSettings.specialOffers && siteSettings.specialOffers.length > 0
    ? siteSettings.specialOffers
    : SPECIAL_OFFERS;

  const handleCopyCode = (code: string) => {
    applyCoupon(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  const handleClaimDeal = (offer: typeof SPECIAL_OFFERS[0]) => {
    applyCoupon(offer.code);
    // Find matching item or add signature item from Firestore menu
    const matchingItem = menuItems.find(m => m.category === offer.category) || menuItems[0];
    if (matchingItem) {
      addToCart(matchingItem, 1);
    }
  };

  return (
    <section id="special-offers" className="py-24 relative overflow-hidden bg-gradient-to-b from-[#041c16] via-[#082e25] to-[#041c16]">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.08),transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0b3329] border border-[#D4AF37]/30">
            <Tag className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Exclusive Deals & Combos</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white">
            Tahzeeb <span className="gold-gradient-text">Special Offers</span>
          </h2>

          <p className="text-sm sm:text-base text-emerald-100/70">
            Enjoy premium bakery bundles, gourmet pizza combos, and seasonal cake discounts crafted for family celebrations.
          </p>
        </div>

        {/* Offers Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayOffers.map((offer, idx) => {
            const isCouponApplied = appliedCoupon === offer.code;
            return (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="glass-card rounded-3xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl flex flex-col justify-between group relative"
              >
                {/* Image Banner */}
                <div className="relative aspect-[16/9] overflow-hidden bg-[#041c16]">
                  <img
                    src={offer.image}
                    alt={offer.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#062019] via-transparent to-transparent opacity-80" />

                  <div className="absolute top-3 left-3 bg-[#D4AF37] text-[#041c16] font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full shadow-lg">
                    {offer.badge}
                  </div>
                </div>

                {/* Offer Details */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                      {offer.title}
                    </h3>
                    <p className="text-xs text-emerald-100/80 mt-2 leading-relaxed">
                      {offer.description}
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-[#D4AF37]/20">
                    {/* Price Tag */}
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="text-[10px] text-emerald-100/50 uppercase block">Offer Price</span>
                        <div className="font-serif text-2xl font-extrabold gold-gradient-text">
                          Rs. {offer.offerPrice.toLocaleString()}{' '}
                          <span className="line-through text-xs text-emerald-100/40 ml-1 font-normal">
                            Rs. {offer.originalPrice.toLocaleString()}
                          </span>
                        </div>
                      </div>

                      {/* Promo Code Pill */}
                      <button
                        onClick={() => handleCopyCode(offer.code)}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-mono font-bold flex items-center gap-1.5 transition-all ${
                          isCouponApplied
                            ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                            : 'bg-[#041c16] border-[#D4AF37]/40 text-[#D4AF37] hover:border-[#D4AF37]'
                        }`}
                        title="Click to apply promo code"
                      >
                        {copiedCode === offer.code || isCouponApplied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span>APPLIED</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>{offer.code}</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Claim CTA */}
                    <button
                      onClick={() => handleClaimDeal(offer)}
                      className="w-full btn-gold py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>{isCouponApplied ? 'Claim Deal To Cart' : 'Apply Promo & Order'}</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
