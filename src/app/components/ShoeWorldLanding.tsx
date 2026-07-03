'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ArrowRight, ChevronDown, Layers, Cpu, Award, Check, ShoppingBag, ShieldCheck, HelpCircle, Info } from 'lucide-react';
import { useCart } from '../context/CartContext';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ShoeWorldLandingProps {
  initialFrames: string[];
}

export default function ShoeWorldLanding({ initialFrames }: ShoeWorldLandingProps) {
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [activeSection, setActiveSection] = useState(0);
  const [sampledBgColor, setSampledBgColor] = useState('rgb(5, 5, 5)');
  
  // Customizer States
  const [selectedColor, setSelectedColor] = useState('orange');
  const [cushionLevel, setCushionLevel] = useState('responsive');
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const scrollProgressRef = useRef(0);
  const frameIndexRef = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const { addToCart } = useCart();

  // 1. Preload image sequence
  useEffect(() => {
    if (initialFrames.length === 0) return;

    let loadedCount = 0;
    const total = initialFrames.length;
    const images: HTMLImageElement[] = [];

    initialFrames.forEach((src, index) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        loadedCount++;
        const percent = Math.floor((loadedCount / total) * 100);
        setProgress(percent);
        if (loadedCount === total) {
          imagesRef.current = images;
          setTimeout(() => {
            setLoaded(true);
          }, 800);
        }
      };
      img.onerror = () => {
        loadedCount++;
        if (loadedCount === total) {
          imagesRef.current = images;
          setLoaded(true);
        }
      };
      images[index] = img;
    });
  }, [initialFrames]);

  // 2. Sample background color of first frame
  useEffect(() => {
    if (!loaded || imagesRef.current.length === 0) return;
    const firstImg = imagesRef.current[0];
    if (!firstImg) return;

    const sampleCanvas = document.createElement('canvas');
    sampleCanvas.width = 10;
    sampleCanvas.height = 10;
    const sampleCtx = sampleCanvas.getContext('2d');
    if (sampleCtx) {
      sampleCtx.drawImage(firstImg, 0, 0, 10, 10);
      const pixel = sampleCtx.getImageData(0, 0, 1, 1).data;
      const r = pixel[0];
      const g = pixel[1];
      const b = pixel[2];
      const colorStr = `rgb(${r}, ${g}, ${b})`;
      setSampledBgColor(colorStr);
    }
  }, [loaded]);


  // 4. Bind Image Frame Sync to GSAP ScrollTrigger
  useEffect(() => {
    if (!loaded || initialFrames.length === 0) return;

    const totalFrames = initialFrames.length;
    const obj = { frame: 0 };

    const trigger = gsap.to(obj, {
      frame: totalFrames - 1,
      snap: 'frame',
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top+=96', // slight offset to align with sticky navbar
        end: 'bottom bottom',
        scrub: 0.3,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
          frameIndexRef.current = Math.round(obj.frame);
          
          const p = self.progress;
          if (p < 0.20) {
            setActiveSection(0);
          } else if (p < 0.45) {
            setActiveSection(1);
          } else if (p < 0.70) {
            setActiveSection(2);
          } else if (p < 0.90) {
            setActiveSection(3);
          } else {
            setActiveSection(4);
          }
        },
      },
    });

    return () => {
      trigger.scrollTrigger?.kill();
      trigger.kill();
    };
  }, [loaded, initialFrames]);

  // 5. Handle Canvas Resize and DPI Scaling
  useEffect(() => {
    if (!loaded) return;

    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;

      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, [loaded]);

  // 6. 60fps Canvas Loop (Optimized to prevent static rendering lags)
  useEffect(() => {
    if (!loaded) return;

    let animationFrameId: number;
    let lastFrame = -1;
    let lastFloatOffset = -999999;
    let lastWidth = -1;
    let lastHeight = -1;

    const tick = () => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      const images = imagesRef.current;
      const currentFrame = frameIndexRef.current;
      const progress = scrollProgressRef.current;

      if (canvas && ctx && images.length > 0) {
        const img = images[currentFrame];
        if (img) {
          // Calculate float offset only for hero stage
          let floatOffset = 0;
          if (progress < 0.20) {
            const amplitude = 12 * (1 - progress / 0.20);
            floatOffset = Math.sin(Date.now() * 0.0018) * amplitude;
          }

          const floatDiff = Math.abs(floatOffset - lastFloatOffset);
          const sizeChanged = canvas.width !== lastWidth || canvas.height !== lastHeight;

          // Redraw only when the frame, size, or float offset updates significantly
          if (currentFrame !== lastFrame || floatDiff > 0.02 || sizeChanged) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const canvasRatio = canvas.width / canvas.height;
            const imgRatio = img.width / img.height;
            
            let drawWidth = canvas.width;
            let drawHeight = canvas.height;
            let offsetX = 0;
            let offsetY = 0;

            if (canvasRatio > imgRatio) {
              drawWidth = canvas.height * imgRatio;
              offsetX = (canvas.width - drawWidth) / 2;
            } else {
              drawHeight = canvas.width / imgRatio;
              offsetY = (canvas.height - drawHeight) / 2;
            }

            offsetY += floatOffset;

            ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);

            lastFrame = currentFrame;
            lastFloatOffset = floatOffset;
            lastWidth = canvas.width;
            lastHeight = canvas.height;
          }
        }
      }

      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [loaded]);

  // 7. Scroll helper to target specific progression using global Lenis instance
  const scrollToSection = (sectionIndex: number) => {
    const container = containerRef.current;
    if (!container) return;

    const scrollTargets = [0, 0.32, 0.58, 0.80, 0.98];
    const progressVal = scrollTargets[sectionIndex];
    
    const rect = container.getBoundingClientRect();
    const startScrollY = window.scrollY + rect.top;
    const targetScrollY = startScrollY + (container.clientHeight - window.innerHeight) * progressVal;

    if (typeof window !== 'undefined' && (window as any).lenis) {
      (window as any).lenis.scrollTo(targetScrollY, { duration: 1.2 });
    } else {
      window.scrollTo({
        top: targetScrollY,
        behavior: 'smooth',
      });
    }
  };

  // 8. Add to Cart action handler
  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      scrollToSection(4); // scroll directly to sizing selector block
      return;
    }
    setSizeError(false);
    
    addToCart({
      id: `kinetic-3d-${selectedColor}-${selectedSize}`,
      name: `KINETIC 3D`,
      color: selectedColor,
      size: selectedSize,
      price: 195.00,
      image: '/shoedump/ezgif-frame-001.jpg' // first frame as item thumbnail
    });

    setToastMessage(`Bagged: KINETIC 3D - Size US ${selectedSize}`);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Calculate live explosion level based on timeline position
  const getExplosionPercent = () => {
    const p = scrollProgressRef.current;
    if (p < 0.5) {
      return Math.round((p / 0.5) * 100);
    } else {
      return Math.round((1 - (p - 0.5) / 0.5) * 100);
    }
  };

  // Dynamic View Mode Title for the HUD
  const getHUDViewMode = () => {
    switch (activeSection) {
      case 0: return 'HERO ORIGIN / ASSEMBLED';
      case 1: return 'INTERNAL COMPRESSION CAGE';
      case 2: return 'EXPLODED LAYERS / ANATOMY';
      case 3: return 'STRUCTURAL RE-ASSEMBLY';
      case 4: return 'COMPLETE CONFIGURATION';
      default: return 'ACTIVE';
    }
  };

  return (
    <>
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 glass px-6 py-4 rounded-2xl border border-[#FF6B00]/40 flex items-center space-x-3 shadow-[0_15px_40px_rgba(255,107,0,0.2)]"
          >
            <div className="w-5 h-5 bg-[#FF6B00] rounded-full flex items-center justify-center text-white">
              <Check className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs uppercase tracking-widest font-black text-white">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cinematic Luxury Preloader */}
      <AnimatePresence>
        {!loaded && (
          <motion.div
            key="preloader"
            className="fixed inset-0 z-50 bg-[#050505] flex flex-col items-center justify-center px-6"
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="text-center space-y-8 max-w-lg">
              <div className="space-y-2">
                <span className="text-[10px] tracking-[0.3em] text-[#FF6B00] uppercase font-black">
                  Shoe World Studio
                </span>
                <h2 className="text-2xl font-black tracking-tighter text-white">
                  CONFIGURING INTERACTIVE VIEWPORT
                </h2>
              </div>

              <div className="relative">
                <div className="text-8xl md:text-9xl font-sans font-black text-white/95 tracking-tighter leading-none select-none flex items-baseline justify-center">
                  {progress}
                  <span className="text-2xl font-bold text-[#FF6B00] ml-1">%</span>
                </div>
                <div className="absolute -inset-4 bg-[#FF6B00]/5 blur-2xl rounded-full" />
              </div>

              <div className="h-[2px] w-64 bg-white/10 rounded-full mx-auto overflow-hidden relative">
                <motion.div
                  className="absolute top-0 left-0 h-full bg-[#FF6B00]"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <p className="text-xs text-white/40 uppercase tracking-widest font-mono select-none animate-pulse">
                Preloading frame cache...
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Nike By You Split Screen Experience Layout */}
      {loaded && (
        <div ref={containerRef} className="relative w-full min-h-screen bg-[#050505]">
          
          <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 py-28 relative">
            
            {/* LEFT COLUMN: Pinned Studio Viewport */}
            <div className="lg:col-span-7 h-[45vh] sm:h-[50vh] lg:h-[82vh] sticky top-20 lg:top-24 flex items-center justify-center z-10 w-full">
              <div 
                className="w-full h-full rounded-3xl border border-white/5 relative overflow-hidden flex items-center justify-center shadow-2xl transition-colors duration-500 shadow-black"
                style={{ backgroundColor: sampledBgColor }}
              >
                {/* Spotlight Background */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,107,0,0.06)_0%,transparent_75%)] pointer-events-none" />

                {/* Laboratory Telemetry HUD Overlay */}
                <div className="absolute inset-0 p-5 flex flex-col justify-between text-[9px] font-mono text-white/45 tracking-widest pointer-events-none z-20 uppercase">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <p className="text-white font-bold">MODEL: KINETIC-3D.1</p>
                      <p>SRC: SHOEDUMP_FRAME_{String(frameIndexRef.current + 1).padStart(3, '0')}</p>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="text-white font-bold">VIEWPORT STATUS</p>
                      <p className="text-[#FF6B00] animate-pulse">● {getHUDViewMode()}</p>
                    </div>
                  </div>

                  <div className="flex justify-between items-end">
                    <div className="space-y-1">
                      <p>EXPLOSION INDEX: <span className="text-white font-bold">{getExplosionPercent()}%</span></p>
                      <p>DENSITY RATIO: 1.09 G/CM³</p>
                    </div>
                    <div className="text-right space-y-1">
                      <p>RENDER RATE: 60 FPS / V-SYNC</p>
                      <p>SYS: KINETIC_REBUILD_OK</p>
                    </div>
                  </div>
                </div>

                {/* HTML5 Canvas */}
                <canvas
                  ref={canvasRef}
                  className="w-[90%] h-[90%] object-contain pointer-events-none z-10"
                />

                {/* Left side Viewport Micro Controls */}
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center space-x-2 bg-black/60 backdrop-blur-md border border-white/10 px-4 py-1.5 rounded-full">
                  <button 
                    onClick={() => scrollToSection(0)}
                    className={`text-[9px] font-mono tracking-wider px-2 py-0.5 rounded transition-all uppercase ${activeSection === 0 ? 'text-white bg-[#FF6B00]' : 'text-white/60 hover:text-white'}`}
                  >
                    Hero
                  </button>
                  <span className="w-[1px] h-3 bg-white/20" />
                  <button 
                    onClick={() => scrollToSection(2)}
                    className={`text-[9px] font-mono tracking-wider px-2 py-0.5 rounded transition-all uppercase ${activeSection === 2 ? 'text-white bg-[#FF6B00]' : 'text-white/60 hover:text-white'}`}
                  >
                    Exploded
                  </button>
                  <span className="w-[1px] h-3 bg-white/20" />
                  <button 
                    onClick={() => scrollToSection(4)}
                    className={`text-[9px] font-mono tracking-wider px-2 py-0.5 rounded transition-all uppercase ${activeSection === 4 ? 'text-white bg-[#FF6B00]' : 'text-white/60 hover:text-white'}`}
                  >
                    Rebuilt
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Scrollable Configurator Sidebar */}
            <div className="lg:col-span-5 flex flex-col space-y-[12vh] lg:space-y-[20vh] pb-[15vh] z-20">
              
              {/* SECTION 0: Swatches & Customize Info */}
              <section id="origin" className="glass p-6 md:p-8 rounded-3xl border border-white/5 space-y-6">
                <div className="space-y-2">
                  <span className="text-[10px] tracking-[0.25em] text-[#FF6B00] uppercase font-black">
                    Shoe World Universe
                  </span>
                  <div className="flex justify-between items-start">
                    <h1 className="text-4xl md:text-5xl font-sans font-black tracking-tight text-white uppercase leading-none">
                      KINETIC 3D
                    </h1>
                    <span className="text-lg md:text-xl font-mono text-white/80 font-bold">$195.00</span>
                  </div>
                  <p className="text-xs text-white/40">Customizable High-Performance Footwear Platform</p>
                </div>

                <p className="text-xs md:text-sm text-white/60 leading-relaxed font-sans">
                  Shoe World is home to every category of athletic excellence. From court shoes engineered for vertical launch, to trail trainers built for rugged climbs, and lifestyle trainers for daily comfort. Configure this flagship model or browse our complete collections.
                </p>

                {/* Color Swatch Selectors */}
                <div className="space-y-3 pt-2">
                  <span className="text-[10px] tracking-widest uppercase font-bold text-white/80 block font-mono">
                    Select Base Colorway : {selectedColor}
                  </span>
                  <div className="flex items-center space-x-3">
                    {[
                      { name: 'orange', value: '#FF6B00' },
                      { name: 'stealth', value: '#121212', border: 'border-white/20' },
                      { name: 'studio', value: '#F5F5F7' },
                      { name: 'volt', value: '#9EF01A' }
                    ].map((swatch) => (
                      <button
                        key={swatch.name}
                        onClick={() => setSelectedColor(swatch.name)}
                        className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                          selectedColor === swatch.name 
                            ? 'scale-110 ring-2 ring-[#FF6B00] ring-offset-4 ring-offset-[#050505]' 
                            : 'hover:scale-105'
                        }`}
                        style={{ backgroundColor: swatch.value }}
                      >
                        {selectedColor === swatch.name && (
                          <Check className={`w-3.5 h-3.5 ${swatch.name === 'studio' ? 'text-black' : 'text-white'}`} />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Cushioning Selector */}
                <div className="space-y-3 pt-2">
                  <span className="text-[10px] tracking-widest uppercase font-bold text-white/80 block font-mono">
                    Midsole Cushioning Level
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setCushionLevel('responsive')}
                      className={`px-4 py-2.5 text-center text-[10px] uppercase tracking-wider font-bold rounded-lg border transition-all ${
                        cushionLevel === 'responsive'
                          ? 'border-[#FF6B00] bg-[#FF6B00]/10 text-white'
                          : 'border-white/10 text-white/50 hover:border-white/30'
                      }`}
                    >
                      Responsive Midsole
                    </button>
                    <button
                      onClick={() => setCushionLevel('plush')}
                      className={`px-4 py-2.5 text-center text-[10px] uppercase tracking-wider font-bold rounded-lg border transition-all ${
                        cushionLevel === 'plush'
                          ? 'border-[#FF6B00] bg-[#FF6B00]/10 text-white'
                          : 'border-white/10 text-white/50 hover:border-white/30'
                      }`}
                    >
                      Ultra-Plush Foam
                    </button>
                  </div>
                </div>

                <div className="pt-4 flex items-center space-x-2 text-[10px] font-mono text-white/35">
                  <Info className="w-3.5 h-3.5" />
                  <span>Scroll down to inspect internal layer design.</span>
                </div>
              </section>

              {/* SECTION 1: Internal Anatomy Specs */}
              <section id="technology" className="glass p-6 md:p-8 rounded-3xl border border-white/5 space-y-6">
                <div className="flex items-center space-x-2">
                  <span className="h-[1px] w-8 bg-[#FF6B00]" />
                  <span className="text-[10px] tracking-[0.25em] uppercase text-[#FF6B00] font-black font-mono">
                    01 / MULTI-USE CUSHIONING
                  </span>
                </div>
                
                <h2 className="text-3xl md:text-4xl font-sans font-black tracking-tight text-white uppercase leading-none">
                  Adaptive Cushion Systems.
                </h2>
                
                <p className="text-xs md:text-sm text-white/60 leading-relaxed">
                  Our dual compression technology (React Foam & Zoom Air) scales across all footwear lines. It absorbs high impact on basketball courts, stabilizes ankles on gravel trails, and maintains soft cloud-like strides for daily lifestyle use.
                </p>

                {/* Animated tech stats panel */}
                <div className="space-y-4 pt-2">
                  {[
                    { label: 'Energy Return Ratio', val: 95, color: '#FF6B00' },
                    { label: 'Midsole Compression Shock', val: 88, color: '#FF6B00' },
                    { label: 'Traction Grip Friction Coeff.', val: 92, color: '#FF6B00' }
                  ].map((stat, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex justify-between text-[10px] font-mono uppercase tracking-widest text-white/70">
                        <span>{stat.label}</span>
                        <span className="font-bold text-white">{stat.val}%</span>
                      </div>
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${stat.val}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, ease: 'easeOut' }}
                          className="h-full bg-[#FF6B00]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* SECTION 2: Material Layers Cards */}
              <section id="performance" className="glass p-6 md:p-8 rounded-3xl border border-white/5 space-y-6">
                <div className="flex items-center space-x-2">
                  <span className="h-[1px] w-8 bg-[#FF6B00]" />
                  <span className="text-[10px] tracking-[0.25em] uppercase text-[#FF6B00] font-black font-mono">
                    02 / TECHNICAL COMPONENT GRID
                  </span>
                </div>

                <h2 className="text-3xl md:text-4xl font-sans font-black tracking-tight text-white uppercase leading-none">
                  Footwear Anatomy.
                </h2>

                <p className="text-xs md:text-sm text-white/60 leading-relaxed">
                  Our universal architecture scales across running, trail, and basketball categories. Scroll synchronization decouples the composite parts: high-durability meshes, support flywires, energy-retention plates, and multi-surface waffle treads.
                </p>

                {/* Engineering highlight cards */}
                <div className="space-y-3 pt-2">
                  {[
                    { title: 'Carbon Flyplate Layer', desc: 'Curved carbon fiber layout provides snap acceleration.', badge: '0.4mm Thin' },
                    { title: 'Duo-Weave Upper Mesh', desc: 'Reinforced ventilation panels maintain maximum cooling.', badge: 'Flyknit' },
                    { title: 'Traction Waffle Tread', desc: 'Composite rubber traction pattern handles wet conditions.', badge: 'Ultra Grip' }
                  ].map((card, idx) => (
                    <div 
                      key={idx}
                      className="glass p-4 rounded-xl border border-white/5 flex items-start justify-between space-x-4 hover:border-[#FF6B00]/30 transition-colors duration-300"
                    >
                      <div className="space-y-1">
                        <h3 className="text-xs font-bold text-white uppercase tracking-wider">{card.title}</h3>
                        <p className="text-[11px] text-white/50 leading-relaxed">{card.desc}</p>
                      </div>
                      <span className="text-[9px] font-mono bg-white/5 text-[#FF6B00] border border-white/10 px-2 py-0.5 rounded whitespace-nowrap">
                        {card.badge}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* SECTION 3: Velocity Outsole */}
              <section id="about" className="glass p-6 md:p-8 rounded-3xl border border-white/5 space-y-6">
                <div className="flex items-center space-x-2">
                  <span className="h-[1px] w-8 bg-[#FF6B00]" />
                  <span className="text-[10px] tracking-[0.25em] uppercase text-[#FF6B00] font-black font-mono">
                    03 / PROVEN SERVICE
                  </span>
                </div>

                <h2 className="text-3xl md:text-4xl font-sans font-black tracking-tight text-white uppercase leading-none">
                  Tested to Extremes.
                </h2>

                <p className="text-xs md:text-sm text-white/60 leading-relaxed">
                  From testing high-propulsion marathon shoes to outfitting local runners climbing Uttarakhand slopes, we engineer for maximum stability. Every design is built to withstand extreme mechanical wear and keep you moving.
                </p>

                <div className="border-l-2 border-[#FF6B00] pl-4 py-2 italic text-xs text-white/50 font-sans">
                  &ldquo;We don&apos;t just build shoes—we design custom performance solutions. Based in Pithoragarh, we serve local athletes with premium custom fittings.&rdquo;
                </div>
              </section>

              {/* SECTION 4: Size Selector & Add to Bag */}
              <section id="contact" className="glass p-6 md:p-8 rounded-3xl border border-white/5 space-y-6">
                <div className="flex items-center space-x-2">
                  <span className="h-[1px] w-8 bg-[#FF6B00]" />
                  <span className="text-[10px] tracking-[0.25em] uppercase text-[#FF6B00] font-black font-mono">
                    04 / CONFIGURATION bag
                  </span>
                </div>

                <div className="space-y-1">
                  <h2 className="text-3xl md:text-4xl font-sans font-black tracking-tight text-white uppercase leading-none">
                    Select Your Sizing.
                  </h2>
                  <p className="text-[10px] uppercase font-mono text-white/45 tracking-widest pt-1">
                    Sizes listed in US Men&apos;s standard dimensions.
                  </p>
                </div>

                {/* Sizing Grid */}
                <div className="space-y-3">
                  <div className="grid grid-cols-4 gap-2">
                    {['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '12', '13'].map((size) => (
                      <button
                        key={size}
                        onClick={() => {
                          setSelectedSize(size);
                          setSizeError(false);
                        }}
                        className={`py-3 text-xs rounded-lg border text-center transition-all ${
                          selectedSize === size
                            ? 'border-[#FF6B00] bg-[#FF6B00]/10 text-white font-bold shadow-[0_0_15px_rgba(255,107,0,0.15)]'
                            : 'border-white/10 text-white/80 hover:border-white/40 bg-white/5'
                        }`}
                      >
                        US {size}
                      </button>
                    ))}
                  </div>

                  {/* Sizing Error message */}
                  <AnimatePresence>
                    {sizeError && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="text-xs text-[#FF6B00] font-mono uppercase tracking-wider pt-1"
                      >
                        ⚠️ Please select a size before checking out.
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* bag CTAs */}
                <div className="space-y-3 pt-3">
                  <button
                    onClick={handleAddToCart}
                    className="w-full py-4 bg-[#FF6B00] text-white text-xs font-black uppercase tracking-widest rounded-xl hover:bg-[#ff7b1c] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 hover:shadow-[0_12px_30px_rgba(255,107,0,0.3)] flex items-center justify-center space-x-2"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Bag</span>
                  </button>

                  <button
                    onClick={() => scrollToSection(0)}
                    className="w-full py-4 border border-white/15 text-white/80 hover:text-white text-xs font-black uppercase tracking-widest rounded-xl hover:border-white/40 hover:bg-white/5 active:scale-[0.98] transition-all duration-300"
                  >
                    Replay Reassembly
                  </button>
                </div>

                {/* E-commerce security bullet points */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5 text-[10px] text-white/40 uppercase tracking-widest font-mono">
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="w-4 h-4 text-[#FF6B00]" />
                    <span>30-Day Returns</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Award className="w-4 h-4 text-[#FF6B00]" />
                    <span>Nike Guarantee</span>
                  </div>
                </div>
              </section>

            </div>

          </div>

        </div>
      )}
    </>
  );
}
