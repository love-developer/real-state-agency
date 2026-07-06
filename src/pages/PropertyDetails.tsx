import React, { useState, useEffect } from 'react';
import { Property, Agent } from '../types';
import { BedDouble, Bath, Ruler, Landmark, Calendar, Phone, Mail, Award, CheckCircle2, ChevronLeft, ChevronRight, Video, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import MortgageCalculator from '../components/MortgageCalculator';
import VideoTourModal from '../components/VideoTourModal';

interface PropertyDetailsProps {
  property: Property;
  agent: Agent;
  onBack: () => void;
}

export default function PropertyDetails({ property, agent, onBack }: PropertyDetailsProps) {
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [immersiveMode, setImmersiveMode] = useState(false);

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [property.id]);

  const handlePrevImg = () => {
    setActiveImgIndex((prev) => (prev === 0 ? property.gallery.length - 1 : prev - 1));
  };

  const handleNextImg = () => {
    setActiveImgIndex((prev) => (prev === property.gallery.length - 1 ? 0 : prev + 1));
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);
  };

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Private viewing appointment request submitted for ${property.title}. ${agent.name} will contact your representative within 2 hours.`);
  };

  return (
    <div id="property-details-root" className="max-w-7xl mx-auto px-6 py-24 space-y-16">
      {/* 1. Navigation back button */}
      <div className="flex justify-between items-center border-b border-white/5 pb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gold-400 hover:text-gold-300 text-[12px] tracking-[0.2em] uppercase transition-all cursor-pointer focus:outline-none"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK TO DIRECTORY</span>
        </button>
        <span className="  text-[11px] text-gray-500 uppercase">
          ASSET REGISTRY ID: {property.id.toUpperCase()}
        </span>
      </div>

      {/* 2. Top Title and Price Block */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2">
          <p className="  text-[12px] tracking-[0.3em] text-gold-400 uppercase">
            {property.location} &bull; Est. {property.yearBuilt}
          </p>
          <h2 className="text-3xl sm:text-5xl text-white font-medium tracking-wide">
            {property.title}
          </h2>
        </div>
        <div className="lg:text-right space-y-1">
          <p className="text-[12px]   text-gray-500 tracking-[0.2em] uppercase">
            ESTATE EVALUATION
          </p>
          <h3 className="text-3xl sm:text-4xl text-gold-300 tracking-tight font-light">
            {formatCurrency(property.price)}
          </h3>
          <span className="block   text-[11px] text-gold-400/80 uppercase">
            Fully Deeded Sovereign Listing
          </span>
        </div>
      </div>

      {/* 3. Immersive Interactive Gallery */}
      <section className="space-y-4">
        <div className="relative aspect-[16/9] w-full bg-black border border-gold-500/10 rounded-sm overflow-hidden group">
          {/* Main Display Image */}
          <img
            src={property.gallery[activeImgIndex]}
            alt={`${property.title} View`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-1000 origin-center"
          />

          {/* Video Play Overlay Button */}
          <div className="absolute inset-0 bg-black/15 flex items-center justify-center z-10">
            <button
              onClick={() => setIsVideoOpen(true)}
              className="p-5 sm:p-6 bg-gold-400 hover:bg-gold-300 text-black rounded-full hover:scale-110 transition-all duration-300 flex items-center justify-center shadow-[0_0_30px_rgba(196,145,55,0.4)] cursor-pointer focus:outline-none"
              title="Commence 4K Drone Tour"
            >
              <Video className="w-6 h-6 sm:w-7 sm:h-7 animate-pulse" />
            </button>
          </div>

          {/* Left / Right arrows */}
          <button
            onClick={handlePrevImg}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/70 hover:bg-gold-500/20 border border-white/5 hover:border-gold-400 text-white rounded-sm transition-all focus:outline-none z-20 cursor-pointer"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNextImg}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/70 hover:bg-gold-500/20 border border-white/5 hover:border-gold-400 text-white rounded-sm transition-all focus:outline-none z-20 cursor-pointer"
            aria-label="Next Slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Top indicators */}
          <div className="absolute top-4 right-4 z-20 bg-black/80 border border-white/5 px-3 py-1 text-[12px]   text-gold-300 uppercase rounded-sm">
            {activeImgIndex + 1} / {property.gallery.length} PHOTOS
          </div>
        </div>

        {/* Thumbnail Selector Grid */}
        <div className="grid grid-cols-4 gap-4">
          {property.gallery.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveImgIndex(idx)}
              className={`aspect-[4/3] rounded-sm overflow-hidden border transition-all cursor-pointer focus:outline-none ${
                activeImgIndex === idx
                  ? 'border-gold-400 scale-[0.98] shadow-[0_0_15px_rgba(196,145,55,0.2)]'
                  : 'border-white/5 opacity-50 hover:opacity-80'
              }`}
            >
              <img src={img} alt="Thumbnail view" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </section>

      {/* 4. Details Info Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-6">
        {/* Left main info column (8 Cols) */}
        <div className="lg:col-span-8 space-y-10">
          {/* Main Description */}
          <div className="space-y-4">
            <h4 className="text-2xl text-white font-medium uppercase tracking-wide">
              Architectural Pedigree
            </h4>
            <p className="text-gray-300 text-sm leading-relaxed font-light">
              {property.description}
            </p>
          </div>

          {/* Divider */}
          <div className="h-[1px] w-full bg-white/5" />

          {/* Core metrics bar */}
          <div className="grid grid-cols-3 gap-6 bg-[#080808] border border-white/5 p-6 rounded-sm text-center">
            <div className="space-y-1">
              <span className="block   text-[11px] text-gray-500 uppercase tracking-widest">
                CHAMBER SUITES
              </span>
              <div className="flex items-center justify-center gap-2 text-gold-300">
                <BedDouble className="w-4 h-4 text-gold-400" />
                <span className="text-[14px] md:text-xl font-medium">{property.beds} Bedrooms</span>
              </div>
            </div>
            <div className="space-y-1 border-x border-white/5">
              <span className="block   text-[11px] text-gray-500 uppercase tracking-widest">
                POWDER ROOMS
              </span>
              <div className="flex items-center justify-center gap-2 text-gold-300">
                <Bath className="w-4 h-4 text-gold-400" />
                <span className="text-[14px] md:text-xl font-medium">{property.baths} Bathrooms</span>
              </div>
            </div>
            <div className="space-y-1">
              <span className="block   text-[11px] text-gray-500 uppercase tracking-widest">
                COVERED SURFACE
              </span>
              <div className="flex items-center justify-center gap-2 text-gold-300">
                <Ruler className="w-4 h-4 text-gold-400" />
                <span className="text-[14px] md:text-xl font-medium">
                  {new Intl.NumberFormat().format(property.sqft)} SQFT
                </span>
              </div>
            </div>
          </div>

          {/* Features check list */}
          <div className="space-y-4">
            <h4 className="text-2xl text-white font-medium uppercase tracking-wide">
              Exquisite Provisions
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {property.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 bg-black/40 border border-white/5 p-4 rounded-sm hover:border-gold-500/20 transition-all duration-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" />
                  <span className="text-[12px] sm:text-sm text-gray-300 uppercase tracking-wider font-light">
                    {feat}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right agent form sidebar (4 Cols) */}
        <div className="lg:col-span-4 space-y-8">
          {/* Agent portrait and card block */}
          <div className="bg-[#080808] border border-gold-500/15 p-6 rounded-sm space-y-6 shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
            <h4 className="  text-[11px] tracking-[0.25em] text-gold-400 uppercase border-b border-white/5 pb-3">
              MANAGING ADVISOR
            </h4>
            <div className="flex gap-4">
              <div className="w-20 h-20 rounded-sm overflow-hidden shrink-0 border border-gold-500/20">
                <img src={agent.image} alt={agent.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-1">
                <h5 className="text-[14px] text-white font-medium">{agent.name}</h5>
                <p className="text-[12px] text-gold-300 tracking-wide uppercase leading-tight">
                  {agent.title}
                </p>
                <div className="flex items-center gap-1.5 pt-1 text-[12px]   text-gray-500">
                  <Award className="w-3 h-3 text-gold-400" />
                  <span>Rating: {agent.rating} / 5.0</span>
                </div>
              </div>
            </div>

            <p className="text-[12px] text-gray-400 leading-relaxed">
              {agent.bio}
            </p>

            <div className="space-y-3 pt-2 text-[12px]   text-gold-200 border-t border-white/5">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-gold-400" />
                <span>{agent.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-gold-400" />
                <span>{agent.email}</span>
              </div>
            </div>

            {/* Direct NDA scheduling request form */}
            <form onSubmit={handleScheduleSubmit} className="space-y-4 pt-4 border-t border-white/5">
              <p className="text-[12px]   text-gray-500 uppercase tracking-widest text-center">
                INITIATE VIEWING NDA
              </p>
              <div className="space-y-2">
                <input
                  type="text"
                  required
                  placeholder="Vetted Representative Name"
                  className="w-full bg-[#030303] border border-white/5 focus:border-gold-400 text-[12px] py-2.5 px-3 rounded-sm text-white focus:outline-none placeholder-gray-700"
                />
                <input
                  type="email"
                  required
                  placeholder="Discreet Escrow Email"
                  className="w-full bg-[#030303] border border-white/5 focus:border-gold-400 text-[12px] py-2.5 px-3 rounded-sm text-white focus:outline-none placeholder-gray-700"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-black text-[12px] tracking-[0.2em] uppercase py-3 rounded-sm font-semibold transition-all shadow-md cursor-pointer focus:outline-none"
              >
                REQUEST EXCLUSIVE VETTING
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 5. Integrated Mortgage Leverages */}
      <section className="space-y-6 pt-8">
        <div className="flex items-center gap-2">
          <Landmark className="w-5 h-5 text-gold-400" />
          <h4 className="text-2xl text-white font-medium uppercase tracking-wide">
            Interactive Financial Curation
          </h4>
        </div>
        <MortgageCalculator initialPrice={property.price} />
      </section>

      {/* 6. Cinematic Tour Video Modal Trigger container */}
      <VideoTourModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        videoUrl={property.videoUrl}
        propertyTitle={property.title}
      />
    </div>
  );
}
