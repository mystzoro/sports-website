'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Award, Heart, HelpCircle } from 'lucide-react';
import Link from 'next/link';

export default function About() {
  return (
    <div className="bg-[#050505] min-h-screen text-white pt-32 pb-24 font-sans">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
        
        {/* Page Header */}
        <div className="space-y-4 max-w-2xl">
          <span className="text-[10px] tracking-[0.3em] text-[#FF6B00] uppercase font-black font-mono">
            Origin & Mission
          </span>
          <h1 className="text-5xl md:text-7xl font-sans font-black tracking-tight text-white uppercase leading-none">
            OUR STORY
          </h1>
          <p className="text-sm text-white/50 leading-relaxed tracking-wide">
            From the high peaks of the Himalayas to the fast tracks of global marathons, discover the humble beginnings and customer service dedication of Shoe World.
          </p>
        </div>

        {/* Editorial Story Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-6">
          {/* Large text emphasis (Left) */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-3xl md:text-5xl font-sans font-black uppercase text-gradient-orange tracking-tighter leading-tight">
              ESTABLISHED IN PITHORAGARH.
            </h2>
            <div className="p-5 glass border-l-2 border-[#FF6B00] rounded-r-2xl space-y-2">
              <p className="text-xs uppercase font-mono tracking-widest text-white/45">
                Boutique Headquarters
              </p>
              <p className="text-xs text-white/70 leading-relaxed font-mono">
                Mall Road, Pithoragarh, Uttarakhand, India. Serving the running community of the Himalayas with personalized precision.
              </p>
            </div>
          </div>

          {/* Narrative copy (Right) */}
          <div className="lg:col-span-7 space-y-6 text-sm text-white/75 leading-relaxed font-sans">
            <p>
              Shoe World started not in a sterile testing lab, but as a local running shop nestled in the scenic valleys of **Pithoragarh, Uttarakhand**. Surrounded by alpine ridges and demanding trails, we realized that mountain runners and daily athletes required footwear built to a higher standard of durability and stabilization.
            </p>
            <p>
              We established our Mall Road boutique with one single guiding principle: **to make every single customer happy through dedicated service**. We don&apos;t just sell shoes off the rack; we perform personalized dynamic gait analysis, custom footpad measurements, and sizing assessments to guarantee that every runner, court player, and hiker walks out with their perfect fit.
            </p>
            <p>
              Our local Himalayan team takes pride in specialized customer service. Whether you are an elite mountain trekker preparing for an altitude race, or a kid selecting your first basketball court sneakers, we greet you with the same warmth, dedication, and technical guidance. 
            </p>
            <p>
              Today, while our technology is exported to athletes worldwide, our heart remains on Mall Road. We continue to operate our flagship Pithoragarh store, serving as a hub for runner happiness and footwear engineering.
            </p>
          </div>
        </div>

        {/* Core Values Section */}
        <div className="pt-12 border-t border-white/5 space-y-8">
          <h2 className="text-xl md:text-2xl font-black uppercase tracking-widest text-white text-center font-mono">
            OUR CORE PROMISES
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: 'Tailored Fitting Service',
                desc: 'Every purchase includes a custom step analysis to ensure correct foot posture support.'
              },
              {
                icon: Heart,
                title: 'Client Happiness First',
                desc: 'We are committed to absolute customer satisfaction. If you are not happy, we make it right.'
              },
              {
                icon: Award,
                title: 'Proven Himalayan Durability',
                desc: 'Tested on mountain rock and concrete courts to survive maximum mechanical abrasion.'
              }
            ].map((value, idx) => (
              <div 
                key={idx}
                className="glass p-6 rounded-2xl border border-white/5 text-center space-y-4 hover:border-[#FF6B00]/20 transition-all duration-300"
              >
                <div className="p-3 bg-white/5 text-[#FF6B00] rounded-xl inline-block">
                  <value.icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                  {value.title}
                </h3>
                <p className="text-xs text-white/50 leading-relaxed">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Shop invitation card */}
        <div className="glass p-8 md:p-12 rounded-3xl border border-white/5 text-center space-y-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,107,0,0.03)_0%,transparent_60%)] pointer-events-none" />
          <h2 className="text-2xl md:text-4xl font-sans font-black uppercase text-white tracking-tighter">
            VISIT THE PITHORAGARH STORE
          </h2>
          <p className="text-xs md:text-sm text-white/50 max-w-xl mx-auto leading-relaxed">
            Planning a run in Uttarakhand? Drop by our Mall Road flagship to sample our custom cushion platforms and get an expert fitting with our local team.
          </p>
          <div className="pt-2">
            <Link 
              href="/contact"
              className="px-8 py-3 bg-white text-black font-bold uppercase tracking-widest text-[10px] rounded-full hover:bg-[#FF6B00] hover:text-white hover:scale-105 active:scale-95 transition-all duration-300 hover:shadow-[0_10px_25px_rgba(255,107,0,0.25)]"
            >
              Get Directions & Contact Info
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
