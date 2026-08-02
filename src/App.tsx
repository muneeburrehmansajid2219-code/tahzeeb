/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CartProvider, useCart } from './context/CartContext';
import { MenuProvider } from './context/MenuContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PopularMenu } from './components/PopularMenu';
import { SpecialOffers } from './components/SpecialOffers';
import { WhyChooseUs } from './components/WhyChooseUs';
import { CustomerReviews } from './components/CustomerReviews';
import { PhotoGallery } from './components/PhotoGallery';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { CheckoutPage } from './components/CheckoutPage';
import { AdminPanel } from './components/AdminPanel';
import { ToastContainer } from './components/Toast';

const MainContent: React.FC = () => {
  const { activeView } = useCart();

  return (
    <div className="min-h-screen bg-[#041c16] text-[#FBF9F5] font-sans selection:bg-[#D4AF37] selection:text-[#041c16]">
      <Navbar />
      <ToastContainer />
      <CartDrawer />
      <QuickViewModal />

      {activeView === 'checkout' ? (
        <CheckoutPage />
      ) : activeView === 'admin' ? (
        <AdminPanel />
      ) : (
        <main>
          <Hero />
          <PopularMenu />
          <SpecialOffers />
          <WhyChooseUs />
          <CustomerReviews />
          <PhotoGallery />
          <ContactSection />
        </main>
      )}

      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <MenuProvider>
      <CartProvider>
        <MainContent />
      </CartProvider>
    </MenuProvider>
  );
}
