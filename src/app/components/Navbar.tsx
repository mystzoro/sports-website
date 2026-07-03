'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, X, Plus, Minus, Trash2, Menu } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { cart, updateQuantity, removeFromCart, isCartOpen, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Close drawers on path change
  useEffect(() => {
    setIsCartOpen(false);
    setIsMobileMenuOpen(false);
  }, [pathname, setIsCartOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-in-out ${
          scrolled
            ? 'glass py-4 translate-y-0 opacity-100 shadow-[0_10px_30px_rgba(0,0,0,0.8)] border-b border-white/5'
            : 'bg-transparent py-7'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Left: Branding */}
          <Link href="/" className="flex items-center space-x-2 group">
            <span className="font-sans font-black text-xl tracking-tighter text-white transition-colors duration-300 group-hover:text-[#FF6B00]">
              SHOE <span className="text-[#FF6B00] group-hover:text-white transition-colors duration-300">WORLD</span>
            </span>
            <span className="w-1.5 h-1.5 bg-[#FF6B00] rounded-full animate-pulse" />
          </Link>

          {/* Center: Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8 text-xs font-semibold uppercase tracking-widest text-white/60">
            {[
              { label: 'Home', path: '/' },
              { label: 'Collections', path: '/collections' },
              { label: 'Technology', path: '/technology' },
              { label: 'About', path: '/about' },
              { label: 'Contact', path: '/contact' }
            ].map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.label}
                  href={link.path}
                  className={`relative py-2 transition-colors duration-300 hover:text-white ${
                    isActive ? 'text-white font-bold' : ''
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-[#FF6B00]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Actions (Shopping Bag Icon & Shop CTA) */}
          <div className="flex items-center space-x-4 sm:space-x-6">
            {/* Bag Icon Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-white/80 hover:text-white transition-colors hover:scale-105 active:scale-95 focus:outline-none"
              aria-label="Open Cart Bag"
            >
              <ShoppingBag className="w-5 h-5" />
              <AnimatePresence>
                {totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1.5 -right-1.5 bg-[#FF6B00] text-white text-[9px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#050505] shadow-[0_0_8px_rgba(255,107,0,0.5)]"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Mobile Menu Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-2 text-white/80 hover:text-white transition-colors hover:scale-105 active:scale-95 focus:outline-none"
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link
              href="/collections"
              className="hidden sm:inline-block px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest border border-[#FF6B00] text-[#FF6B00] bg-transparent transition-all duration-300 ease-out hover:bg-[#FF6B00] hover:text-white hover:scale-105 hover:shadow-[0_0_20px_rgba(255,107,0,0.4)] active:scale-95"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </header>

      {/* Shopping Bag Slide-out Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop Blur Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black z-50 backdrop-blur-sm"
            />

            {/* Cart Drawer Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3, ease: 'easeInOut' }}
              className="fixed right-0 top-0 h-screen w-full max-w-[420px] bg-[#0A0A0C]/95 border-l border-white/5 z-50 p-6 flex flex-col justify-between shadow-[[-15px_0_40px_rgba(0,0,0,0.8)]]"
            >
              {/* Drawer Header */}
              <div className="flex justify-between items-center pb-4 border-b border-white/5">
                <div className="flex items-center space-x-2">
                  <ShoppingBag className="w-5 h-5 text-[#FF6B00]" />
                  <h2 className="text-sm font-black uppercase tracking-widest text-white">
                    Shopping Bag
                  </h2>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1 hover:bg-white/5 rounded-full text-white/50 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto space-y-4 pr-1 my-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <ShoppingBag className="w-12 h-12 text-white/10" />
                    <p className="text-xs uppercase tracking-widest text-white/40">
                      Your shopping bag is empty.
                    </p>
                    <Link
                      href="/collections"
                      onClick={() => setIsCartOpen(false)}
                      className="px-6 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-[10px] uppercase font-bold tracking-widest text-white transition-colors"
                    >
                      Shop Collection
                    </Link>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.id}
                      className="glass p-3 rounded-xl border border-white/5 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center space-x-3">
                        {/* Product Image */}
                        <div className="w-16 h-16 rounded-lg bg-white/5 overflow-hidden flex items-center justify-center flex-shrink-0 border border-white/5">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-contain hover:scale-105 transition-transform"
                          />
                        </div>

                        {/* Product Info */}
                        <div className="space-y-1">
                          <h3 className="text-xs font-black text-white uppercase tracking-wider leading-tight">
                            {item.name}
                          </h3>
                          <p className="text-[10px] uppercase text-[#FF6B00] font-bold">
                            Color: {item.color} | Size: {item.size}
                          </p>
                          <p className="text-[10px] font-mono text-white/55">
                            ${item.price.toFixed(2)}
                          </p>
                        </div>
                      </div>

                      {/* Quantity & Delete Actions */}
                      <div className="flex flex-col items-end justify-between space-y-2 h-16">
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-white/30 hover:text-[#FF6B00] transition-colors p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>

                        <div className="flex items-center space-x-2 bg-white/5 border border-white/10 px-2 py-0.5 rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="text-white/60 hover:text-white p-0.5"
                          >
                            <Minus className="w-2.5 h-2.5" />
                          </button>
                          <span className="text-[10px] font-mono font-bold text-white px-1">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="text-white/60 hover:text-white p-0.5"
                          >
                            <Plus className="w-2.5 h-2.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Drawer Footer */}
              {cart.length > 0 && (
                <div className="pt-4 border-t border-white/5 space-y-4">
                  <div className="flex justify-between items-baseline text-xs uppercase tracking-widest font-mono text-white/50">
                    <span>Subtotal</span>
                    <span className="text-sm font-bold text-white">${subtotal.toFixed(2)}</span>
                  </div>

                  <button
                    onClick={() => {
                      alert('Checkout processing is not integrated in this mock demonstration.');
                    }}
                    className="w-full py-3.5 bg-[#FF6B00] text-white text-xs font-black uppercase tracking-widest rounded-xl hover:bg-[#ff7b1c] hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 hover:shadow-[0_10px_25px_rgba(255,107,0,0.3)] flex items-center justify-center space-x-2"
                  >
                    <span>Proceed to Checkout</span>
                  </button>

                  <p className="text-[9px] text-white/30 text-center uppercase tracking-widest font-mono leading-normal">
                    Taxes, duties, & shipping calculated at checkout.
                  </p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Slide-out Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop Blur Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-50 backdrop-blur-sm md:hidden"
            />

            {/* Mobile Menu Drawer Panel */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3, ease: 'easeInOut' }}
              className="fixed left-0 top-0 h-screen w-[280px] sm:w-[320px] bg-[#0A0A0C]/95 border-r border-white/5 z-50 p-6 flex flex-col justify-between shadow-[[15px_0_40px_rgba(0,0,0,0.8)]] md:hidden"
            >
              <div className="space-y-8">
                {/* Header */}
                <div className="flex justify-between items-center pb-4 border-b border-white/5">
                  <span className="font-sans font-black text-sm tracking-tighter text-white">
                    SHOE <span className="text-[#FF6B00]">WORLD</span>
                  </span>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1 hover:bg-white/5 rounded-full text-white/50 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Mobile Links */}
                <nav className="flex flex-col space-y-6 text-xs font-bold uppercase tracking-widest">
                  {[
                    { label: 'Home', path: '/' },
                    { label: 'Collections', path: '/collections' },
                    { label: 'Technology', path: '/technology' },
                    { label: 'About', path: '/about' },
                    { label: 'Contact', path: '/contact' }
                  ].map((link) => {
                    const isActive = pathname === link.path;
                    return (
                      <Link
                        key={link.label}
                        href={link.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`py-2 border-b border-white/[0.02] flex items-center justify-between transition-colors duration-300 hover:text-[#FF6B00] ${
                          isActive ? 'text-white font-extrabold border-l-2 border-l-[#FF6B00] pl-3' : 'text-white/60'
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive && <span className="w-1.5 h-1.5 bg-[#FF6B00] rounded-full" />}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              {/* Mobile Drawer Footer */}
              <div className="pt-6 border-t border-white/5 text-[9px] text-white/30 uppercase tracking-widest font-mono text-center space-y-1">
                <p>© 2026 Shoe World.</p>
                <p>Designed for the Future.</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
