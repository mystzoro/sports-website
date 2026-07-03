'use client';

import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Star, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SHOES = [
  {
    id: 'stealth-fly',
    name: 'Stealth Fly',
    category: 'Road Running / Racing',
    price: 180.00,
    image: '/shoes/stealth-fly.png',
    color: 'Stealth Black',
    description: 'An ultra-lightweight flyknit racing shoe optimized for high-speed road marathons.',
    rating: '4.9',
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: 'volt-speed',
    name: 'Volt Speed',
    category: 'Court / Basketball',
    price: 210.00,
    image: '/shoes/volt-speed.png',
    color: 'Volt Neon',
    description: 'Designed for explosive launch and quick crossovers, featuring responsive Zoom compression.',
    rating: '4.8',
    sizes: ['8', '9', '10', '11', '12', '13']
  },
  {
    id: 'react-foam',
    name: 'React Foam Plus',
    category: 'Lifestyle / Training',
    price: 150.00,
    image: '/shoes/react-foam.png',
    color: 'Studio White',
    description: 'Supreme day-long cushioning comfort for gym trainers and daily lifestyle wear.',
    rating: '4.7',
    sizes: ['7', '8', '8.5', '9', '9.5', '10', '10.5', '11', '12']
  },
  {
    id: 'carbon-pro',
    name: 'Carbon Pro Trail',
    category: 'Alpine Trail / Hike',
    price: 250.00,
    image: '/shoes/carbon-pro.png',
    color: 'Slate / Orange',
    description: 'Built to withstand rough terrain with carbon flyplate protection and deep waffle mud grips.',
    rating: '4.9',
    sizes: ['8', '9', '10', '11', '12']
  },
  {
    id: 'apex-vapor',
    name: 'Apex Vapor',
    category: "Women's Road Running",
    price: 190.00,
    image: '/shoes/apex-vapor.png',
    color: 'Hyper Pink / Platinum',
    description: "Super-responsive women's road racer engineered with a lightweight nylon plate and zone-tuned foam.",
    rating: '4.9',
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: 'terra-zenith',
    name: 'Terra Zenith',
    category: "Women's Alpine Trail / Hiking",
    price: 220.00,
    image: '/shoes/terra-zenith.png',
    color: 'Sage / Lilac',
    description: "Rugged women's mountain trainer featuring dual-density grip rubber and weather-resistant upper.",
    rating: '4.8',
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: 'court-empress',
    name: 'Court Empress',
    category: "Women's Agility Tennis / Court",
    price: 165.00,
    image: '/shoes/court-empress.png',
    color: 'Mint Glow / White',
    description: "Designed for high-impact lateral agility and baseline stability, featuring lightweight Zoom compression.",
    rating: '4.7',
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: 'aero-strike',
    name: 'Aero Strike',
    category: 'Unisex Volleyball / Gym Court',
    price: 175.00,
    image: '/shoes/aero-strike.png',
    color: 'Crimson Red / Black',
    description: 'Explosive vertical cushion platform with wrap-around support cages for gym and court dominance.',
    rating: '4.8',
    sizes: ['7', '8', '9', '10', '11', '12', '13']
  },
  {
    id: 'luna-lux',
    name: 'Luna Lux',
    category: "Women's Premium Lifestyle",
    price: 140.00,
    image: '/shoes/luna-lux.png',
    color: 'Oatmeal / Rose Gold',
    description: 'Ultra-comfortable daily wear trainer with a platform lift, plush padded collar, and elegant clean styling.',
    rating: '4.6',
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: 'matrix-runner',
    name: 'Matrix Runner',
    category: 'Unisex CrossFit / Gym Trainer',
    price: 160.00,
    image: '/shoes/matrix-runner.png',
    color: 'Cyber Yellow / Dark Grey',
    description: 'Flat, stable heel platform with high-traction wrap side walls for heavy lifting and agility drills.',
    rating: '4.7',
    sizes: ['7', '8', '9', '10', '11', '12']
  }
];

