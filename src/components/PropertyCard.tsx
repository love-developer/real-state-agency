import React from 'react';
import { Maximize2, BedDouble, Bath, Ruler, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
  onSelect: (id: string) => void;
  key?: string;
}

export default function PropertyCard({ property, onSelect }: PropertyCardProps) {
  // Format price nicely as $32,500,000
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <motion.div
      id={`property-card-${property.id}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="group relative bg-[#090909] border border-gold-500/10 hover:border-gold-400/40 transition-all duration-700 overflow-hidden rounded-sm"
    >
      {/* Property Category Badge */}
      <div className="absolute top-4 left-4 z-10 bg-black/80 backdrop-blur-md border border-gold-400/30 px-3 py-1 text-[12px] tracking-[0.2em] text-gold-300 uppercase rounded-sm">
        {property.type}
      </div>

      {/* Yield Badge */}
      {property.investmentYield && (
        <div className="absolute top-4 right-4 z-10 bg-gold-950/90 border border-gold-400/50 px-2.5 py-1 text-[11px]  tracking-wider text-gold-300 uppercase rounded-sm">
          {property.investmentYield}
        </div>
      )}

      {/* Hero Image Block */}
      <div className="relative aspect-[4/3] overflow-hidden cursor-pointer" onClick={() => onSelect(property.id)}>
        {/* Subtle hover zoom and overlay shine */}
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-all duration-700 z-5" />
        <motion.img
          src={property.image}
          alt={property.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover origin-center transition-transform duration-1000 ease-out group-hover:scale-110"
        />
        
        {/* Luxury Gold Reflection Effect */}
        <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] bg-gradient-to-r from-transparent via-gold-300/10 to-transparent transition-all duration-1000 ease-in-out pointer-events-none z-6" />
      </div>

      {/* Info Block */}
      <div className="p-6 space-y-4">
        {/* Geographic location */}
        <div className="flex items-center justify-between">
          <p className=" text-[12px] tracking-[0.25em] text-gold-400 uppercase">
            {property.location}
          </p>
          <span className=" text-[11px] text-gray-500">
            Est. {property.yearBuilt}
          </span>
        </div>

        {/* Title */}
        <h3
          onClick={() => onSelect(property.id)}
          className="text-2xl text-white group-hover:text-gold-300 transition-colors cursor-pointer tracking-wide line-clamp-1"
        >
          {property.title}
        </h3>

        {/* Price Tag */}
        <div className="flex items-baseline justify-between pt-1">
          <span className=" text-xl font-light text-gold-300 tracking-tight">
            {formatPrice(property.price)}
          </span>
          <span className="text-[11px] text-gray-500 tracking-[0.1em] uppercase">
            Sovereign Deeded
          </span>
        </div>

        {/* Divider */}
        <div className="h-[1px] w-full bg-gold-500/10" />

        {/* Metrics Grid */}
        <div className="grid grid-cols-3 gap-2 py-1 text-gray-400  text-[11px]">
          <div className="flex items-center gap-1.5 justify-start">
            <BedDouble className="w-3.5 h-3.5 text-gold-400/70" />
            <span>{property.beds} <span className="text-gray-600 text-[9px]">BDS</span></span>
          </div>
          <div className="flex items-center gap-1.5 justify-center">
            <Bath className="w-3.5 h-3.5 text-gold-400/70" />
            <span>{property.baths} <span className="text-gray-600 text-[9px]">BTH</span></span>
          </div>
          <div className="flex items-center gap-1.5 justify-end">
            <Ruler className="w-3.5 h-3.5 text-gold-400/70" />
            <span>{new Intl.NumberFormat().format(property.sqft)} <span className="text-gray-600 text-[9px]">SF</span></span>
          </div>
        </div>

        {/* Action Button */}
        <button
          id={`view-details-btn-${property.id}`}
          onClick={() => onSelect(property.id)}
          className="w-full flex items-center justify-center gap-2 border border-gold-500/10 group-hover:border-gold-400/40 group-hover:bg-gold-500/5 py-3 text-[12px] tracking-[0.25em] text-gray-400 group-hover:text-gold-300 transition-all duration-500 uppercase rounded-sm cursor-pointer"
        >
          <span>ACQUISITION DETAIL</span>
          <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
}
