import React from 'react';
import { WHY_CHOOSE_US } from '../data/siteData';
import { Sparkles, Truck, Award, ShieldCheck, Tag, Cake, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export const WhyChooseUs: React.FC = () => {
  const iconMap: Record<string, React.ReactNode> = {
    Sparkles: <Sparkles className="w-6 h-6 text-[#D4AF37]" />,
    Truck: <Truck className="w-6 h-6 text-[#D4AF37]" />,
    Award: <Award className="w-6 h-6 text-[#D4AF37]" />,
    ShieldCheck: <ShieldCheck className="w-6 h-6 text-[#D4AF37]" />,
    Tag: <Tag className="w-6 h-6 text-[#D4AF37]" />,
    Cake: <Cake className="w-6 h-6 text-[#D4AF37]" />,
  };

  return (
    <section id="why-choose-us" className="py-24 relative overflow-hidden bg-[#041c16]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0b3329] border border-[#D4AF37]/30">
            <Award className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">The Tahzeeb Standard</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white">
            Why Food Lovers <span className="gold-gradient-text">Choose Tahzeeb</span>
          </h2>

          <p className="text-sm sm:text-base text-emerald-100/70">
            For over 15 years, we have combined royal culinary craftsmanship with uncompromising fresh ingredient standards.
          </p>
        </div>

        {/* 6 Feature Grid Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-8 rounded-3xl border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all duration-300 space-y-4 group relative"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0b3b2f] to-[#041c16] border border-[#D4AF37]/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-xl">
                {iconMap[item.icon] || <CheckCircle2 className="w-6 h-6 text-[#D4AF37]" />}
              </div>

              <h3 className="font-serif text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-emerald-100/75 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
