import React from 'react';
import { useCart } from '../context/CartContext';
import { HERO_BG_IMAGE, STATS } from '../data/siteData';
import { Sparkles, Utensils, ArrowRight, Award, ShieldCheck, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export const Hero: React.FC = () => {
  const { scrollToSection } = useCart();

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden">
      {/* Background Image with Deep Dark Emerald Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_BG_IMAGE}
          alt="Tahzeeb Gourmet Spread"
          className="w-full h-full object-cover object-center scale-105 filter brightness-75 contrast-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#041c16] via-[#041c16]/85 to-[#041c16]/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#041c16] via-transparent to-[#041c16]/50" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-[#0b3329]/80 border border-[#D4AF37]/40 backdrop-blur-md shadow-lg max-w-full">
              <Sparkles className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-[#D4AF37] shrink-0" />
              <span className="text-[10px] sm:text-xs font-semibold tracking-wider text-[#D4AF37] uppercase truncate">
                Est. 2008 • Pakistan's Iconic Bakery & Restaurant
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-bold text-white leading-[1.15] tracking-tight">
              Fresh Cakes, Delicious Food & <span className="gold-gradient-text italic font-normal">Premium Taste</span>
            </h1>

            {/* Subheading */}
            <p className="text-sm sm:text-lg text-emerald-100/80 max-w-2xl font-normal leading-relaxed">
              Experience the taste of quality, freshness and tradition with Tahzeeb. Handcrafted artisan cakes, stone-oven pizzas, smash burgers, and fine specialty coffees baked fresh every day.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2 w-full sm:w-auto">
              <button
                onClick={() => scrollToSection('popular-menu')}
                className="btn-gold px-8 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm uppercase font-bold tracking-wider shadow-xl flex items-center justify-center gap-2 group w-full sm:w-auto"
              >
                <span>View Menu</span>
                <Utensils className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </button>

              <button
                onClick={() => scrollToSection('special-offers')}
                className="px-8 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm uppercase font-bold tracking-wider bg-[#0b3329]/90 text-[#FBF9F5] border border-[#D4AF37]/50 hover:border-[#D4AF37] hover:bg-[#124e3f] transition-all duration-300 shadow-lg flex items-center justify-center gap-2 group w-full sm:w-auto"
              >
                <span>Order Now</span>
                <ArrowRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Key Trust Highlights */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 border-t border-[#D4AF37]/20 max-w-xl">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 sm:w-5 h-4 sm:h-5 text-[#D4AF37] shrink-0" />
                <span className="text-xs text-emerald-100/90 font-medium">100% Halal Certified</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 sm:w-5 h-4 sm:h-5 text-[#D4AF37] shrink-0" />
                <span className="text-xs text-emerald-100/90 font-medium">Baked Fresh Daily</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Award className="w-4 sm:w-5 h-4 sm:h-5 text-[#D4AF37] shrink-0" />
                <span className="text-xs text-emerald-100/90 font-medium">Master Chefs</span>
              </div>
            </div>
          </motion.div>

          {/* Floating Feature Card Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="glass-card p-6 sm:p-8 rounded-3xl border border-[#D4AF37]/30 shadow-2xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-4">
                <div>
                  <h3 className="font-serif text-xl font-bold text-white">Today's Special</h3>
                  <p className="text-xs text-[#D4AF37]">Signature Fresh Bake</p>
                </div>
                <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-[#D4AF37] text-[#041c16]">
                  20% OFF
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl overflow-hidden border border-[#D4AF37]/30 shrink-0">
                  <img
                    src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=300&q=80"
                    alt="Belgium Fudge Cake"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-emerald-50">Royal Belgium Fudge Cake</h4>
                  <p className="text-xs text-emerald-100/70 mt-1">Rich Belgian dark chocolate glaze with gold flakes.</p>
                  <p className="text-sm font-bold text-[#D4AF37] mt-2">Rs. 1,960 <span className="line-through text-xs text-emerald-100/40 ml-1">Rs. 2,450</span></p>
                </div>
              </div>

              <button
                onClick={() => scrollToSection('special-offers')}
                className="w-full btn-gold py-3 rounded-xl text-xs font-bold uppercase tracking-wider shadow-md"
              >
                Claim Deal & Order
              </button>
            </div>
          </motion.div>
        </div>

        {/* Animated Statistics Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 pt-10 border-t border-[#D4AF37]/25 grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
        >
          {STATS.map((stat, idx) => (
            <div
              key={idx}
              className="glass-panel p-5 rounded-2xl border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-all duration-300"
            >
              <div className="font-serif text-3xl sm:text-4xl font-extrabold gold-gradient-text tracking-tight">
                {stat.value}
              </div>
              <div className="text-sm font-bold text-white mt-1">{stat.label}</div>
              <div className="text-[11px] text-emerald-100/60 mt-0.5">{stat.sub}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
