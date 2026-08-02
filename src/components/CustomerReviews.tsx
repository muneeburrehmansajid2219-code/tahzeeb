import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { REVIEWS as DEFAULT_REVIEWS } from '../data/siteData';
import { Star, Quote, CheckCircle2, Send, MessageSquarePlus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const CustomerReviews: React.FC = () => {
  const { siteSettings, addReview, showToast } = useCart();
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [formName, setFormName] = useState('');
  const [formDish, setFormDish] = useState('');
  const [formRating, setFormRating] = useState(5);
  const [formComment, setFormComment] = useState('');
  const [hoverRating, setHoverRating] = useState(0);

  // Combine default preset reviews with user-submitted reviews from siteSettings
  const siteReviews = siteSettings.reviews || [];
  const allReviews = [
    ...siteReviews.map((sr) => ({
      id: sr.id,
      customerName: sr.customerName,
      location: 'Islamabad, PK',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      rating: sr.rating,
      review: sr.comment,
      date: sr.date,
      verifiedBuyer: true,
      dishName: sr.dishName,
    })),
    ...DEFAULT_REVIEWS,
  ];

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formComment.trim()) {
      showToast('Please enter your name and review comments', 'error');
      return;
    }

    addReview({
      customerName: formName.trim(),
      rating: formRating,
      comment: formComment.trim(),
      dishName: formDish.trim() || 'Tahzeeb Bakery Special',
    });

    setFormName('');
    setFormDish('');
    setFormComment('');
    setFormRating(5);
    setShowReviewForm(false);
  };

  return (
    <section id="reviews" className="py-24 relative overflow-hidden bg-gradient-to-b from-[#041c16] via-[#082e25] to-[#041c16]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0b3329] border border-[#D4AF37]/30">
            <Quote className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Loved By Thousands</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white">
            What Our <span className="gold-gradient-text">Guests Say</span>
          </h2>

          <p className="text-sm sm:text-base text-emerald-100/70">
            Read authentic customer feedback or write your own review to share your dining experience.
          </p>

          <button
            onClick={() => setShowReviewForm(!showReviewForm)}
            className="inline-flex items-center gap-2 btn-gold px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg hover:scale-105 transition-transform"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>{showReviewForm ? 'Close Review Form' : 'Write a Review'}</span>
          </button>
        </div>

        {/* Write a Review Modal / Form Box */}
        <AnimatePresence>
          {showReviewForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-8 max-w-2xl mx-auto glass-card p-6 sm:p-8 rounded-3xl border border-[#D4AF37]/40 shadow-2xl overflow-hidden"
            >
              <h3 className="font-serif font-bold text-xl text-white mb-4">
                Share Your Experience with Tahzeeb
              </h3>

              <form onSubmit={handleSubmitReview} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-[#D4AF37] uppercase block mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="e.g. Sana Malik"
                      className="w-full bg-[#041c16] border border-[#D4AF37]/30 rounded-xl p-3 text-xs text-white placeholder-emerald-100/40 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#D4AF37] uppercase block mb-1">Dish / Item Ordered</label>
                    <input
                      type="text"
                      value={formDish}
                      onChange={(e) => setFormDish(e.target.value)}
                      placeholder="e.g. Belgian Fudge Cake, Supreme Pizza..."
                      className="w-full bg-[#041c16] border border-[#D4AF37]/30 rounded-xl p-3 text-xs text-white placeholder-emerald-100/40 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                {/* Interactive Star Selector */}
                <div>
                  <label className="text-xs font-bold text-[#D4AF37] uppercase block mb-1">Star Rating *</label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setFormRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="p-1 focus:outline-none"
                      >
                        <Star
                          className={`w-6 h-6 transition-colors ${
                            star <= (hoverRating || formRating)
                              ? 'fill-[#D4AF37] text-[#D4AF37]'
                              : 'text-emerald-100/30'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs text-[#D4AF37] font-bold ml-2">{formRating} / 5 Stars</span>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#D4AF37] uppercase block mb-1">Your Review *</label>
                  <textarea
                    required
                    rows={3}
                    value={formComment}
                    onChange={(e) => setFormComment(e.target.value)}
                    placeholder="Tell us about the taste, delivery speed, and overall service..."
                    className="w-full bg-[#041c16] border border-[#D4AF37]/30 rounded-xl p-3 text-xs text-white placeholder-emerald-100/40 focus:outline-none focus:border-[#D4AF37] resize-none"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowReviewForm(false)}
                    className="px-5 py-2.5 rounded-full text-xs text-emerald-100/70 border border-white/10 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-gold px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Review</span>
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reviews Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
          {allReviews.map((rev, idx) => (
            <motion.div
              key={rev.id || idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-8 rounded-3xl border border-[#D4AF37]/25 shadow-2xl relative flex flex-col justify-between space-y-6"
            >
              {/* Top Row: Customer Info & Rating */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#D4AF37]/40 shrink-0 bg-[#0b3329] flex items-center justify-center text-[#D4AF37] font-serif text-xl font-bold">
                    {rev.customerName ? rev.customerName[0].toUpperCase() : 'T'}
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-white text-lg flex items-center gap-2">
                      <span>{rev.customerName}</span>
                      {rev.verifiedBuyer && (
                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" title="Verified Customer" />
                      )}
                    </h3>
                    <p className="text-xs text-emerald-100/60">{rev.location}</p>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 bg-[#041c16]/80 px-3 py-1.5 rounded-full border border-[#D4AF37]/30">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                  ))}
                </div>
              </div>

              {/* Review Text */}
              <p className="text-sm text-emerald-100/85 leading-relaxed font-serif italic">
                "{rev.review}"
              </p>

              {/* Footer */}
              <div className="pt-4 border-t border-[#D4AF37]/15 flex items-center justify-between text-xs text-emerald-100/60">
                {rev.dishName && (
                  <span className="text-[#D4AF37] font-semibold">
                    Ordered: {rev.dishName}
                  </span>
                )}
                <span>{rev.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
