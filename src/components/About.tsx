import React from 'react';
import { SIGNATURE_CAKE_IMAGE } from '../data/siteData';
import { Award, Heart, CheckCircle2, Sparkles, ChefHat } from 'lucide-react';
import { motion } from 'motion/react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-gradient-to-b from-[#041c16] via-[#082d24] to-[#041c16]">
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#124e3f]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Image with Badge Overlay */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden border-2 border-[#D4AF37]/30 shadow-2xl group">
              <img
                src={SIGNATURE_CAKE_IMAGE}
                alt="Tahzeeb Signature Artisan Cake"
                className="w-full h-[450px] sm:h-[520px] object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#041c16] via-transparent to-transparent opacity-80" />

              {/* Floating Heritage Badge */}
              <div className="absolute bottom-6 left-6 right-6 glass-card p-5 rounded-2xl border border-[#D4AF37]/40 backdrop-blur-xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#8C6D13] flex items-center justify-center shrink-0 shadow-lg">
                  <ChefHat className="w-6 h-6 text-[#041c16]" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-white text-base">Unmatched Quality & Heritage</h4>
                  <p className="text-xs text-emerald-100/80 mt-0.5">Crafting Pakistan's finest fresh cakes & savory delicacies since 2008.</p>
                </div>
              </div>
            </div>

            {/* Accent Gold Border Frame Offset */}
            <div className="absolute -top-4 -left-4 w-full h-full border border-[#D4AF37]/20 rounded-3xl -z-10 hidden sm:block pointer-events-none" />
          </motion.div>

          {/* Right Column: Story & Philosophy */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0b3329] border border-[#D4AF37]/30">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Our Story & Heritage</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white leading-tight">
              A Legacy of Perfection, <br />
              <span className="gold-gradient-text">Passion & Pure Taste</span>
            </h2>

            <p className="text-sm sm:text-base text-emerald-100/80 leading-relaxed">
              Founded with a commitment to pure culinary excellence, <strong className="text-white">Tahzeeb</strong> has grown from a beloved artisanal bakery into Pakistan's premier dining destination. Every morning before dawn, our master bakers fold Grade-A butter into 81-layer pastries, tempers dark Belgian chocolate, and fires up wood ovens for authentic gourmet pizzas.
            </p>

            <p className="text-sm sm:text-base text-emerald-100/80 leading-relaxed">
              Whether celebrating a milestone birthday with our signature 24K gold-dusted cakes, enjoying a late-night double Angus smash burger, or sipping authentic zafrani karak chai, Tahzeeb delivers warmth, hospitality, and unforgettable flavor in every single bite.
            </p>

            {/* Quality Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                '100% French Normandy Butter',
                'Imported Belgian Dark Chocolate',
                'Wood-Fired Stone Oven Crusts',
                'Daily Fresh Morning Bake',
                'Strict Hygiene ISO Certification',
                'Dedicated Custom Cake Studio'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span className="text-xs font-semibold text-emerald-50">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
