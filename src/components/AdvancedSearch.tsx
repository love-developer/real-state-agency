import React, { useState } from 'react';
import { Search, SlidersHorizontal, ChevronDown, ChevronUp, RefreshCw, Star } from 'lucide-react';
import { SearchFilters } from '../types';

interface AdvancedSearchProps {
  filters: SearchFilters;
  onFilterChange: (filters: SearchFilters) => void;
  neighborhoods: string[];
}

const AMENITY_OPTIONS = [
  'Helipad Access',
  'Infinity Pool Edge',
  'Superyacht Dock Accommodation',
  'Private Commercial Grade Spa',
  'Wine Tower',
  'Direct Ski-in, Ski-out Private Trail',
  'Direct Beach Access',
  '360-degree Skyline Vistas',
  'Gated Sovereign Borders'
];

export default function AdvancedSearch({ filters, onFilterChange, neighborhoods }: AdvancedSearchProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({ ...filters, query: e.target.value });
  };

  const handleTypeChange = (type: string) => {
    onFilterChange({ ...filters, type: type === 'All' ? '' : type });
  };

  const handlePriceChange = (min: number, max: number) => {
    onFilterChange({ ...filters, minPrice: min, maxPrice: max });
  };

  const handleBedsChange = (beds: string) => {
    onFilterChange({ ...filters, beds: beds === 'Any' ? '' : beds });
  };

  const handleNeighborhoodChange = (neigh: string) => {
    onFilterChange({ ...filters, neighborhood: neigh === 'All' ? '' : neigh });
  };

  const handleAmenityToggle = (amenity: string) => {
    const updatedAmenities = filters.amenities.includes(amenity)
      ? filters.amenities.filter((a) => a !== amenity)
      : [...filters.amenities, amenity];
    onFilterChange({ ...filters, amenities: updatedAmenities });
  };

  const resetFilters = () => {
    onFilterChange({
      query: '',
      type: '',
      minPrice: 5000000,
      maxPrice: 150000000,
      beds: '',
      neighborhood: '',
      amenities: []
    });
  };

  const formatPriceLabel = (price: number) => {
    return `$${(price / 1000000).toFixed(1)}M`;
  };

  return (
    <div id="advanced-search-container" className="bg-[#080808] border border-gold-500/10 p-5 rounded-sm space-y-4">
      {/* Search Bar Row */}
      <div className="flex flex-col md:flex-row gap-4">
        {/* Main query text field */}
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-400" />
          <input
            type="text"
            value={filters.query}
            onChange={handleTextChange}
            placeholder="Search by keywords (e.g. glass, obsidian, cliff, spa...)"
            className="w-full bg-black/60 border border-white/5 focus:border-gold-400 text-sm py-3.5 pl-12 pr-4 text-white placeholder-gray-600 rounded-sm focus:outline-none transition-colors font-sans"
          />
        </div>

        {/* Quick Type Selection */}
        <div className="flex gap-2 shrink-0">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className={`px-5 py-3.5 border text-[12px] tracking-[0.15em] uppercase rounded-sm flex items-center gap-2 transition-all cursor-pointer focus:outline-none ${
              isExpanded
                ? 'border-gold-400 bg-gold-500/10 text-gold-300'
                : 'border-white/5 bg-black/40 text-gray-400 hover:border-white/10 hover:text-white'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>ADVANCED FILTERS</span>
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          {/* Quick Clear Reset */}
          {(filters.query || filters.type || filters.beds || filters.neighborhood || filters.amenities.length > 0 || filters.minPrice > 5000000 || filters.maxPrice < 150000000) && (
            <button
              onClick={resetFilters}
              className="p-3.5 border border-red-950 bg-red-950/10 text-red-400 hover:bg-red-900/20 rounded-sm transition-all focus:outline-none cursor-pointer"
              title="Reset Search"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Expanded Luxury Filters section */}
      {isExpanded && (
        <div id="expanded-search-filters" className="pt-4 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-gray-400">
          {/* Property Type Category dropdown */}
          <div className="space-y-2">
            <label className="block text-[12px]   uppercase tracking-widest text-gold-400">
              PROPERTY CLASSIFICATION
            </label>
            <div className="flex flex-wrap gap-1.5">
              {['All', 'Mansion', 'Penthouse', 'Villa', 'Estate'].map((t) => (
                <button
                  key={t}
                  onClick={() => handleTypeChange(t)}
                  className={`px-3 py-1.5 text-[12px]   uppercase rounded-sm border transition-all cursor-pointer focus:outline-none ${
                    (t === 'All' && !filters.type) || filters.type === t
                      ? 'border-gold-500/50 bg-gold-950/20 text-gold-300'
                      : 'border-white/5 bg-black/40 hover:border-white/10'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Bedrooms Selector */}
          <div className="space-y-2">
            <label className="block text-[12px]   uppercase tracking-widest text-gold-400">
              MINIMUM CHAMBERS (BEDS)
            </label>
            <div className="grid grid-cols-5 gap-1 text-center   text-[10px]">
              {['Any', '4', '5', '6', '8'].map((b) => (
                <button
                  key={b}
                  onClick={() => handleBedsChange(b)}
                  className={`py-2 rounded-sm border transition-all cursor-pointer focus:outline-none ${
                    (b === 'Any' && !filters.beds) || filters.beds === b
                      ? 'border-gold-500/50 bg-gold-950/20 text-gold-300'
                      : 'border-white/5 bg-black/40 hover:border-white/10'
                  }`}
                >
                  {b === 'Any' ? 'Any' : `${b}+`}
                </button>
              ))}
            </div>
          </div>

          {/* Geographic Jurisdictions */}
          <div className="space-y-2">
            <label className="block text-[12px]   uppercase tracking-widest text-gold-400">
              LOCATED DISTRICTS
            </label>
            <div className="flex flex-wrap gap-1.5">
              {['All', ...neighborhoods].map((neigh) => (
                <button
                  key={neigh}
                  onClick={() => handleNeighborhoodChange(neigh)}
                  className={`px-2.5 py-1.5 text-[12px]   uppercase rounded-sm border transition-all cursor-pointer focus:outline-none ${
                    (neigh === 'All' && !filters.neighborhood) || filters.neighborhood === neigh
                      ? 'border-gold-500/50 bg-gold-950/20 text-gold-300'
                      : 'border-white/5 bg-black/40 hover:border-white/10'
                  }`}
                >
                  {neigh}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-[12px]   uppercase tracking-widest text-gold-400">
              <span>ACQUISITION RANGE</span>
              <span className="text-gold-200">
                {formatPriceLabel(filters.minPrice)} - {formatPriceLabel(filters.maxPrice)}
              </span>
            </div>
            <div className="flex items-center gap-2 pt-2">
              <input
                type="range"
                min={5000000}
                max={150000000}
                step={5000000}
                value={filters.minPrice}
                onChange={(e) => handlePriceChange(Number(e.target.value), filters.maxPrice)}
                className="w-1/2 accent-gold-500 bg-[#111] h-1 rounded-lg appearance-none cursor-pointer"
              />
              <input
                type="range"
                min={5000000}
                max={150000000}
                step={5000000}
                value={filters.maxPrice}
                onChange={(e) => handlePriceChange(filters.minPrice, Number(e.target.value))}
                className="w-1/2 accent-gold-500 bg-[#111] h-1 rounded-lg appearance-none cursor-pointer"
              />
            </div>
            <div className="flex justify-between text-[8px]   text-gray-600 mt-1">
              <span>$5.0M</span>
              <span>$75.0M</span>
              <span>$150.0M</span>
            </div>
          </div>

          {/* Luxury Amenity checklist span full width */}
          <div className="md:col-span-2 lg:col-span-4 border-t border-white/5 pt-4 space-y-2">
            <label className="block text-[12px]   uppercase tracking-widest text-gold-400 mb-2">
              EXQUISITE AMENITY SPECIFICATIONS
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {AMENITY_OPTIONS.map((am) => {
                const isSelected = filters.amenities.includes(am);
                return (
                  <button
                    key={am}
                    onClick={() => handleAmenityToggle(am)}
                    className={`flex items-center gap-2 text-left px-3 py-2 border rounded-sm text-[11px] tracking-wide transition-all focus:outline-none cursor-pointer ${
                      isSelected
                        ? 'border-gold-500 bg-gold-950/15 text-gold-300'
                        : 'border-white/5 bg-black/40 hover:border-white/10 text-gray-400 hover:text-white'
                    }`}
                  >
                    <Star className={`w-3 h-3 ${isSelected ? 'fill-gold-400 text-gold-400' : 'text-gray-600'}`} />
                    <span className="line-clamp-1">{am}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