export default function CollectionsContent() {
  const { addToCart } = useCart();
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [addedItem, setAddedItem] = useState<string | null>(null);

  const handleAdd = (shoe: typeof SHOES[0]) => {
    const size = selectedSizes[shoe.id];
    if (!size) {
      setErrors(prev => ({ ...prev, [shoe.id]: true }));
      return;
    }
    setErrors(prev => ({ ...prev, [shoe.id]: false }));
    
    addToCart({
      id: `${shoe.id}-${size}`,
      name: shoe.name,
      color: shoe.color,
      size: size,
      price: shoe.price,
      image: shoe.image
    });

    setAddedItem(shoe.name);
    setTimeout(() => {
      setAddedItem(null);
    }, 3000);
  };

  const handleSizeSelect = (shoeId: string, size: string) => {
    setSelectedSizes(prev => ({ ...prev, [shoeId]: size }));
    setErrors(prev => ({ ...prev, [shoeId]: false }));
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16 pb-24">
      
      {/* Page Header */}
      <div className="space-y-4 max-w-2xl">
        <span className="text-[10px] tracking-[0.3em] text-[#FF6B00] uppercase font-black font-mono">
          Shoe World Catalog
        </span>
        <h1 className="text-5xl md:text-7xl font-sans font-black tracking-tight text-white uppercase leading-none">
          THE CATALOG
        </h1>
        <p className="text-sm text-white/50 leading-relaxed tracking-wide">
          Discover elite performance footwear tailored for every terrain, court, and speed profile. Engineered with Pithoragarh lab precision and crafted to elevate your limits.
        </p>
      </div>

      {/* Dynamic Add Success Message */}
      <AnimatePresence>
        {addedItem && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="glass p-4 rounded-xl border border-[#FF6B00]/40 text-xs font-mono uppercase tracking-widest text-[#FF6B00] text-center"
          >
            🎉 Successfully added {addedItem} to your bag!
          </motion.div>
        )}
      </AnimatePresence>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {SHOES.map((shoe) => (
          <motion.div
            key={shoe.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl border border-white/5 p-6 md:p-8 flex flex-col justify-between hover:border-white/10 hover:shadow-[0_15px_40px_rgba(0,0,0,0.8)] transition-all duration-500 relative group"
          >
            {/* Product Badge Header */}
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-[9px] font-mono tracking-widest text-white/40 uppercase block mb-1">
                  {shoe.category}
                </span>
                <h2 className="text-2xl font-black uppercase text-white tracking-tight">
                  {shoe.name}
                </h2>
              </div>
              <div className="text-right">
                <span className="text-lg font-mono font-bold text-white block">
                  ${shoe.price.toFixed(2)}
                </span>
                <span className="text-[10px] text-white/45 flex items-center justify-end font-mono">
                  <Star className="w-3.5 h-3.5 text-[#FF6B00] fill-[#FF6B00] mr-1" />
                  {shoe.rating}
                </span>
              </div>
            </div>

            {/* Product Image Window */}
            <div className="h-64 md:h-72 w-full rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-center overflow-hidden relative mb-6">
              <img
                src={shoe.image}
                alt={shoe.name}
                className="w-[85%] h-[85%] object-contain group-hover:scale-105 transition-transform duration-500 select-none pointer-events-none"
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,107,0,0.03)_0%,transparent_70%)] pointer-events-none" />
            </div>

            {/* Description */}
            <p className="text-xs text-white/60 leading-relaxed font-sans mb-6">
              {shoe.description}
            </p>

            {/* Selector & Action Area */}
            <div className="space-y-4">
              {/* Sizing options */}
              <div className="space-y-2">
                <div className="flex justify-between text-[9px] font-mono uppercase tracking-widest text-white/45">
                  <span>Select US Men&apos;s Size</span>
                  {selectedSizes[shoe.id] && (
                    <span className="text-[#FF6B00] font-bold">Selected: US {selectedSizes[shoe.id]}</span>
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {shoe.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => handleSizeSelect(shoe.id, size)}
                      className={`text-[10px] font-mono w-10 py-2 rounded border transition-all ${
                        selectedSizes[shoe.id] === size
                          ? 'border-[#FF6B00] bg-[#FF6B00]/10 text-white font-bold'
                          : 'border-white/5 text-white/50 bg-white/[0.02] hover:border-white/20'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                {errors[shoe.id] && (
                  <p className="text-[10px] text-[#FF6B00] font-mono uppercase tracking-wider">
                    ⚠️ Please select a size first.
                  </p>
                )}
              </div>

              {/* Add to Cart CTA */}
              <button
                onClick={() => handleAdd(shoe)}
                className="w-full py-3.5 bg-white text-black font-black text-xs uppercase tracking-widest rounded-xl hover:bg-[#FF6B00] hover:text-white hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 hover:shadow-[0_10px_25px_rgba(255,107,0,0.3)] flex items-center justify-center space-x-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Bag</span>
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Guarantees Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-12 border-t border-white/5 text-white/50 text-[10px] tracking-widest uppercase font-mono">
        <div className="flex items-center space-x-3 p-4 glass rounded-xl border border-white/5">
          <Truck className="w-5 h-5 text-[#FF6B00]" />
          <span>Free Express Shipping</span>
        </div>
        <div className="flex items-center space-x-3 p-4 glass rounded-xl border border-white/5">
          <RotateCcw className="w-5 h-5 text-[#FF6B00]" />
          <span>30-Day Wear Guarantee</span>
        </div>
        <div className="flex items-center space-x-3 p-4 glass rounded-xl border border-white/5">
          <ShieldCheck className="w-5 h-5 text-[#FF6B00]" />
          <span>Bespoke Himalayan Service</span>
        </div>
      </div>
    </div>
  );
}
