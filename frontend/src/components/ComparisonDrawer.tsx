import React from 'react';
import { X, Scale, Check } from 'lucide-react';
import type { Hotel } from '../types';

interface ComparisonDrawerProps {
  hotels: Hotel[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onBook: (hotel: Hotel) => void;
}

export const ComparisonDrawer: React.FC<ComparisonDrawerProps> = ({
  hotels,
  onClose,
  onRemove,
  onBook
}) => {
  if (hotels.length === 0) return null;

  const allFacilitiesList = Array.from(new Set(hotels.flatMap(h => h.facilities)));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl my-8">
        
        {/* HEADER */}
        <div className="p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30">
              <Scale className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Hotel Side-by-Side Comparison</h2>
              <p className="text-xs text-slate-400">Evaluating {hotels.length} selected properties</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* COMPARISON MATRIX TABLE */}
        <div className="p-6 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-800">
                <th className="p-4 text-xs font-bold text-slate-400 uppercase w-48">Feature</th>
                {hotels.map(hotel => (
                  <th key={hotel.id} className="p-4 w-64 align-top">
                    <div className="relative glass-card p-3 rounded-2xl border border-slate-800 space-y-2">
                      <button
                        onClick={() => onRemove(hotel.id)}
                        className="absolute top-2 right-2 p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                      <img src={hotel.images[0]} alt={hotel.name} className="w-full h-28 object-cover rounded-xl" />
                      <h4 className="font-bold text-white text-sm line-clamp-1">{hotel.name}</h4>
                      <p className="text-[11px] text-slate-400">{hotel.city}, {hotel.country}</p>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-lg font-extrabold text-teal-400 font-sans">${hotel.pricePerNight}<span className="text-[10px] text-slate-400 font-normal">/night</span></span>
                        <button
                          onClick={() => onBook(hotel)}
                          className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
                        >
                          Book
                        </button>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-xs">
              
              {/* STAR RATING */}
              <tr>
                <td className="p-4 font-semibold text-slate-300">Star Rating</td>
                {hotels.map(h => (
                  <td key={h.id} className="p-4 text-amber-400 font-bold">
                    {'★'.repeat(h.starRating)} ({h.starRating} Stars)
                  </td>
                ))}
              </tr>

              {/* REVIEW SCORE */}
              <tr>
                <td className="p-4 font-semibold text-slate-300">Verified Review Score</td>
                {hotels.map(h => (
                  <td key={h.id} className="p-4">
                    <span className="px-2 py-1 rounded-lg bg-slate-800 text-teal-400 font-bold">
                      {h.reviewScore} / 10 ({h.reviewCount} reviews)
                    </span>
                  </td>
                ))}
              </tr>

              {/* CLEANLINESS SENTIMENT */}
              <tr>
                <td className="p-4 font-semibold text-slate-300">Cleanliness Score</td>
                {hotels.map(h => (
                  <td key={h.id} className="p-4 text-slate-200 font-medium">
                    {h.sentiment.cleanliness} / 5.0
                  </td>
                ))}
              </tr>

              {/* LOCATION SCORE */}
              <tr>
                <td className="p-4 font-semibold text-slate-300">Location Score</td>
                {hotels.map(h => (
                  <td key={h.id} className="p-4 text-slate-200 font-medium">
                    {h.sentiment.location} / 5.0
                  </td>
                ))}
              </tr>

              {/* AMENITIES CHECKLIST */}
              {allFacilitiesList.map(fac => (
                <tr key={fac}>
                  <td className="p-4 font-medium text-slate-400">{fac}</td>
                  {hotels.map(h => {
                    const hasFac = h.facilities.includes(fac as any);
                    return (
                      <td key={h.id} className="p-4">
                        {hasFac ? (
                          <span className="inline-flex items-center space-x-1 text-emerald-400 font-semibold">
                            <Check className="w-4 h-4" />
                            <span>Included</span>
                          </span>
                        ) : (
                          <span className="text-slate-600 font-light">—</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}

            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};
