import React, { useState, useEffect } from 'react';
import { MapPin, Globe, ZoomIn, ZoomOut, Navigation, Compass, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Property } from '../types';

interface InteractiveMapProps {
  properties: Property[];
  onSelectProperty: (id: string) => void;
}

export default function InteractiveMap({ properties, onSelectProperty }: InteractiveMapProps) {
  const [selectedPin, setSelectedPin] = useState<Property | null>(null);
  const [activeRegion, setActiveRegion] = useState<'all' | 'California' | 'New York' | 'Europe' | 'Colorado'>('all');
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Reset or select default pin
  useEffect(() => {
    if (properties.length > 0) {
      setSelectedPin(properties[0]);
    }
  }, [properties]);

  // Regions list
  const regions = [
    { name: 'Global Portfolios', id: 'all' },
    { name: 'California Coast', id: 'California' },
    { name: 'Manhattan', id: 'New York' },
    { name: 'Alpine Retreats', id: 'Colorado' },
    { name: 'Monaco Riviera', id: 'Europe' }
  ];

  // Filter properties by region
  const filteredProperties = properties.filter((prop) => {
    if (activeRegion === 'all') return true;
    if (activeRegion === 'California') return prop.location.includes('California');
    if (activeRegion === 'New York') return prop.location.includes('New York');
    if (activeRegion === 'Europe') return prop.location.includes('Monaco');
    if (activeRegion === 'Colorado') return prop.location.includes('Aspen');
    return true;
  });

  // Handle zooming
  const handleZoom = (factor: number) => {
    setZoomLevel((prev) => Math.max(1, Math.min(3, prev + factor)));
  };

  // Quick focus to a property
  const focusProperty = (prop: Property) => {
    setSelectedPin(prop);
    // Pan offset simulation relative to the map center
    const targetX = (50 - prop.mapX) * 2 * zoomLevel;
    const targetY = (50 - prop.mapY) * 2 * zoomLevel;
    setPanOffset({ x: targetX, y: targetY });
  };

  return (
    <div className="relative bg-[#080808] border border-gold-500/10 rounded-sm overflow-hidden p-6 lg:p-8">
      {/* Editorial Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 border-b border-white/5 pb-6">
        <div>
          <span className=" text-[12px] tracking-[0.3em] text-gold-400 uppercase flex items-center gap-2">
            <Compass className="w-3 h-3 text-gold-400 animate-spin" />
            CARTOGRAPHY ENGINE
          </span>
          <h3 className="text-3xl text-white mt-1">
            Interactive Global Hotspots
          </h3>
          <p className="text-[12px] text-gray-500 mt-1 max-w-lg">
            A comprehensive, custom blueprint mapping of key transactional jurisdictions for vetted clients.
          </p>
        </div>

        {/* Region Filter Selector */}
        <div className="flex flex-wrap gap-2">
          {regions.map((reg) => (
            <button
              key={reg.id}
              onClick={() => {
                setActiveRegion(reg.id as any);
                setZoomLevel(1);
                setPanOffset({ x: 0, y: 0 });
              }}
              className={`px-4 py-2 text-[12px] tracking-[0.15em] uppercase rounded-sm border transition-all cursor-pointer focus:outline-none ${
                activeRegion === reg.id
                  ? 'bg-gold-500/20 border-gold-400 text-gold-300'
                  : 'bg-black/40 border-white/5 text-gray-400 hover:border-gold-500/30 hover:text-white'
              }`}
            >
              {reg.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Listing Selector (4 Cols) */}
        <div className="lg:col-span-4 space-y-3 max-h-[500px] overflow-y-auto pr-2">
          <p className="text-[12px] tracking-[0.2em] text-gray-500 uppercase pb-1 border-b border-white/5">
            LOCATED RESERVES ({filteredProperties.length})
          </p>
          <div className="space-y-2">
            {filteredProperties.map((prop) => (
              <button
                key={prop.id}
                onClick={() => focusProperty(prop)}
                className={`w-full text-left p-4 rounded-sm border transition-all duration-300 focus:outline-none cursor-pointer flex justify-between items-center ${
                  selectedPin?.id === prop.id
                    ? 'bg-gold-950/25 border-gold-500/40 shadow-[0_0_15px_rgba(196,145,55,0.05)]'
                    : 'bg-[#0b0b0b] border-white/5 hover:border-gold-500/20'
                }`}
              >
                <div className="space-y-1 pr-4">
                  <p className=" text-[11px] tracking-widest text-gold-400 uppercase">
                    {prop.location}
                  </p>
                  <h4 className="text-sm text-white font-medium">
                    {prop.title}
                  </h4>
                  <p className=" text-[12px] text-gold-200">
                    {new Intl.NumberFormat('en-US', {
                      style: 'currency',
                      currency: 'USD',
                      maximumFractionDigits: 0
                    }).format(prop.price)}
                  </p>
                </div>
                <div className={`w-2 h-2 rounded-full ${selectedPin?.id === prop.id ? 'bg-gold-400 animate-ping' : 'bg-gray-700'}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Map Container Area (8 Cols) */}
        <div className="lg:col-span-8 relative min-h-[400px] lg:min-h-[500px] bg-[#030303] border border-gold-500/10 rounded-sm overflow-hidden flex items-center justify-center">
          {/* Map Vector Graphic Background */}
          <div
            className="absolute inset-0 transition-transform duration-700 ease-out"
            style={{
              transform: `scale(${zoomLevel}) translate(${panOffset.x / zoomLevel}px, ${panOffset.y / zoomLevel}px)`,
              backgroundImage: `
                radial-gradient(circle at 1px 1px, rgba(196, 145, 55, 0.08) 1px, transparent 0),
                radial-gradient(circle at 2px 2px, rgba(255,255,255,0.02) 1px, transparent 0)
              `,
              backgroundSize: '30px 30px, 150px 150px'
            }}
          >
            {/* Custom SVG Blueprint contours to represent simulated high-end land typography */}
            <svg className="absolute inset-0 w-full h-full opacity-10" pointerEvents="none">
              <path d="M 50,100 Q 250,150 450,100 T 850,100" fill="none" stroke="#c49137" strokeWidth="1" />
              <path d="M 100,200 Q 350,220 600,200 T 1100,200" fill="none" stroke="#c49137" strokeWidth="1" />
              <path d="M 10,350 Q 400,300 700,350 T 1300,350" fill="none" stroke="#c49137" strokeWidth="1" />
              <path d="M 80,450 Q 500,490 850,450 T 1400,450" fill="none" stroke="#c49137" strokeWidth="1" strokeDasharray="5,5" />
              
              {/* Compass grid circle */}
              <circle cx="50%" cy="50%" r="150" fill="none" stroke="#c49137" strokeWidth="0.5" strokeDasharray="4,8" />
              <circle cx="50%" cy="50%" r="250" fill="none" stroke="#c49137" strokeWidth="0.5" strokeDasharray="2,4" />
            </svg>

            {/* Glowing Map pins */}
            {filteredProperties.map((prop) => (
              <button
                key={prop.id}
                onClick={() => setSelectedPin(prop)}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none group/pin z-20"
                style={{ left: `${prop.mapX}%`, top: `${prop.mapY}%` }}
              >
                {/* Ping glow ring */}
                <div className={`absolute -inset-4 rounded-full transition-all duration-500 scale-70 group-hover/pin:scale-110 opacity-30 ${
                  selectedPin?.id === prop.id ? 'bg-gold-500/20 border border-gold-400/40 animate-pulse' : 'bg-transparent'
                }`} />

                {/* Marker body */}
                <div className={`relative flex items-center justify-center p-2 rounded-full border transition-all duration-300 ${
                  selectedPin?.id === prop.id
                    ? 'bg-gold-400 border-gold-300 text-black shadow-[0_0_20px_#c49137]'
                    : 'bg-black border-gold-500/40 text-gold-400 hover:border-gold-300'
                }`}>
                  <MapPin className="w-3.5 h-3.5" />
                </div>

                {/* Micro tooltip label */}
                <span className="absolute left-full ml-2 top-1/2 -translate-y-1/2 bg-black/90 border border-gold-500/30 px-2 py-0.5 rounded-sm text-[8px]  tracking-wider text-gold-300 uppercase whitespace-nowrap opacity-0 group-hover/pin:opacity-100 transition-opacity z-30">
                  {prop.title}
                </span>
              </button>
            ))}
          </div>

          {/* Compass Rose overlay decoration */}
          <div className="absolute top-4 left-4 z-10 bg-black/80 border border-white/5 p-2 rounded-sm text-[11px] text-gray-500  tracking-widest flex items-center gap-1.5">
            <Compass className="w-3 h-3 text-gold-400 animate-spin" style={{ animationDuration: '40s' }} />
            <span>N 34.0736° W 118.4004°</span>
          </div>

          {/* Controls Overlay */}
          <div className="absolute bottom-4 right-4 z-10 flex gap-1.5">
            <button
              onClick={() => handleZoom(0.25)}
              className="p-2.5 bg-black/80 border border-white/10 hover:border-gold-400 hover:text-gold-300 transition-all text-gray-400 rounded-sm focus:outline-none cursor-pointer"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => handleZoom(-0.25)}
              className="p-2.5 bg-black/80 border border-white/10 hover:border-gold-400 hover:text-gold-300 transition-all text-gray-400 rounded-sm focus:outline-none cursor-pointer"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => {
                setZoomLevel(1);
                setPanOffset({ x: 0, y: 0 });
              }}
              className="p-2.5 bg-black/80 border border-white/10 hover:border-gold-400 hover:text-gold-300 transition-all text-gray-400 rounded-sm focus:outline-none cursor-pointer"
              title="Reset View"
            >
              <Navigation className="w-3.5 h-3.5 rotate-45" />
            </button>
          </div>

          {/* Bottom Floating Hover card (AnimatePresence) */}
          <AnimatePresence>
            {selectedPin && (
              <motion.div
                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 15, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="absolute bottom-4 left-4 right-4 lg:right-auto lg:w-96 bg-black/90 backdrop-blur-md border border-gold-400/40 p-4 rounded-sm shadow-[0_15px_40px_rgba(0,0,0,0.9)] z-25 flex gap-4"
              >
                <div className="w-24 h-24 rounded-sm overflow-hidden shrink-0 border border-white/10">
                  <img
                    src={selectedPin.image}
                    alt={selectedPin.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <p className=" text-[8px] tracking-[0.2em] text-gold-400 uppercase leading-none">
                      {selectedPin.location}
                    </p>
                    <h4 className="text-base text-white mt-1 leading-tight line-clamp-1">
                      {selectedPin.title}
                    </h4>
                    <p className=" text-[13px] text-gold-300 font-light mt-0.5">
                      {new Intl.NumberFormat('en-US', {
                        style: 'currency',
                        currency: 'USD',
                        maximumFractionDigits: 0
                      }).format(selectedPin.price)}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className=" text-[11px] text-gray-500 uppercase">
                      {selectedPin.beds} BD &bull; {selectedPin.baths} BA &bull; {selectedPin.sqft} SF
                    </span>
                    <button
                      onClick={() => onSelectProperty(selectedPin.id)}
                      className="text-gold-400 hover:text-gold-300 text-[11px] tracking-[0.15em] uppercase border-b border-gold-500/20 hover:border-gold-400 pb-0.5 transition-all cursor-pointer focus:outline-none"
                    >
                      EXPLORE
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
