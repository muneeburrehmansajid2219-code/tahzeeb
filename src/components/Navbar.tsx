import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Menu as MenuIcon, X, Cake, Sparkles, PhoneCall, ShieldCheck, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar: React.FC = () => {
  const { totalItemsCount, setIsCartOpen, activeView, setActiveView, scrollToSection, siteSettings, favorites } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', sectionId: 'hero' },
    { label: 'Menu', sectionId: 'popular-menu' },
    { label: 'Offers', sectionId: 'special-offers' },
    { label: 'Why Us', sectionId: 'why-choose-us' },
    { label: 'Gallery', sectionId: 'gallery' },
    { label: 'Reviews', sectionId: 'reviews' },
    { label: 'Contact', sectionId: 'contact' },
  ];

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (activeView !== 'home') {
      setActiveView('home');
      setTimeout(() => {
        scrollToSection(sectionId);
      }, 100);
    } else {
      scrollToSection(sectionId);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#041c16]/95 backdrop-blur-xl border-b border-[#D4AF37]/20 py-3 shadow-2xl'
            : 'bg-gradient-to-b from-[#041c16]/90 via-[#041c16]/50 to-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo */}
          <button
            onClick={() => handleNavClick('hero')}
            className="flex items-center gap-3 group text-left focus:outline-none"
          >
            {siteSettings.logoUrl ? (
              <img
                src={siteSettings.logoUrl}
                alt={siteSettings.restaurantName || 'Restaurant Logo'}
                className="h-10 w-auto object-contain rounded-lg group-hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#8C6D13] flex items-center justify-center p-0.5 shadow-lg group-hover:scale-105 transition-transform duration-300">
                <div className="w-full h-full bg-[#041c16] rounded-full flex items-center justify-center">
                  <Cake className="w-5 h-5 text-[#D4AF37]" />
                </div>
              </div>
            )}
            <div>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider gold-gradient-text block leading-none">
                {siteSettings.restaurantName || 'TAHZEEB'}
              </span>
              <span className="text-[10px] tracking-[0.25em] text-[#D4AF37]/80 uppercase block mt-1 font-medium">
                Bakery & Restaurant
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#0b3329]/60 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#D4AF37]/20 shadow-inner">
            {navLinks.map((link) => (
              <button
                key={link.sectionId}
                onClick={() => handleNavClick(link.sectionId)}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide text-[#FBF9F5]/90 hover:text-[#D4AF37] hover:bg-[#124e3f]/60 transition-all duration-200"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Action Controls */}
          <div className="flex items-center gap-2.5">
            
            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full bg-gradient-to-br from-[#0b3329] to-[#062019] border border-[#D4AF37]/30 text-[#D4AF37] hover:border-[#D4AF37] hover:scale-105 transition-all shadow-md group"
              aria-label="View Cart"
            >
              <ShoppingBag className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
              {totalItemsCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-[#D4AF37] to-[#F3C650] text-[#041c16] text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-lg border border-[#041c16]"
                >
                  {totalItemsCount}
                </motion.span>
              )}
            </button>

            {/* Admin Panel Link */}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setActiveView('admin');
              }}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold transition-all border ${
                activeView === 'admin'
                  ? 'bg-[#D4AF37] text-[#041c16] border-[#D4AF37]'
                  : 'bg-[#0b3329] text-[#D4AF37] border-[#D4AF37]/30 hover:border-[#D4AF37]'
              }`}
              title="Admin Portal"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Admin</span>
            </button>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-full bg-[#0b3329]/80 border border-[#D4AF37]/30 text-[#FBF9F5] hover:text-[#D4AF37]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#041c16]/95 border-b border-[#D4AF37]/30 backdrop-blur-2xl overflow-hidden mt-2"
            >
              <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-3">
                {navLinks.map((link) => (
                  <button
                    key={link.sectionId}
                    onClick={() => handleNavClick(link.sectionId)}
                    className="text-left py-2.5 px-4 rounded-xl text-sm font-medium text-[#FBF9F5] hover:bg-[#0b3329] hover:text-[#D4AF37] transition-all flex items-center justify-between"
                  >
                    <span>{link.label}</span>
                    <span className="text-xs text-[#D4AF37]/50">➔</span>
                  </button>
                ))}

                <div className="pt-4 border-t border-[#D4AF37]/20 flex flex-col gap-3">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleNavClick('popular-menu');
                    }}
                    className="btn-gold py-3 rounded-xl text-center text-xs uppercase tracking-wider font-bold w-full"
                  >
                    Explore Full Menu & Order
                  </button>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setActiveView('admin');
                    }}
                    className="py-2.5 text-center text-xs text-[#D4AF37] border border-[#D4AF37]/40 rounded-xl font-bold flex items-center justify-center gap-1.5 bg-[#0b3329]"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Admin Panel Portal</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
