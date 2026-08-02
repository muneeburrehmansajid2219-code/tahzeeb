import React, { useState } from 'react';
import { CONTACT_INFO } from '../data/siteData';
import { useCart } from '../context/CartContext';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

export const ContactSection: React.FC = () => {
  const { showToast, siteSettings } = useCart();
  const [selectedLocation, setSelectedLocation] = useState(0);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      showToast('Please enter your name and phone number', 'error');
      return;
    }
    setFormSubmitted(true);
    showToast('Message sent! Our customer experience team will call you back shortly.', 'success');
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-gradient-to-b from-[#041c16] via-[#082e25] to-[#041c16]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0b3329] border border-[#D4AF37]/30">
            <MessageSquare className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Get In Touch</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white">
            Visit Us or <span className="gold-gradient-text">Reach Out</span>
          </h2>

          <p className="text-sm sm:text-base text-emerald-100/70">
            Have questions about custom cake orders, catering, or branch reservations? We are here to serve you.
          </p>
        </div>

        {/* 2 Column Layout */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Info, Location Switcher & Maps Placeholder */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Quick Contact Cards & Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <a
                href={`tel:${siteSettings.phonePrimary.replace(/[^0-9+]/g, '')}`}
                className="glass-card p-4 rounded-2xl border border-[#D4AF37]/30 hover:border-[#D4AF37] transition-all flex items-center justify-center gap-2 group bg-[#0b3329]/80"
              >
                <Phone className="w-4 h-4 text-[#D4AF37] group-hover:scale-110 transition-transform" />
                <span className="font-bold text-xs text-white">Call Now</span>
              </a>

              <a
                href={`https://wa.me/${siteSettings.whatsappNumber || '923008521978'}?text=Hello%20Tahzeeb!%20I%20would%20like%20to%20place%20an%20order.`}
                target="_blank"
                rel="noreferrer"
                className="glass-card p-4 rounded-2xl border border-[#25D366]/40 hover:border-[#25D366] transition-all flex items-center justify-center gap-2 group bg-[#0b3329]/80"
              >
                <MessageSquare className="w-4 h-4 text-[#25D366] group-hover:scale-110 transition-transform" />
                <span className="font-bold text-xs text-white">WhatsApp Order</span>
              </a>

              <a
                href={siteSettings.googleMapsLink || 'https://maps.google.com/?q=Tahzeeb+Bakers+F-7+Markaz+Islamabad'}
                target="_blank"
                rel="noreferrer"
                className="glass-card p-4 rounded-2xl border border-[#D4AF37]/30 hover:border-[#D4AF37] transition-all flex items-center justify-center gap-2 group bg-[#0b3329]/80"
              >
                <MapPin className="w-4 h-4 text-[#D4AF37] group-hover:scale-110 transition-transform" />
                <span className="font-bold text-xs text-white">Get Directions</span>
              </a>
            </div>

            {/* Branch Locations Tab */}
            <div className="glass-card p-6 rounded-3xl border border-[#D4AF37]/20 space-y-4">
              <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-3">
                <h3 className="font-serif font-bold text-lg text-white">Our Flagship Branches</h3>
                <div className="flex items-center gap-1">
                  {CONTACT_INFO.locations.map((loc, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedLocation(idx)}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                        selectedLocation === idx
                          ? 'bg-[#D4AF37] text-[#041c16]'
                          : 'bg-[#0b3329] text-emerald-100/70 hover:text-[#D4AF37]'
                      }`}
                    >
                      {loc.city.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Location Info */}
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-white">{CONTACT_INFO.locations[selectedLocation].city}</h4>
                    <p className="text-xs text-emerald-100/80 mt-0.5">
                      {CONTACT_INFO.locations[selectedLocation].address}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <Clock className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <p className="text-xs text-emerald-100/80">
                    <strong className="text-white">Hours:</strong> {CONTACT_INFO.locations[selectedLocation].hours}
                  </p>
                </div>
              </div>

              {/* Google Maps Visualizer Frame */}
              <div className="relative rounded-2xl overflow-hidden border border-[#D4AF37]/30 h-52 bg-[#041c16]">
                <iframe
                  title="Tahzeeb Location Map"
                  src={
                    selectedLocation === 0
                      ? 'https://maps.google.com/maps?q=F-7%20Markaz%20Islamabad&t=&z=15&ie=UTF8&iwloc=&output=embed'
                      : 'https://maps.google.com/maps?q=Gulberg%20III%20Lahore&t=&z=15&ie=UTF8&iwloc=&output=embed'
                  }
                  className="w-full h-full border-0 filter contrast-125 saturate-50 invert-[0.85] hue-rotate-180"
                  loading="lazy"
                />
                <div className="absolute top-2 right-2 bg-[#041c16]/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-[#D4AF37] border border-[#D4AF37]/30">
                  📍 {CONTACT_INFO.locations[selectedLocation].city}
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Message Form */}
          <div className="lg:col-span-6">
            <div className="glass-card p-8 rounded-3xl border border-[#D4AF37]/30 shadow-2xl space-y-6">
              <div>
                <h3 className="font-serif text-2xl font-bold text-white">Send Us a Message</h3>
                <p className="text-xs text-emerald-100/70 mt-1">
                  Fill in your details below and our team will get back to you within 30 minutes.
                </p>
              </div>

              {formSubmitted ? (
                <div className="text-center py-10 space-y-3">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-serif text-xl font-bold text-white">Message Received!</h4>
                  <p className="text-xs text-emerald-100/80 max-w-sm mx-auto">
                    Thank you for contacting Tahzeeb. Our Islamabad customer lounge representative will contact you shortly.
                  </p>
                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({ name: '', phone: '', email: '', subject: 'General Inquiry', message: '' });
                    }}
                    className="btn-gold px-6 py-2 rounded-full text-xs font-bold uppercase mt-4"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-[#D4AF37] uppercase block mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Fatima Ali"
                        className="w-full bg-[#041c16]/80 border border-[#D4AF37]/30 rounded-xl p-3 text-xs text-white placeholder-emerald-100/40 focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-[#D4AF37] uppercase block mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. 0300 1234567"
                        className="w-full bg-[#041c16]/80 border border-[#D4AF37]/30 rounded-xl p-3 text-xs text-white placeholder-emerald-100/40 focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-[#D4AF37] uppercase block mb-1">Email Address</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. fatima@example.com"
                        className="w-full bg-[#041c16]/80 border border-[#D4AF37]/30 rounded-xl p-3 text-xs text-white placeholder-emerald-100/40 focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-[#D4AF37] uppercase block mb-1">Inquiry Type</label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full bg-[#041c16] border border-[#D4AF37]/30 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Custom Wedding Cake">Custom Wedding Cake</option>
                        <option value="Corporate Catering">Corporate Catering</option>
                        <option value="Branch Table Booking">Branch Table Booking</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#D4AF37] uppercase block mb-1">Your Message</label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share details regarding your custom cake design, date, or event inquiry..."
                      className="w-full bg-[#041c16]/80 border border-[#D4AF37]/30 rounded-xl p-3 text-xs text-white placeholder-emerald-100/40 focus:outline-none focus:border-[#D4AF37] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-gold py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message Now</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
