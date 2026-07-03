'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown, Truck, RotateCcw, ShieldCheck, Zap, Mountain, Dumbbell, Trophy, Star, Sparkles } from 'lucide-react';

/* ─── Shoe Data (for the preview grid) ─── */
const FEATURED_SHOES = [
  {
    id: 'stealth-fly',
    name: 'Stealth Fly',
    category: 'Road Running',
    price: 180.0,
    image: '/shoes/stealth-fly.png',
    color: 'Stealth Black',
  },
  {
    id: 'volt-speed',
    name: 'Volt Speed',
    category: 'Basketball',
    price: 210.0,
    image: '/shoes/volt-speed.png',
    color: 'Volt Neon',
  },
  {
    id: 'react-foam',
    name: 'React Foam Plus',
    category: 'Lifestyle',
    price: 150.0,
    image: '/shoes/react-foam.png',
    color: 'Studio White',
  },
  {
    id: 'carbon-pro',
    name: 'Carbon Pro Trail',
    category: 'Alpine Trail',
    price: 250.0,
    image: '/shoes/carbon-pro.png',
    color: 'Slate / Orange',
  },
];

/* ─── Category Data ─── */
const CATEGORIES = [
  {
    name: 'Running',
    tagline: 'Born to Run',
    icon: Zap,
    image: '/shoes/stealth-fly.png',
    gradient: 'from-orange-600/20 to-red-900/20',
  },
  {
    name: 'Basketball',
    tagline: 'Own the Court',
    icon: Trophy,
    image: '/shoes/volt-speed.png',
    gradient: 'from-lime-500/20 to-emerald-900/20',
  },
  {
    name: 'Trail',
    tagline: 'Conquer Terrain',
    icon: Mountain,
    image: '/shoes/carbon-pro.png',
    gradient: 'from-amber-600/20 to-stone-900/20',
  },
  {
    name: 'Lifestyle',
    tagline: 'Everyday Premium',
    icon: Dumbbell,
    image: '/shoes/react-foam.png',
    gradient: 'from-sky-500/20 to-indigo-900/20',
  },
];

