import React, { useState } from 'react';
import { Star, MapPin, Scale, Bot, ChevronRight } from 'lucide-react';
import type { Hotel } from '../types';

interface HotelCardProps {
  hotel: Hotel;
  onSelect: (hotel: Hotel) => void;
  isCompared: boolean;
  onToggleCompare: (hotel: Hotel) => void;
  onAskAI: (query: string) => void;
}

export const HotelCard: React.FC<HotelCardProps> = ({
  hotel,
  onSelect,
  isCompared,
  onToggleCompare,
  onAskAI
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  return (
    <div className="glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col justify-between border border-slate-800/80 group">
      
      {/* CARD TOP IMAGE & BADGES */}
      <div className="relative h-52 overflow-hidden bg-slate-900">
        <img
          src={hotel.images[currentImageIndex] || hotel.images[0]}
          alt={hotel.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-black/30" />

        {/* REVIEW SCORE BADGE */}
        <div className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-md px-2.5 py-1 rounded-xl border border-slate-700/80 flex items-center space-x-1.5 shadow-lg">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="text-xs font-bold text-white">{hotel.reviewScore}</span>
          <span className="text-[10px] text-slate-400">({hotel.reviewCount})</span>
        </div>

        {/* STAR RATING BADGE */}
        <div className="absolute top-3 right-3 bg-indigo-950/80 backdrop-blur-md px-2 py-1 rounded-lg border border-indigo-500/30 text-[10px] font-semibold text-indigo-300">
          {'★'.repeat(hotel.starRating)} Luxury
        </div>

        {/* IMAGE CAROUSEL DOTS */}
        {hotel.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-1.5 z-10">
            {hotel.images.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentImageIndex(idx);
                }}
                className={`h-1.5 rounded-full transition-all ${
                  idx === currentImageIndex ? 'w-5 bg-teal-400' : 'w-1.5 bg-white/50 hover:bg-white'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* CARD BODY CONTENT */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center space-x-1 text-slate-400 text-xs mb-1">
            <MapPin className="w-3.5 h-3.5 text-indigo-400" />
            <span>{hotel.city}, {hotel.country}</span>
          </div>

          <h3 
            onClick={() => onSelect(hotel)}
            className="text-lg font-bold text-white group-hover:text-teal-300 transition-colors cursor-pointer line-clamp-1"
          >
            {hotel.name}
          </h3>

          <p className="text-xs text-slate-400 line-clamp-2 mt-1 leading-relaxed">
            {hotel.tagline}
          </p>
        </div>

        {/* FACILITY BADGES */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {hotel.facilities.slice(0, 4).map((fac, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded-md bg-slate-800/80 text-[11px] font-medium text-slate-300 border border-slate-700/50"
            >
              {fac}
            </span>
          ))}
          {hotel.facilities.length > 4 && (
            <span className="px-2 py-0.5 rounded-md bg-slate-800/40 text-[11px] text-slate-500">
              +{hotel.facilities.length - 4} more
            </span>
          )}
        </div>

        {/* PRICING & ACTIONS */}
        <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
          <div>
            <span className="text-2xl font-extrabold text-teal-400 font-sans">${hotel.pricePerNight}</span>
            <span className="text-xs text-slate-400"> / night</span>
            <p className="text-[10px] text-slate-500">Includes estimated taxes & fees</p>
          </div>

          <div className="flex items-center space-x-2">
            {/* COMPARE CHECKBOX */}
            <button
              onClick={() => onToggleCompare(hotel)}
              title={isCompared ? 'Remove from comparison' : 'Add to side-by-side comparison'}
              className={`p-2 rounded-xl border transition-all ${
                isCompared
                  ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Scale className="w-4 h-4" />
            </button>

            {/* ASK AI BUTTON */}
            <button
              onClick={() => onAskAI(`Tell me details and special features of ${hotel.name} in ${hotel.city}`)}
              title="Ask AI Concierge about this hotel"
              className="p-2 rounded-xl bg-purple-900/40 hover:bg-purple-900/70 border border-purple-500/30 text-purple-300 transition-colors"
            >
              <Bot className="w-4 h-4" />
            </button>

            {/* VIEW DETAILS */}
            <button
              onClick={() => onSelect(hotel)}
              className="flex items-center space-x-1 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-600/20 transition-all"
            >
              <span>Explore</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
