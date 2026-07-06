import React, { useState } from 'react';
import { Property, SearchFilters } from '../types';
import AdvancedSearch from '../components/AdvancedSearch';
import InteractiveMap from '../components/InteractiveMap';
import PropertyCard from '../components/PropertyCard';
import { LayoutGrid, Map as MapIcon, SlidersHorizontal, EyeOff } from 'lucide-react';
import { motion } from 'motion/react';

interface PropertiesProps {
  properties: Property[];
  onSelectProperty: (id: string) => void;
}

export default function Properties({ properties, onSelectProperty }: PropertiesProps) {
  // Filters State
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    type: '',
    minPrice: 5000000,
    maxPrice: 150000000,
    beds: '',
    neighborhood: '',
    amenities: []
  });

  const [activeTab, setActiveTab] = useState<'grid' | 'map'>('grid');

  // Extract unique neighborhoods for filtering dropdown
  const neighborhoods = Array.from(new Set(properties.map((p) => p.neighborhood)));

  // Filter listings based on user options
  const filteredListings = properties.filter((prop) => {
    // 1. Text Query
    if (filters.query) {
      const q = filters.query.toLowerCase();
      const matchTitle = prop.title.toLowerCase().includes(q);
      const matchDesc = prop.description.toLowerCase().includes(q);
      const matchLoc = prop.location.toLowerCase().includes(q);
      const matchType = prop.type.toLowerCase().includes(q);
      const matchFeatures = prop.features.some((f) => f.toLowerCase().includes(q));
      if (!matchTitle && !matchDesc && !matchLoc && !matchType && !matchFeatures) {
        return false;
      }
    }

    // 2. Property Type
    if (filters.type && prop.type !== filters.type) {
      return false;
    }

    // 3. Price Limits
    if (prop.price < filters.minPrice || prop.price > filters.maxPrice) {
      return false;
    }

    // 4. Minimum Beds
    if (filters.beds && prop.beds < Number(filters.beds)) {
      return false;
    }

    // 5. Neighborhood
    if (filters.neighborhood && prop.neighborhood !== filters.neighborhood) {
      return false;
    }

    // 6. Amenities
    if (filters.amenities.length > 0) {
      const hasAll = filters.amenities.every((am) => prop.features.includes(am));
      if (!hasAll) return false;
    }

    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 space-y-12">
      {/* 1. Header Column */}
      <div className="border-b border-white/5 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="  text-[12px] tracking-[0.3em] text-gold-400 uppercase">
            AURA SECURE CATALOG
          </span>
          <h2 className="text-4xl sm:text-5xl text-white mt-2">
            Luxury Portfolios
          </h2>
          <p className="text-[14px] text-gray-500 mt-1">
            Displaying {filteredListings.length} of {properties.length} verified estate reserves globally.
          </p>
        </div>

        {/* Grid / Map toggle */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('grid')}
            className={`px-4 py-2.5 text-[12px] tracking-[0.15em] uppercase rounded-sm border transition-all cursor-pointer focus:outline-none flex items-center gap-2 ${
              activeTab === 'grid'
                ? 'bg-gold-500/20 border-gold-400 text-gold-300'
                : 'bg-black/40 border-white/5 text-gray-400 hover:border-gold-500/30 hover:text-white'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>LIST VIEW</span>
          </button>
          <button
            onClick={() => setActiveTab('map')}
            className={`px-4 py-2.5 text-[12px] tracking-[0.15em] uppercase rounded-sm border transition-all cursor-pointer focus:outline-none flex items-center gap-2 ${
              activeTab === 'map'
                ? 'bg-gold-500/20 border-gold-400 text-gold-300'
                : 'bg-black/40 border-white/5 text-gray-400 hover:border-gold-500/30 hover:text-white'
            }`}
          >
            <MapIcon className="w-3.5 h-3.5" />
            <span>INTERACTIVE MAP</span>
          </button>
        </div>
      </div>

      {/* 2. Premium Search bar and filters */}
      <AdvancedSearch
        filters={filters}
        onFilterChange={setFilters}
        neighborhoods={neighborhoods}
      />

      {/* 3. Render Area */}
      {activeTab === 'map' ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <InteractiveMap
            properties={filteredListings}
            onSelectProperty={onSelectProperty}
          />
        </motion.div>
      ) : (
        <div className="space-y-8">
          {filteredListings.length === 0 ? (
            <div className="text-center py-20 border border-gold-500/10 rounded-sm bg-[#080808] space-y-4">
              <div className="p-4 bg-black border border-white/5 w-fit mx-auto rounded-sm">
                <EyeOff className="w-6 h-6 text-gold-400" />
              </div>
              <h3 className="text-2xl text-white">No Matching Reserves</h3>
              <p className="text-[12px] text-gray-500 max-w-sm mx-auto font-sans">
                No properties matching your specific criteria are publicly registered. Contact our Private Managing Partners to scan off-market listings.
              </p>
              <button
                onClick={() => setFilters({
                  query: '',
                  type: '',
                  minPrice: 5000000,
                  maxPrice: 150000000,
                  beds: '',
                  neighborhood: '',
                  amenities: []
                })}
                className="mt-2 text-[12px] tracking-[0.15em] uppercase text-gold-300 border-b border-gold-500/20 hover:border-gold-400 pb-0.5 transition-colors focus:outline-none cursor-pointer"
              >
                CLEAR FILTER CRITERIA
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredListings.map((prop) => (
                <PropertyCard
                  key={prop.id}
                  property={prop}
                  onSelect={onSelectProperty}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
