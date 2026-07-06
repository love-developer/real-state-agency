import React from 'react';
import { motion } from 'motion/react';
import { Compass, ArrowRight, ShieldCheck, Mail, Calendar, Phone } from 'lucide-react';
import { Property, Testimonial } from '../types';
import PropertyCard from '../components/PropertyCard';
import LuxuryStats from '../components/LuxuryStats';
import Testimonials from '../components/Testimonials';

interface HomeProps {
  properties: Property[];
  testimonials: Testimonial[];
  onSelectProperty: (id: string) => void;
  onPageChange: (page: string) => void;
}

export default function Home({ properties, testimonials, onSelectProperty, onPageChange }: HomeProps) {
  // Get 3 outstanding featured properties
  const featured = properties.slice(0, 3);

  return (
    <div className="space-y-24 pb-20">
      {/* 1. HERO COVER SECTION (Parallax Backdrop) */}
      <section id="hero-section" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Immersive Dark Layer Mask */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-black/80 z-10" />

        {/* Hero Background Image */}
        <div className="absolute inset-0 scale-105">
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80"
            alt="Luxury Mansion Exterior"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover origin-center animate-pulse"
            style={{ animationDuration: '8s' }}
          />
        </div>

        {/* Floating dust particle lines for absolute luxury atmosphere */}
        <div className="absolute inset-0 opacity-10 mix-blend-screen pointer-events-none z-10"
             style={{ backgroundImage: 'radial-gradient(circle, rgba(196,145,55,0.4) 1px, transparent 0)', backgroundSize: '40px 40px' }} />

        {/* Content Box */}
        <div className="relative z-25 text-center px-6 max-w-5xl mx-auto">
          {/* Top Label */}
          <motion.div
            initial={{ opacity: 0, letterSpacing: '0.1em' }}
            animate={{ opacity: 1, letterSpacing: '0.45em' }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="flex items-center justify-center gap-3 text-gold-400  text-[12px] uppercase"
          >
            <Compass className="w-3.5 h-3.5 text-gold-400 animate-spin" style={{ animationDuration: '20s' }} />
            <span className="tracking-[1px] text-[14px] font-semibold">DISCREET SOVEREIGN BROKERAGE</span>
          </motion.div>

          {/* Big Editorial Title */}
          <div className="space-y-4">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-6xl md:text-8xl text-white font-bold tracking-tight leading-tight"
            >
              Archival Trophies
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="text-2xl mb-[20px] sm:text-4xl text-gold-300 font-semibold tracking-[0.1em] uppercase"
            >
              For Private Legacies
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.8 }}
            className="h-[1px] w-24 bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto"
          />

          {/* Paragraph explanation */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-[12px] mt-[20px] sm:text-sm text-gray-300  tracking-[0.1em] max-w-2xl mx-auto leading-relaxed uppercase"
          >
            Cataloging an un-replicated reserve of world-class architectural marvels. Available exclusively for private acquisitions.
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={() => onPageChange('properties')}
              className="w-full sm:w-auto bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-black  text-[12px] font-bold tracking-[0.2em] uppercase py-4 px-8 rounded-sm transition-all duration-300 shadow-[0_5px_15px_rgba(196,145,55,0.2)] hover:shadow-[0_10px_25px_rgba(196,145,55,0.4)] cursor-pointer flex items-center justify-center gap-2 group focus:outline-none"
            >
              <span>EXPLORE PORTFOLIO</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onPageChange('contact')}
              className="w-full sm:w-auto bg-transparent hover:bg-white/5 border border-gold-500/30 hover:border-gold-300 text-gold-300 text-[12px] tracking-[0.2em] uppercase py-4 px-8 rounded-sm transition-all duration-300 cursor-pointer focus:outline-none"
            >
              REQUEST PRIVATE VETTING
            </button>
          </motion.div>
        </div>
      </section>

      {/* 2. CURATED PORTFOLIO PREVIEW */}
      <section className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-8">
          <div>
            <span className=" text-[11px] tracking-[0.25em] text-gold-400 uppercase">
              SELECTED TROPHY ASSETS
            </span>
            <h2 className="text-3xl sm:text-5xl text-white mt-2">
              Featured Reserves
            </h2>
          </div>
          <button
            onClick={() => onPageChange('properties')}
            className="flex items-center gap-2 text-gold-400 hover:text-gold-300 text-[12px]  tracking-[0.2em] uppercase transition-all pb-1 border-b border-gold-500/20 hover:border-gold-400 cursor-pointer focus:outline-none"
          >
            <span>VIEW ALL ACQUISITIONS</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Grid of 3 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((prop) => (
            <PropertyCard
              key={prop.id}
              property={prop}
              onSelect={onSelectProperty}
            />
          ))}
        </div>
      </section>

      {/* 3. L’ART DE LIFT: EDITORIAL INTRODUCION */}
      <section className="bg-[#030303] py-20 border-y border-gold-500/5 relative overflow-hidden">
        {/* Luxury circular gold rings */}
        <div className="absolute -left-64 -top-64 w-128 h-128 rounded-full border border-gold-500/5 pointer-events-none" />
        <div className="absolute -right-64 -bottom-64 w-128 h-128 rounded-full border border-gold-500/5 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text block */}
          <div className="lg:col-span-7 space-y-6">
            <span className=" text-[11px] tracking-[0.25em] text-gold-400 uppercase flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-gold-400" />
              THE COVENANT OF DISCRETION
            </span>
            <h2 className="text-3xl sm:text-5xl text-white italic leading-tight">
              "We represent individuals who shape history. Our houses are the canvas of their legacies."
            </h2>
            <div className="h-[1.5px] w-20 bg-gold-400" />
            <p className="text-gray-400 text-sm leading-relaxed  max-w-xl">
              At AURA, we believe a home is a sovereign sanctuary. For twenty years, we have facilitated secure transactions of the world's most outstanding estates without leaving a trace of public exposure. 74% of our listings never reach public websites, cataloged instead in private cryptographic registries.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 text-[12px]  uppercase tracking-widest text-gold-200">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-gold-400 rounded-full" />
                <span>NDA Protected Tours</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-gold-400 rounded-full" />
                <span>Off-Shore Structuring</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-gold-400 rounded-full" />
                <span>Sovereign Security</span>
              </div>
            </div>
          </div>

          {/* Decorative Collage Block (Right Side) */}
          <div className="lg:col-span-5 relative aspect-[4/5] bg-black border border-gold-500/20 overflow-hidden rounded-sm shadow-[0_15px_40px_rgba(0,0,0,0.8)]">
            <div className="absolute inset-0 bg-black/20 z-10" />
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
              alt="Luxury Interior Golden Lounge"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            {/* Absolute positioning detail note */}
            <div className="absolute bottom-6 left-6 z-20 bg-black/80 backdrop-blur-md border border-gold-400/30 p-4 max-w-[240px] rounded-sm">
              <p className="italic text-[12px] text-gold-300">
                "The golden vein marble of La Maison d'Or, custom-designed to catch sunset light shafts."
              </p>
              <span className="block  text-[8px] text-gray-500 mt-2 uppercase">
                ARCHIVAL DETAIL 042
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. METRIC AND GLOBAL PERFORMANCE */}
      <section className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="text-center space-y-2">
          <span className=" text-[11px] tracking-[0.25em] text-gold-400 uppercase">
            ESTABLISHED CREDENTIALS
          </span>
          <h2 className="text-3xl sm:text-5xl text-white">
            Performance Statistics
          </h2>
          <p className="text-[12px] text-gray-500 max-w-lg mx-auto">
            A solid track record of financial discretion, coordinating major asset class transfers.
          </p>
        </div>

        <LuxuryStats />
      </section>

      {/* 5. IMMERSIVE VERIFIED TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="text-center space-y-2">
          <span className=" text-[11px] tracking-[0.25em] text-gold-400 uppercase">
            CLIENT REFERENCES
          </span>
          <h2 className="text-3xl sm:text-5xl text-white">
            Verified Sovereign Covenants
          </h2>
        </div>

        <Testimonials testimonials={testimonials} />
      </section>

      {/* 6. VIP CONCIERGE CALL TO ACTION */}
      <section className="max-w-5xl mx-auto px-6 text-center space-y-8 bg-gradient-to-b from-[#0d0d0d] to-[#070707] border border-gold-500/20 py-16 rounded-sm relative overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.8)]">
        {/* Subtle decorative gold line */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-400/55 to-transparent" />

        <div className="space-y-4 max-w-xl mx-auto">
          <span className=" text-[11px] tracking-[0.3em] text-gold-400 uppercase">
            PRIVATE MEMBERSHIP PORTAL
          </span>
          <h3 className="text-3xl sm:text-4xl text-white">
            Commence Private Inquiries
          </h3>
          <p className="text-[12px] text-gray-400 leading-relaxed  uppercase tracking-wider">
            If you wish to acquire or trade a million-dollar property, arrange private jet hosting, or schedule NDA site tours.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-[12px]  text-gold-300 pt-4">
          <span className="flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-gold-400" />
            +1 (310) 902-8800
          </span>
          <span className="text-gray-700">&bull;</span>
          <span className="flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-gold-400" />
            concierge@aura.realestate
          </span>
          <span className="text-gray-700">&bull;</span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-gold-400" />
            24/7 Global Dispatch
          </span>
        </div>

        <button
          onClick={() => onPageChange('contact')}
          className="bg-transparent hover:bg-gold-500/10 border border-gold-400 text-gold-300  text-[12px] tracking-[0.2em] uppercase py-3.5 px-8 rounded-sm transition-all cursor-pointer focus:outline-none"
        >
          INITIATE ACQUISITION FILE
        </button>
      </section>
    </div>
  );
}
