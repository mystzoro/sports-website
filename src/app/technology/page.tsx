'use client';

import { motion } from 'framer-motion';
import { Layers, Cpu, Compass, Award, Shield } from 'lucide-react';

const TECHS = [
  {
    id: 'cushion',
    icon: Layers,
    title: 'Dual-Density React Foam',
    description: 'A revolutionary micro-cell foam formulation that delivers 13% more energy return than standard EVA midsoles, maintaining structural memory and density over 500+ kilometers of wear.',
    specs: [
      { label: 'Energy Return Ratio', val: '88%' },
      { label: 'Lifespan Rating', val: '600km' },
      { label: 'Material Composition', val: 'Synthesized Block Copolymer' }
    ]
  },
  {
    id: 'air',
    icon: Cpu,
    title: 'Pressurized Zoom Air Columns',
    description: 'Encased tensile fibers within pressurized air compartments deflect on landing and snap back instantly. This generates extreme explosive bounce on vertical launches and rapid sprint take-offs.',
    specs: [
      { label: 'Internal Pressure', val: '20 PSI' },
      { label: 'Deflection Index', val: '9.4mm' },
      { label: 'Responsive Speed', val: 'Microseconds' }
    ]
  },
  {
    id: 'plate',
    icon: Compass,
    title: 'Curved Carbon Flyplate',
    description: 'An anatomically curved carbon-fiber composite plate layered between cushioning layers. Acts as a mechanical spring, accelerating your transition and reducing toe-off energy cost.',
    specs: [
      { label: 'Carbon Layup', val: '3K Twill Carbon Fiber' },
      { label: 'Thickness', val: '0.8mm' },
      { label: 'Flexural Strength', val: 'High-Tensile Rigidity' }
    ]
  },
  {
    id: 'mesh',
    icon: Award,
    title: 'Duo-Weave Engineered Mesh',
    description: 'Seamless woven polyester wraps dynamically around the foot. Zone-specific knit patterns maximize lateral locking during sharp court cuts while venting heat during high-speed runs.',
    specs: [
      { label: 'Weave Structure', val: 'Variable Knit Density' },
      { label: 'Tensile Core', val: 'Dynamic Flywire Cables' },
      { label: 'Breathability Score', val: '9.8 / 10' }
    ]
  }
];

export default function Technology() {
  return (
    <div className="bg-[#050505] min-h-screen text-white pt-32 pb-24 font-sans">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
        
        {/* Header */}
        <div className="space-y-4 max-w-2xl">
          <span className="text-[10px] tracking-[0.3em] text-[#FF6B00] uppercase font-black font-mono">
            Footwear Science Lab
          </span>
          <h1 className="text-5xl md:text-7xl font-sans font-black tracking-tight text-white uppercase leading-none">
            THE TECHNOLOGY
          </h1>
          <p className="text-sm text-white/50 leading-relaxed tracking-wide">
            We construct performance engines. Explore the anatomical design and technical data sheets of our composite materials, engineered to protect your structure and accelerate your velocity.
          </p>
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {TECHS.map((tech, idx) => (
            <motion.div
              key={tech.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass p-6 md:p-8 rounded-3xl border border-white/5 flex flex-col justify-between hover:border-[#FF6B00]/30 transition-all duration-300 relative overflow-hidden"
            >
              {/* Corner Glowing Gradient */}
              <div className="absolute -top-12 -right-12 w-24 h-24 bg-[#FF6B00]/5 blur-2xl rounded-full pointer-events-none" />

              <div className="space-y-6">
                {/* Title & Icon Header */}
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-white/5 text-[#FF6B00] rounded-2xl border border-white/10">
                    <tech.icon className="w-6 h-6" />
                  </div>
                  <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-white leading-tight">
                    {tech.title}
                  </h2>
                </div>

                {/* Description */}
                <p className="text-xs md:text-sm text-white/60 leading-relaxed">
                  {tech.description}
                </p>
              </div>

              {/* Specs Table */}
              <div className="mt-8 pt-6 border-t border-white/5 space-y-2.5">
                <span className="text-[9px] font-mono tracking-widest text-[#FF6B00] uppercase font-bold block mb-1">
                  Technical Specifications
                </span>
                {tech.specs.map((spec, sIdx) => (
                  <div 
                    key={sIdx}
                    className="flex justify-between items-baseline text-[10px] font-mono border-b border-white/[0.03] pb-1.5 uppercase"
                  >
                    <span className="text-white/40">{spec.label}</span>
                    <span className="text-white font-bold">{spec.val}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic diagram display block */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass p-8 md:p-12 rounded-3xl border border-white/5 text-center space-y-6 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,107,0,0.03)_0%,transparent_60%)] pointer-events-none" />
          
          <span className="text-[9px] font-mono tracking-[0.3em] text-[#FF6B00] uppercase font-black">
            Pithoragarh Research Facility
          </span>
          
          <h2 className="text-3xl md:text-5xl font-sans font-black uppercase text-white tracking-tighter">
            PROVEN BY KINETIC METRICS
          </h2>

          <p className="text-xs md:text-sm text-white/50 max-w-xl mx-auto leading-relaxed">
            Every product goes through rigorous pressure testing on mountain trails and indoor court simulations, ensuring optimal foot strike mechanics, stabilization support, and long-lasting durability.
          </p>

          <div className="inline-flex items-center space-x-2 text-xs font-mono text-white/40 uppercase tracking-widest pt-2">
            <Shield className="w-4 h-4 text-[#FF6B00]" />
            <span>Fully ISO Performance Certified</span>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
