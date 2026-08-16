import React from 'react';
import { Search, SlidersHorizontal, DollarSign, Star, Check, RotateCcw } from 'lucide-react';
import type { ActiveFilters, FacilityType } from '../types';

interface FilterBarProps {
  filters: ActiveFilters;
  setFilters: React.Dispatch<React.SetStateAction<ActiveFilters>>;
  resetFilters: () => void;
  allFacilities: FacilityType[];
  totalResults: number;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  setFilters,
  resetFilters,
  allFacilities,
  totalResults
}) => {
  const toggleFacility = (fac: FacilityType) => {
    setFilters(prev => {
      const exists = prev.selectedFacilities.includes(fac);
      return {
        ...prev,
        selectedFacilities: exists
          ? prev.selectedFacilities.filter(f => f !== fac)
          : [...prev.selectedFacilities, fac]
      };
    });
  };

  return (
    <div className="glass-panel rounded-2xl p-4 sm:p-6 mb-8 border border-slate-800 space-y-4 shadow-xl">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* DESTINATION SEARCH */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={filters.destination}
            onChange={(e) => setFilters(prev => ({ ...prev, destination: e.target.value }))}
            placeholder="Search destination, city or hotel..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
          />
        </div>

        {/* PRICE SLIDER */}
        <div className="w-full md:w-64 space-y-1">
          <div className="flex justify-between text-xs font-medium text-slate-300">
            <span className="flex items-center text-slate-400">
              <DollarSign className="w-3 h-3 text-emerald-400" /> Max Price:
            </span>
            <span className="text-emerald-400 font-bold">${filters.maxPrice}/night</span>
          </div>
          <input
            type="range"
            min="100"
            max="1000"
            step="25"
            value={filters.maxPrice}
            onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
        </div>

        {/* STAR RATING FILTER */}
        <div className="flex items-center space-x-1.5">
          <span className="text-xs text-slate-400 font-medium mr-1 hidden lg:inline">Rating:</span>
          {[3, 4, 5].map(stars => (
            <button
              key={stars}
              onClick={() => setFilters(prev => ({ ...prev, minRating: prev.minRating === stars ? 1 : stars }))}
              className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                filters.minRating === stars
                  ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span>{stars}★</span>
            </button>
          ))}
        </div>

        {/* SORT BY SELECTOR */}
        <div className="w-full md:w-48">
          <select
            value={filters.sortBy}
            onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value as any }))}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
          >
            <option value="popularity">Sort: Most Popular</option>
            <option value="rating-desc">Sort: Highest Rating</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        {/* RESET BUTTON */}
        <button
          onClick={resetFilters}
          className="flex items-center space-x-1 px-3 py-2 text-xs font-medium text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* FACILITY CHIPS / TAGS */}
      <div className="pt-2 border-t border-slate-800/60">
        <div className="flex items-center space-x-2 mb-2">
          <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-400" />
          <span className="text-xs font-medium text-slate-400">Required Amenities & Facilities:</span>
          <span className="text-xs font-semibold text-slate-500">({totalResults} properties match)</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {allFacilities.map(fac => {
            const isSelected = filters.selectedFacilities.includes(fac);
            return (
              <button
                key={fac}
                onClick={() => toggleFacility(fac)}
                className={`flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                    : 'bg-slate-900/80 text-slate-400 border border-slate-800 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {isSelected && <Check className="w-3 h-3 text-white" />}
                <span>{fac}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
