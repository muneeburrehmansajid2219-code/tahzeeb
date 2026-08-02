import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Sparkles, Clock, Truck, PhoneCall, X, ShieldCheck } from 'lucide-react';

export const StatusAnnouncementBar: React.FC = () => {
  const { siteSettings, setActiveView } = useCart();
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-gradient-to-r from-[#0b3b2f] via-[#0d4a3b] to-[#0b3b2f] text-emerald-100 text-xs py-1.5 px-4 border-b border-[#D4AF37]/30 fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Left: Open Status & Hours */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="font-bold text-white text-[11px] hidden sm:inline">RESTAURANT STATUS:</span>
          <span className="text-[#D4AF37] font-semibold text-[11px]">OPEN NOW</span>
          <span className="hidden md:inline text-[11px] text-emerald-100/60">
            ({siteSettings.openingHours || '8:00 AM - 12:00 Midnight'})
          </span>
        </div>

        {/* Center: Offer Ticker */}
        <div className="flex items-center gap-2 text-center text-[11px] font-medium truncate">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
          <span className="truncate">
            <strong className="text-[#D4AF37]">Free Delivery</strong> on orders over Rs. 3,500! Use code{' '}
            <strong className="text-white bg-[#041c16] px-1.5 py-0.5 rounded border border-[#D4AF37]/40 font-mono">
              TAHZEEB20
            </strong>{' '}
            for 20% OFF.
          </span>
        </div>

        {/* Right: Quick Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setActiveView('tracking')}
            className="hidden sm:flex items-center gap-1 text-[11px] font-bold text-[#D4AF37] hover:underline"
          >
            <Truck className="w-3.5 h-3.5" />
            <span>Track Order</span>
          </button>

          <a
            href={`tel:${siteSettings.phonePrimary.replace(/[^0-9+]/g, '')}`}
            className="hidden lg:flex items-center gap-1 text-[11px] text-white hover:text-[#D4AF37]"
          >
            <PhoneCall className="w-3 h-3 text-[#D4AF37]" />
            <span>{siteSettings.phonePrimary}</span>
          </a>

          <button
            onClick={() => setVisible(false)}
            className="p-1 text-emerald-100/60 hover:text-white"
            aria-label="Close Announcement Bar"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
