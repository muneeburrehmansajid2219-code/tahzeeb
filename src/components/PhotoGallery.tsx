import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/siteData';
import { GalleryItem } from '../types';
import { Camera, X, Maximize2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const PhotoGallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxImage, setLightboxImage] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Bakery', 'Savories', 'Interior', 'Events'];

  const filteredItems = GALLERY_ITEMS.filter(
    (item) => selectedCategory === 'All' || item.category === selectedCategory
  );

  return (
    <section id="gallery" className="py-24 relative overflow-hidden bg-[#041c16]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0b3329] border border-[#D4AF37]/30">
            <Camera className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Visual Delights</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white">
            Photo <span className="gold-gradient-text">Gallery</span>
          </h2>

          <p className="text-sm sm:text-base text-emerald-100/70">
            Immerse yourself in the art of artisanal baking, luxury cake sculpting, and our ambient dining spaces.
          </p>
        </div>

        {/* Category Pills */}
        <div className="mt-8 flex items-center justify-center gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all border ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-[#041c16] border-[#D4AF37] font-bold shadow-lg scale-105'
                  : 'bg-[#0b3329]/60 text-emerald-100/80 border-[#D4AF37]/20 hover:border-[#D4AF37]/50 hover:text-[#D4AF37]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setLightboxImage(item)}
                className="group relative rounded-3xl overflow-hidden cursor-pointer border border-[#D4AF37]/25 aspect-[4/3] glass-card"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#041c16]/90 via-[#041c16]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end">
                  <span className="text-[10px] text-[#D4AF37] uppercase font-bold tracking-wider">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-white mt-1">
                    {item.title}
                  </h3>
                  <div className="mt-3 flex items-center gap-1.5 text-xs text-[#D4AF37] font-semibold">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Click to view photo</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative max-w-4xl w-full bg-[#082d24] border border-[#D4AF37]/40 rounded-3xl overflow-hidden shadow-2xl p-4 sm:p-6"
            >
              <button
                onClick={() => setLightboxImage(null)}
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-[#041c16] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#041c16] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-[#D4AF37]/30">
                <img
                  src={lightboxImage.image}
                  alt={lightboxImage.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="mt-4 flex items-center justify-between text-white">
                <div>
                  <span className="text-xs text-[#D4AF37] uppercase font-bold tracking-wider">
                    {lightboxImage.category}
                  </span>
                  <h3 className="font-serif text-xl font-bold">{lightboxImage.title}</h3>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
