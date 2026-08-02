import React, { createContext, useContext, useState, useEffect } from 'react';
import { MenuItem, CartItem, MenuItemOption, SiteSettings } from '../types';
import { SPECIAL_OFFERS } from '../data/siteData';

interface ToastInfo {
  id: number;
  message: string;
  type: 'success' | 'info' | 'error';
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: MenuItem, quantity?: number, selectedOption?: MenuItemOption, customNotes?: string) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, newQty: number) => void;
  clearCart: () => void;
  totalItemsCount: number;
  subtotal: number;
  deliveryFee: number;
  appliedCoupon: string | null;
  discountAmount: number;
  totalAmount: number;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  
  // Favorites / Wishlist
  favorites: string[];
  toggleFavorite: (itemId: string) => void;
  isFavorite: (itemId: string) => boolean;

  // Order Tracking
  trackingQuery: string;
  setTrackingQuery: (query: string) => void;
  
  // Reviews
  addReview: (review: { customerName: string; rating: number; comment: string; dishName?: string }) => void;

  // Dynamic Site & Contact Settings
  siteSettings: SiteSettings;
  updateSiteSettings: (newSettings: Partial<SiteSettings>) => void;

  // UI Drawer & Modal controls
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  quickViewItem: MenuItem | null;
  setQuickViewItem: (item: MenuItem | null) => void;
  
  // Page / View Navigation
  activeView: 'home' | 'checkout' | 'admin' | 'tracking';
  setActiveView: (view: 'home' | 'checkout' | 'admin' | 'tracking') => void;
  
  // Toast notifications
  toasts: ToastInfo[];
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  
  // Scroll to section helper
  scrollToSection: (sectionId: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial cart from localStorage if present
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('tahzeeb_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewItem, setQuickViewItem] = useState<MenuItem | null>(null);
  const [activeView, setActiveView] = useState<'home' | 'checkout' | 'admin' | 'tracking'>('home');
  const [trackingQuery, setTrackingQuery] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastInfo[]>([]);

  // Wishlist Favorites state
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('tahzeeb_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('tahzeeb_favorites', JSON.stringify(favorites));
    } catch (e) {
      console.error(e);
    }
  }, [favorites]);

  const toggleFavorite = (itemId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(itemId);
      if (exists) {
        showToast('Item removed from favorites', 'info');
        return prev.filter((id) => id !== itemId);
      } else {
        showToast('Item added to favorites ❤️', 'success');
        return [...prev, itemId];
      }
    });
  };

  const isFavorite = (itemId: string) => favorites.includes(itemId);

  // Site Settings state (Phone number, helpline, email, address, logo, social, etc.)
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(() => {
    try {
      const saved = localStorage.getItem('tahzeeb_settings');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.adminPassword === 'admin' || !parsed.adminPassword) {
          parsed.adminPassword = '76600';
        }
        return parsed;
      }
    } catch (e) {
      console.error(e);
    }
    return {
      restaurantName: 'Tahzeeb Bakers',
      logoUrl: '',
      phonePrimary: '+92 (51) 111-111-824',
      phoneSecondary: '+92 (300) 8521978',
      email: 'info@tahzeebbakery.com',
      address: 'Plot 12-A, F-7 Markaz, Main Jinnah Super, Islamabad, Pakistan',
      openingHours: '8:00 AM - 12:00 Midnight (Open All 7 Days)',
      facebookUrl: 'https://facebook.com',
      instagramUrl: 'https://instagram.com',
      whatsappNumber: '+923008521978',
      youtubeUrl: 'https://youtube.com',
      googleMapsLink: 'https://maps.google.com/?q=Tahzeeb+Bakers+Islamabad',
      currencySymbol: 'Rs.',
      deliveryFee: 200,
      freeDeliveryLimit: 3500,
      estimatedDeliveryTime: '30 - 45 Mins',
      deliveryAreas: ['F-6, F-7, F-8, F-10, F-11', 'G-6, G-7, G-8, G-9, G-10, G-11', 'E-7, E-11, Blue Area', 'Bahria Town & DHA (Special Delivery)'],
      taxPercent: 0,
      homepageBannerTitle: 'Royal Belgian Chocolate Cakes & Gourmet Savories',
      homepageBannerSubtitle: 'Crafted with passion since 1948. Order hot & fresh to your doorstep in Islamabad & Rawalpindi.',
      homepageBannerImage: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1600&q=80',
      adminName: 'Tahzeeb Manager',
      adminUsername: 'admin',
      adminEmail: 'admin@tahzeeb.com',
      adminPassword: '76600',
      twoFactorEnabled: false,
      banners: [
        {
          id: 'b1',
          title: 'Special Celebration Cakes 20% Off',
          subtitle: 'Use code TAHZEEBVIP on checkout',
          imageUrl: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=1200&q=80',
          active: true,
          tagline: 'Limited Time Offer'
        },
        {
          id: 'b2',
          title: 'Stone Oven Gourmet Pizzas',
          subtitle: 'Freshly baked with extra mozzarella & spicy chicken tikka',
          imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80',
          active: true,
          tagline: 'Hot & Fresh'
        }
      ],
      reviews: [
        {
          id: 'r1',
          customerName: 'Ayesha Khan',
          rating: 5,
          comment: 'The Belgian Chocolate Cake was absolutely heavenly! Super soft, rich, and delivered right on time for my birthday.',
          date: 'Yesterday',
          approved: true,
          dishName: 'Royal Belgian Chocolate Cake'
        },
        {
          id: 'r2',
          customerName: 'Bilal Chaudhry',
          rating: 5,
          comment: 'Best Pizza and Chicken Patties in Islamabad. Tahzeeb quality has been consistent for years!',
          date: '3 days ago',
          approved: true,
          dishName: 'Tahzeeb Special Supreme Pizza'
        }
      ],
      specialOffers: SPECIAL_OFFERS
    };
  });

  const updateSiteSettings = (newSettings: Partial<SiteSettings>) => {
    setSiteSettings((prev) => {
      const updated = { ...prev, ...newSettings };
      try {
        localStorage.setItem('tahzeeb_settings', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
  };

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('tahzeeb_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const addToCart = (
    item: MenuItem,
    quantity = 1,
    selectedOption?: MenuItemOption,
    customNotes?: string
  ) => {
    const optionKey = selectedOption ? selectedOption.label : 'standard';
    const cartItemId = `${item.id}-${optionKey}`;
    const unitPrice = item.price + (selectedOption ? selectedOption.priceModifier : 0);

    setCart((prev) => {
      const existingIndex = prev.findIndex((ci) => ci.id === cartItemId);
      if (existingIndex > -1) {
        const updated = [...prev];
        const currentItem = updated[existingIndex];
        updated[existingIndex] = {
          ...currentItem,
          quantity: currentItem.quantity + quantity,
          customNotes: customNotes || currentItem.customNotes,
        };
        return updated;
      } else {
        return [
          ...prev,
          {
            id: cartItemId,
            item,
            quantity,
            selectedOption,
            customNotes,
            unitPrice,
          },
        ];
      }
    });

    const optText = selectedOption ? ` (${selectedOption.label})` : '';
    showToast(`Added "${item.name}${optText}" to cart!`);
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((i) => i.id !== cartItemId));
    showToast('Item removed from cart.', 'info');
  };

  const updateQuantity = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.id === cartItemId ? { ...i, quantity: newQty } : i))
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
    showToast('Cart cleared', 'info');
  };

  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  // Delivery fee logic: Configurable site delivery fee (default 200) added to orders, free if subtotal >= freeDeliveryLimit (default 3500)
  const baseDeliveryFee = siteSettings.deliveryFee !== undefined ? siteSettings.deliveryFee : 200;
  const freeLimit = siteSettings.freeDeliveryLimit !== undefined ? siteSettings.freeDeliveryLimit : 3500;
  const deliveryFee = subtotal === 0 ? 0 : (freeLimit > 0 && subtotal >= freeLimit ? 0 : baseDeliveryFee);

  // Coupon calculations
  const activeSpecialOffers = siteSettings.specialOffers || SPECIAL_OFFERS;
  const matchedOffer = activeSpecialOffers.find(
    (o) => o.code.toUpperCase() === (appliedCoupon || '').toUpperCase()
  );

  let discountAmount = 0;
  if (matchedOffer) {
    if (matchedOffer.originalPrice > matchedOffer.offerPrice) {
      discountAmount = Math.max(0, matchedOffer.originalPrice - matchedOffer.offerPrice);
    } else {
      discountAmount = Math.round(subtotal * 0.15); // 15% fallback discount
    }
  } else if (appliedCoupon === 'TAHZEEB20') {
    discountAmount = Math.round(subtotal * 0.2);
  } else if (appliedCoupon === 'FAMILYFEAST') {
    discountAmount = Math.min(1160, Math.round(subtotal * 0.22));
  } else if (appliedCoupon === 'BURGERCOMBO') {
    discountAmount = Math.min(630, Math.round(subtotal * 0.2));
  }

  const taxAmount = Math.round((Math.max(0, subtotal - discountAmount) * (siteSettings.taxPercent || 0)) / 100);

  const totalAmount = Math.max(0, subtotal - discountAmount + deliveryFee + taxAmount);

  const applyCoupon = (code: string) => {
    const formatted = code.trim().toUpperCase();
    const availableOffers = siteSettings.specialOffers || SPECIAL_OFFERS;
    const isMatched = availableOffers.some((o) => o.code.toUpperCase() === formatted);

    if (isMatched || formatted === 'TAHZEEB20' || formatted === 'FAMILYFEAST' || formatted === 'BURGERCOMBO') {
      setAppliedCoupon(formatted);
      showToast(`Coupon "${formatted}" applied successfully!`, 'success');
      return { success: true, message: 'Coupon applied successfully!' };
    } else {
      showToast('Invalid promo code. Please check active deals.', 'error');
      return { success: false, message: 'Invalid promo code' };
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast('Coupon removed.', 'info');
  };

  const addReview = (newReview: { customerName: string; rating: number; comment: string; dishName?: string }) => {
    const reviewObj = {
      id: `rev-${Date.now()}`,
      customerName: newReview.customerName || 'Valued Guest',
      rating: newReview.rating || 5,
      comment: newReview.comment,
      date: 'Just now',
      approved: true,
      dishName: newReview.dishName || 'Tahzeeb Specialty',
    };

    updateSiteSettings({
      reviews: [reviewObj, ...(siteSettings.reviews || [])],
    });
    showToast('Thank you! Your review has been published.', 'success');
  };

  const scrollToSection = (sectionId: string) => {
    if (activeView !== 'home') {
      setActiveView('home');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItemsCount,
        subtotal,
        deliveryFee,
        appliedCoupon,
        discountAmount,
        totalAmount,
        applyCoupon,
        removeCoupon,
        favorites,
        toggleFavorite,
        isFavorite,
        trackingQuery,
        setTrackingQuery,
        addReview,
        siteSettings,
        updateSiteSettings,
        isCartOpen,
        setIsCartOpen,
        quickViewItem,
        setQuickViewItem,
        activeView,
        setActiveView,
        toasts,
        showToast,
        scrollToSection,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
};