/* ─── Animation Variants ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroTextY = useTransform(scrollYProgress, [0, 0.6], [0, -80]);

  /* Hero video ref — set fast-forward playback */
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 2.0;
    }
  }, []);

  return (
    <div className="bg-[#050505] min-h-screen text-white overflow-hidden">
      {/* ═══════════════════════════════════════════
          SECTION 1: FULL-VIEWPORT CINEMATIC HERO
         ═══════════════════════════════════════════ */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Parallax background video */}
        <motion.div className="absolute inset-0 z-0" style={{ scale: heroScale }}>
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/30 via-transparent to-[#050505] z-10" />
          <video
            ref={videoRef}
            src="/hero-video.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-50 select-none"
          />
        </motion.div>

        {/* Radial gradient spotlight */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,107,0,0.08)_0%,transparent_70%)] z-10 pointer-events-none" />

        {/* Hero Content */}
        <motion.div
          className="relative z-20 text-center px-6 max-w-5xl mx-auto"
          style={{ y: heroTextY, opacity: heroOpacity }}
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center space-x-2 text-[10px] tracking-[0.35em] text-[#FF6B00] uppercase font-black font-mono mb-6"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Shoe World Studio</span>
            <Sparkles className="w-3.5 h-3.5" />
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-sans font-black tracking-tighter text-white uppercase leading-[0.85] mb-6"
          >
            YOUR WORLD.
            <br />
            <span className="text-gradient-orange">YOUR SHOE.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-sm md:text-base text-white/50 max-w-xl mx-auto leading-relaxed mb-10"
          >
            Design your own iconic footwear. From court dominance to trail conquest,
            customize every layer of your perfect shoe with our interactive 3D configurator.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/collections"
              className="group px-8 py-4 bg-[#FF6B00] text-white text-xs font-black uppercase tracking-widest rounded-full hover:bg-[#ff7b1c] hover:scale-105 active:scale-95 transition-all duration-300 hover:shadow-[0_12px_40px_rgba(255,107,0,0.4)] flex items-center space-x-2"
            >
              <span>Shop Collection</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/collections"
              className="px-8 py-4 border border-white/20 text-white/80 hover:text-white text-xs font-black uppercase tracking-widest rounded-full hover:border-white/50 hover:bg-white/5 active:scale-95 transition-all duration-300"
            >
              Customize in 3D
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center space-y-2"
        >
          <span className="text-[9px] uppercase tracking-[0.3em] text-white/30 font-mono">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-5 h-5 text-white/30" />
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 2: CATEGORY CARDS
         ═══════════════════════════════════════════ */}
      <section className="relative py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={stagger}
            className="space-y-4 mb-16"
          >
            <motion.span
              variants={fadeUp}
              custom={0}
              className="text-[10px] tracking-[0.3em] text-[#FF6B00] uppercase font-black font-mono block"
            >
              Explore Categories
            </motion.span>
            <motion.h2
              variants={fadeUp}
              custom={1}
              className="text-4xl md:text-6xl font-sans font-black tracking-tight text-white uppercase leading-none"
            >
              FIND YOUR EDGE.
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-sm text-white/45 max-w-lg leading-relaxed"
            >
              Every athlete needs a different kind of edge. Browse our purpose-built categories
              to find your perfect match.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link href="/collections" className="block group">
                  <div className={`relative h-80 md:h-96 rounded-2xl overflow-hidden border border-white/5 bg-gradient-to-br ${cat.gradient} hover:border-white/15 transition-all duration-500 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)]`}>
                    {/* Category image */}
                    <div className="absolute inset-0 flex items-center justify-center p-8">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="w-[80%] h-[80%] object-contain group-hover:scale-110 group-hover:rotate-[-5deg] transition-all duration-700 ease-out select-none drop-shadow-2xl"
                        draggable={false}
                      />
                    </div>

                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Category info */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 space-y-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <cat.icon className="w-3.5 h-3.5 text-[#FF6B00]" />
                        <span className="text-[9px] tracking-widest uppercase font-mono text-white/50">{cat.tagline}</span>
                      </div>
                      <h3 className="text-xl font-black uppercase tracking-tight text-white">{cat.name}</h3>
                      <div className="flex items-center space-x-1 text-[10px] font-mono text-[#FF6B00] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300 pt-1">
                        <span>Explore</span>
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 3: FEATURED PRODUCT SPOTLIGHT (KINETIC 3D)
         ═══════════════════════════════════════════ */}
      <section className="relative py-24 md:py-32 px-6 md:px-12 overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FF6B00]/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left: Shoe Image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden border border-white/5 bg-white/[0.02] p-8 md:p-12 group">
                {/* HUD corners */}
                <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-[#FF6B00]/40 rounded-tl-md" />
                <div className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-[#FF6B00]/40 rounded-tr-md" />
                <div className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-[#FF6B00]/40 rounded-bl-md" />
                <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-[#FF6B00]/40 rounded-br-md" />

                {/* Telemetry labels */}
                <div className="absolute top-5 left-6 text-[8px] font-mono text-white/30 uppercase tracking-widest">
                  MODEL: KINETIC-3D.1
                </div>
                <div className="absolute top-5 right-6 text-[8px] font-mono text-[#FF6B00] uppercase tracking-widest animate-pulse">
                  ● INTERACTIVE 3D READY
                </div>

                <img
                  src="/shoedump/ezgif-frame-001.jpg"
                  alt="KINETIC 3D Shoe"
                  className="w-full h-auto object-contain group-hover:scale-105 transition-transform duration-700 select-none"
                  draggable={false}
                />

                {/* Radial spotlight */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,107,0,0.04)_0%,transparent_70%)] pointer-events-none" />
              </div>
            </motion.div>

            {/* Right: Product Info */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={stagger}
              className="space-y-6"
            >
              <motion.span
                variants={fadeUp}
                custom={0}
                className="text-[10px] tracking-[0.3em] text-[#FF6B00] uppercase font-black font-mono block"
              >
                Featured Configuration
              </motion.span>

              <motion.h2
                variants={fadeUp}
                custom={1}
                className="text-4xl md:text-6xl font-sans font-black tracking-tight text-white uppercase leading-none"
              >
                KINETIC 3D
              </motion.h2>

              <motion.div variants={fadeUp} custom={2} className="flex items-baseline space-x-4">
                <span className="text-2xl font-mono font-bold text-white">$195.00</span>
                <span className="text-xs font-mono text-white/40 uppercase tracking-wider">Customizable</span>
              </motion.div>

              <motion.p
                variants={fadeUp}
                custom={3}
                className="text-sm text-white/55 leading-relaxed max-w-md"
              >
                Our flagship platform reimagined. Explore every layer of engineering with our
                scroll-synced 3D exploded view. Choose your colorway, cushioning system,
                and size — all in one immersive experience.
              </motion.p>

              {/* Feature pills */}
              <motion.div variants={fadeUp} custom={4} className="flex flex-wrap gap-2 pt-2">
                {['Carbon Flyplate', 'React Foam', 'Flyknit Upper', 'Waffle Tread'].map((feat) => (
                  <span
                    key={feat}
                    className="text-[9px] font-mono uppercase tracking-wider px-3 py-1.5 rounded-full border border-white/10 text-white/50 bg-white/[0.03]"
                  >
                    {feat}
                  </span>
                ))}
              </motion.div>

              {/* CTA */}
              <motion.div variants={fadeUp} custom={5} className="pt-4">
                <Link
                  href="/collections"
                  className="group inline-flex items-center space-x-3 px-8 py-4 bg-white text-black text-xs font-black uppercase tracking-widest rounded-full hover:bg-[#FF6B00] hover:text-white hover:scale-105 active:scale-95 transition-all duration-300 hover:shadow-[0_12px_30px_rgba(255,107,0,0.3)]"
                >
                  <span>Explore in 3D</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 4: TRUST STRIP
         ═══════════════════════════════════════════ */}
      <section className="py-12 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            {[
              { icon: Truck, label: 'Free Express Shipping', sub: 'On all orders' },
              { icon: RotateCcw, label: '30-Day Wear Guarantee', sub: 'No questions asked' },
              { icon: ShieldCheck, label: 'Premium Quality', sub: 'Lab-tested materials' },
            ].map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col items-center space-y-3 py-6"
              >
                <div className="w-12 h-12 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/20 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-[#FF6B00]" />
                </div>
                <span className="text-xs font-black uppercase tracking-widest text-white">{item.label}</span>
                <span className="text-[10px] font-mono text-white/40 uppercase tracking-wider">{item.sub}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 5: COLLECTION GRID PREVIEW
         ═══════════════════════════════════════════ */}
      <section className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={stagger}
            className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-4"
          >
            <div className="space-y-3">
              <motion.span
                variants={fadeUp}
                custom={0}
                className="text-[10px] tracking-[0.3em] text-[#FF6B00] uppercase font-black font-mono block"
              >
                The Collection
              </motion.span>
              <motion.h2
                variants={fadeUp}
                custom={1}
                className="text-4xl md:text-6xl font-sans font-black tracking-tight text-white uppercase leading-none"
              >
                BUILT FOR EVERY
                <br />
                ATHLETE.
              </motion.h2>
            </div>
            <motion.div variants={fadeUp} custom={2}>
              <Link
                href="/collections"
                className="group inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#FF6B00] hover:text-white transition-colors"
              >
                <span>View All</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {FEATURED_SHOES.map((shoe, idx) => (
              <motion.div
                key={shoe.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link href="/collections" className="block group">
                  <div className="glass rounded-2xl border border-white/5 overflow-hidden hover:border-white/15 transition-all duration-500 hover:shadow-[0_15px_40px_rgba(0,0,0,0.6)]">
                    {/* Product image */}
                    <div className="relative h-56 md:h-64 bg-white/[0.02] flex items-center justify-center p-6 overflow-hidden">
                      <img
                        src={shoe.image}
                        alt={shoe.name}
                        className="w-[85%] h-[85%] object-contain group-hover:scale-110 group-hover:rotate-[-3deg] transition-all duration-500 select-none drop-shadow-lg"
                        draggable={false}
                      />
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,107,0,0.03)_0%,transparent_70%)] pointer-events-none" />
                    </div>

                    {/* Product info */}
                    <div className="p-5 space-y-2">
                      <span className="text-[9px] font-mono tracking-widest text-white/40 uppercase">{shoe.category}</span>
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-black uppercase tracking-tight text-white">{shoe.name}</h3>
                        <span className="text-sm font-mono font-bold text-white">${shoe.price.toFixed(2)}</span>
                      </div>
                      <div className="flex items-center space-x-1 pt-1">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} className="w-3 h-3 text-[#FF6B00] fill-[#FF6B00]" />
                        ))}
                        <span className="text-[9px] font-mono text-white/40 ml-1">5.0</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 6: CLOSING CTA BANNER
         ═══════════════════════════════════════════ */}
      <section className="relative py-32 md:py-40 px-6 md:px-12 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B00]/10 via-[#050505] to-[#050505]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FF6B00]/30 to-transparent" />

        {/* Floating particles (decorative) */}
        <div className="absolute top-20 right-20 w-32 h-32 bg-[#FF6B00]/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-[#FF6B00]/3 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={stagger}
          className="relative z-10 max-w-4xl mx-auto text-center space-y-8"
        >
          <motion.span
            variants={fadeUp}
            custom={0}
            className="text-[10px] tracking-[0.3em] text-[#FF6B00] uppercase font-black font-mono block"
          >
            Shoe World Universe
          </motion.span>

          <motion.h2
            variants={fadeUp}
            custom={1}
            className="text-5xl md:text-7xl lg:text-8xl font-sans font-black tracking-tighter text-white uppercase leading-[0.9]"
          >
            ENGINEERED FOR
            <br />
            <span className="text-gradient-orange">EVERY TERRAIN.</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            custom={2}
            className="text-sm text-white/45 max-w-lg mx-auto leading-relaxed"
          >
            From Himalayan trails to city streets, our footwear adapts to your environment.
            Configure, customize, and conquer.
          </motion.p>

          <motion.div variants={fadeUp} custom={3}>
            <Link
              href="/collections"
              className="group inline-flex items-center space-x-2 px-10 py-5 bg-[#FF6B00] text-white text-xs font-black uppercase tracking-widest rounded-full hover:bg-[#ff7b1c] hover:scale-105 active:scale-95 transition-all duration-300 hover:shadow-[0_15px_50px_rgba(255,107,0,0.4)]"
            >
              <span>Start Designing</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════
          FOOTER
         ═══════════════════════════════════════════ */}
      <footer className="border-t border-white/5 py-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-2">
            <span className="font-sans font-black text-sm tracking-tighter text-white">
              SHOE <span className="text-[#FF6B00]">WORLD</span>
            </span>
            <span className="w-1.5 h-1.5 bg-[#FF6B00] rounded-full" />
          </div>
          <p className="text-[10px] text-white/30 uppercase tracking-widest font-mono">
            © 2026 Shoe World. Crafted for Performance. Designed for the Future.
          </p>
          <div className="flex items-center space-x-6">
            {['Instagram', 'Twitter', 'YouTube'].map((social) => (
              <span key={social} className="text-[10px] text-white/30 hover:text-[#FF6B00] transition-colors cursor-pointer uppercase tracking-wider font-mono">
                {social}
              </span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
