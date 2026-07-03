'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 4000);
    }, 1500);
  };

  return (
    <div className="bg-[#050505] min-h-screen text-white pt-32 pb-24 font-sans">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
        
        {/* Page Header */}
        <div className="space-y-4 max-w-2xl">
          <span className="text-[10px] tracking-[0.3em] text-[#FF6B00] uppercase font-black font-mono">
            Get In Touch
          </span>
          <h1 className="text-5xl md:text-7xl font-sans font-black tracking-tight text-white uppercase leading-none">
            CONTACT US
          </h1>
          <p className="text-sm text-white/50 leading-relaxed tracking-wide">
            Have questions about customized sizing, bulk athletic orders, or visiting our boutique in Uttarakhand? Reach out to our Pithoragarh team today.
          </p>
        </div>

        {/* Contact Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-6">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-7">
            <div className="glass p-6 md:p-8 rounded-3xl border border-white/5 relative overflow-hidden">
              <span className="text-[9px] font-mono tracking-widest text-[#FF6B00] uppercase font-bold block mb-6">
                Send a Message
              </span>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="text-[10px] uppercase font-mono tracking-widest text-white/50 block mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 bg-white/[0.02] border border-white/10 rounded-xl focus:border-[#FF6B00] focus:outline-none text-sm transition-colors text-white"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-mono tracking-widest text-white/50 block mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 bg-white/[0.02] border border-white/10 rounded-xl focus:border-[#FF6B00] focus:outline-none text-sm transition-colors text-white"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-mono tracking-widest text-white/50 block mb-2">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Describe how we can help you..."
                    className="w-full px-4 py-3 bg-white/[0.02] border border-white/10 rounded-xl focus:border-[#FF6B00] focus:outline-none text-sm transition-colors text-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 bg-white text-black hover:bg-[#FF6B00] hover:text-white font-black text-xs uppercase tracking-widest rounded-xl transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center space-x-2"
                >
                  {submitting ? (
                    <span className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>

              {/* Success Notification overlay */}
              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-[#0A0A0C]/95 flex flex-col items-center justify-center text-center p-6 z-10"
                  >
                    <div className="w-12 h-12 bg-[#FF6B00]/10 border border-[#FF6B00]/30 rounded-full flex items-center justify-center text-[#FF6B00] mb-4">
                      <Check className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-black uppercase tracking-wider text-white">
                      Message Dispatched
                    </h3>
                    <p className="text-xs text-white/50 max-w-xs mt-2 leading-relaxed font-sans">
                      Our Pithoragarh boutique team has received your transmission and will reply within 24 hours. Thank you!
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Contact Details Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Store Details Card */}
            <div className="glass p-6 md:p-8 rounded-3xl border border-white/5 space-y-6 relative overflow-hidden">
              <span className="text-[9px] font-mono tracking-widest text-[#FF6B00] uppercase font-bold block">
                Boutique Metadata
              </span>

              <div className="space-y-4 text-xs font-mono tracking-wider">
                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-white/5 text-[#FF6B00] border border-white/10 rounded-lg">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-white/40 uppercase text-[9px]">E-Commerce Inquiries</p>
                    <p className="text-white font-bold">support@shoeworld.com</p>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-white/5 text-[#FF6B00] border border-white/10 rounded-lg">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-white/40 uppercase text-[9px]">Store Telephone Line</p>
                    <p className="text-white font-bold">+91 5964 225100</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-white/5 text-[#FF6B00] border border-white/10 rounded-lg">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-white/40 uppercase text-[9px]">Flagship Address</p>
                    <p className="text-white font-bold leading-normal">
                      Shoe World, Mall Road,<br />
                      Near Cinema Hall, Pithoragarh,<br />
                      Uttarakhand, India - 262501
                    </p>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-white/5 text-[#FF6B00] border border-white/10 rounded-lg">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-white/40 uppercase text-[9px]">Shop Hours</p>
                    <p className="text-white font-bold">10:00 AM - 8:30 PM (Daily)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Support Guarantee Info Card */}
            <div className="glass p-6 md:p-8 rounded-3xl border border-white/5 bg-[#FF6B00]/[0.01]">
              <h3 className="text-xs font-black uppercase text-[#FF6B00] tracking-widest font-mono mb-2">
                Himalayan Service Pledge
              </h3>
              <p className="text-xs text-white/50 leading-relaxed font-sans">
                Every traveler and runner that enters our Pithoragarh shop receives personalized focus. We promise absolute satisfaction with custom shoe selections and are glad to coordinate returns or sizing re-orders directly via email or call.
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
