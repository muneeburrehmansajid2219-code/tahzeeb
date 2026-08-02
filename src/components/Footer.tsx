import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Cake, Phone, Mail, MapPin, Send, Instagram, Facebook, Share2, Check, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  const { scrollToSection, showToast, setActiveView, siteSettings } = useCart();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    showToast(`Subscribed to ${siteSettings.restaurantName || 'Tahzeeb'} VIP Club!`, 'success');
  };

  const formatSocialUrl = (url?: string, defaultUrl: string = '#') => {
    if (!url || !url.trim()) return defaultUrl;
    const trimmed = url.trim();
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed;
    return `https://${trimmed}`;
  };

  return (
    <footer className="bg-[#031711] text-emerald-100/80 border-t border-[#D4AF37]/30 pt-16 pb-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#D4AF37]/20">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <button
              onClick={() => scrollToSection('hero')}
              className="flex items-center gap-3 text-left focus:outline-none"
            >
              {siteSettings.logoUrl ? (
                <img
                  src={siteSettings.logoUrl}
                  alt={siteSettings.restaurantName || 'Restaurant Logo'}
                  className="h-10 w-auto object-contain rounded-lg"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#8C6D13] flex items-center justify-center p-0.5">
                  <div className="w-full h-full bg-[#041c16] rounded-full flex items-center justify-center">
                    <Cake className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                </div>
              )}
              <div>
                <span className="font-serif text-2xl font-bold tracking-wider gold-gradient-text block leading-none">
                  {siteSettings.restaurantName || 'TAHZEEB'}
                </span>
                <span className="text-[10px] tracking-[0.25em] text-[#D4AF37]/80 uppercase block mt-1 font-medium">
                  Bakery & Restaurant
                </span>
              </div>
            </button>

            <p className="text-xs leading-relaxed text-emerald-100/70 max-w-sm">
              Pakistan's premier luxury bakery & restaurant group. Serving royal Belgian chocolate cakes, stone-oven pizzas, smash burgers, and fine coffee.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: <Facebook className="w-4 h-4" />, href: formatSocialUrl(siteSettings.facebookUrl, 'https://facebook.com'), label: 'Facebook' },
                { icon: <Instagram className="w-4 h-4" />, href: formatSocialUrl(siteSettings.instagramUrl, 'https://instagram.com'), label: 'Instagram' },
                { icon: <Phone className="w-4 h-4" />, href: siteSettings.whatsappNumber ? `https://wa.me/${siteSettings.whatsappNumber.replace(/[^0-9]/g, '')}` : 'https://wa.me/923008521978', label: 'WhatsApp' },
              ].map((s, idx) => (
                <a
                  key={idx}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-full bg-[#0b3329] border border-[#D4AF37]/30 text-[#D4AF37] flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#041c16] transition-all cursor-pointer"
                  aria-label={s.label}
                  title={`Open ${s.label}`}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif font-bold text-white text-base">Quick Links</h4>
            <ul className="space-y-2 text-xs">
              {[
                { label: 'Home', section: 'hero' },
                { label: 'Popular Menu', section: 'popular-menu' },
                { label: 'Special Offers', section: 'special-offers' },
                { label: 'Our Story', section: 'about' },
                { label: 'Photo Gallery', section: 'gallery' },
                { label: 'Contact Us', section: 'contact' },
              ].map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => scrollToSection(item.section)}
                    className="hover:text-[#D4AF37] transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => setActiveView('admin')}
                  className="text-[#D4AF37] font-bold hover:underline transition-colors flex items-center gap-1"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Admin Portal</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif font-bold text-white text-base">Opening Hours</h4>
            <div className="space-y-2 text-xs">
              <div>
                <span className="font-bold text-white block">Islamabad F-7 Branch</span>
                <span className="text-emerald-100/60">Mon - Sun: 8:00 AM - 12:00 Midnight</span>
              </div>
              <div className="pt-1">
                <span className="font-bold text-white block">Lahore Gulberg III Branch</span>
                <span className="text-emerald-100/60">Mon - Sun: 8:00 AM - 1:00 AM</span>
              </div>
              <div className="pt-2 text-[#D4AF37] font-semibold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>Open All 7 Days & Holidays</span>
              </div>
            </div>
          </div>

          {/* Newsletter Subscribe */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif font-bold text-white text-base">Tahzeeb VIP Club</h4>
            <p className="text-xs text-emerald-100/70">
              Subscribe to receive exclusive birthday cake discounts and VIP menu launches.
            </p>

            {subscribed ? (
              <div className="p-3 rounded-xl bg-[#0b3329] border border-[#D4AF37] text-xs text-[#D4AF37] font-bold flex items-center gap-2">
                <Check className="w-4 h-4" />
                <span>Welcome to Tahzeeb VIP Club!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full bg-[#041c16] border border-[#D4AF37]/30 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-emerald-100/40 focus:outline-none focus:border-[#D4AF37]"
                  />
                  <button
                    type="submit"
                    className="absolute right-1 top-1 bottom-1 btn-gold px-3 rounded-lg text-xs font-bold"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Copyright & Payment Methods */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-emerald-100/50">
          <p>© {new Date().getFullYear()} Tahzeeb Bakery & Restaurant. All Rights Reserved.</p>
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-semibold text-[#D4AF37]">Accepted Payments:</span>
            <span className="px-2 py-0.5 rounded bg-[#0b3329] border border-[#D4AF37]/20 text-[10px] text-white">Cash on Delivery</span>
            <span className="px-2 py-0.5 rounded bg-[#0b3329] border border-[#D4AF37]/20 text-[10px] text-white">Visa / Mastercard</span>
            <span className="px-2 py-0.5 rounded bg-[#0b3329] border border-[#D4AF37]/20 text-[10px] text-white">Bank Transfer</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
