import React, { useState } from 'react';
import { Sun, Sunset, Moon, Sparkles, ArrowRight } from 'lucide-react';
import type { Hotel } from '../types';

interface ItineraryPlannerProps {
  hotels: Hotel[];
  onBookHotel: (hotel: Hotel) => void;
}

export const ItineraryPlanner: React.FC<ItineraryPlannerProps> = ({ hotels, onBookHotel }) => {
  const [activeDestination, setActiveDestination] = useState<'Bali' | 'Paris' | 'Miami' | 'Tokyo'>('Bali');

  const itineraries = {
    Bali: {
      title: '3-Day Tropical Sanctuary & Sunset Escapade',
      hotel: hotels.find(h => h.id === 'hotel-bali-01') || hotels[0],
      days: [
        {
          day: 1,
          theme: 'Uluwatu Cliffside Sunset & Spa',
          morning: 'Arrival check-in at Ayu Maya Sanctuary, organic tropical breakfast bowl.',
          afternoon: 'Holistic Ayurvedic massage spa treatment followed by private pool relaxation.',
          evening: 'Sunset cocktails at Uluwatu Cliff Beach Club & Fresh Seafood Grill.'
        },
        {
          day: 2,
          theme: 'Cultural Temples & Surf Lagoon',
          morning: 'Guided morning yoga session overlooking the Indian Ocean.',
          afternoon: 'Excursion to Uluwatu Temple & Padang Padang hidden beach lagoon.',
          evening: 'Traditional Kecak Fire Dance performance under the moonlight.'
        },
        {
          day: 3,
          theme: 'Private Yacht Charter & Farewell',
          morning: 'Catamaran cruise to Nusa Penida snorkeling with manta rays.',
          afternoon: 'Beachfront infinity pool lounger with coconut mixology.',
          evening: 'Candlelight romantic beach dinner prepared by private chef.'
        }
      ]
    },
    Paris: {
      title: '3-Day Romantic Fashion & Michelin Culinary Tour',
      hotel: hotels.find(h => h.id === 'hotel-paris-03') || hotels[0],
      days: [
        {
          day: 1,
          theme: 'Avenue Montaigne & Eiffel Illuminations',
          morning: 'Check-in at Le Grand Monarque Palais, balcony champagne welcome.',
          afternoon: 'Haute couture shopping stroll along Avenue Montaigne.',
          evening: 'Michelin 2-Star private tasting dinner with Eiffel Tower view.'
        },
        {
          day: 2,
          theme: 'Louvre Art & Seine River Cruise',
          morning: 'Private early-access tour of Louvre Museum & Mona Lisa.',
          afternoon: 'Artisan bakery masterclass & Tuileries Garden walk.',
          evening: 'Private Bateaux Parisiens Seine river dinner cruise.'
        },
        {
          day: 3,
          theme: 'Palace of Versailles & Guerlain Spa',
          morning: 'Day trip to Palace of Versailles secret gardens.',
          afternoon: 'Guerlain thermal spa facial & hydrotherapy treatment.',
          evening: 'Opera Garnier classical music gala performance.'
        }
      ]
    },
    Miami: {
      title: '3-Day Art Deco Beach & Oceanfront VIP Experience',
      hotel: hotels.find(h => h.id === 'hotel-miami-02') || hotels[0],
      days: [
        {
          day: 1,
          theme: 'South Beach Oceanfront Cabana',
          morning: 'Arrival check-in at The Luminary, private beach cabana setup.',
          afternoon: 'Jet ski ocean adventure along Star Island celebrity mansions.',
          evening: 'Rooftop DJ pool lounge cocktail hour.'
        },
        {
          day: 2,
          theme: 'Wynwood Art & Yachting',
          morning: 'Wynwood Walls mural street art photo tour.',
          afternoon: 'Private Miami Harbor yacht charter with paddleboarding.',
          evening: 'Cuban gastronomy tasting dinner in Little Havana.'
        },
        {
          day: 3,
          theme: 'Luxury Shopping & Nightlife',
          morning: 'Design District luxury boutique shopping.',
          afternoon: 'Deep sea fishing excursion off Key Biscayne.',
          evening: 'VIP table access at South Beach premier ocean nightclub.'
        }
      ]
    },
    Tokyo: {
      title: '3-Day High-Tech Shinjuku & Traditional Onsen Tour',
      hotel: hotels.find(h => h.id === 'hotel-tokyo-04') || hotels[0],
      days: [
        {
          day: 1,
          theme: 'Shinjuku Lights & Onsen Baths',
          morning: 'Check-in at Neo-Tokyo Skylight Hotel on the 40th floor.',
          afternoon: 'Soak in the hotel natural hot spring Onsen bath.',
          evening: 'Omoide Yokocho lantern alley yakitori & craft sake tasting.'
        },
        {
          day: 2,
          theme: 'Digital Art & Tsukiji Market',
          morning: 'Tsukiji Outer Market fresh sushi breakfast tour.',
          afternoon: 'teamLab Planets immersive digital art exhibit.',
          evening: 'Robotic automated dining show in Akihabara.'
        },
        {
          day: 3,
          theme: 'Meiji Shrine & Ginza Shopping',
          morning: 'Peaceful morning stroll through Meiji Jingu Forest Shrine.',
          afternoon: 'Ginza flagship department store luxury shopping.',
          evening: 'Omakase 15-course sushi dinner by Master Chef.'
        }
      ]
    }
  };

  const activeItinerary = itineraries[activeDestination];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      
      {/* DESTINATION SELECTION TABS */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-semibold mb-1">
            <Sparkles className="w-4 h-4" />
            <span>AI Itinerary Generator</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white">Custom Trip Itineraries</h2>
        </div>

        <div className="flex items-center space-x-2">
          {(['Bali', 'Paris', 'Miami', 'Tokyo'] as const).map(dest => (
            <button
              key={dest}
              onClick={() => setActiveDestination(dest)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeDestination === dest
                  ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              {dest}
            </button>
          ))}
        </div>
      </div>

      {/* RECOMMENDED HOTEL PAIRING CARD */}
      <div className="glass-card p-5 rounded-2xl border border-indigo-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <img src={activeItinerary.hotel.images[0]} alt={activeItinerary.hotel.name} className="w-20 h-20 rounded-xl object-cover" />
          <div>
            <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-wider">Recommended Accommodations</span>
            <h3 className="text-base font-bold text-white">{activeItinerary.hotel.name}</h3>
            <p className="text-xs text-slate-400">{activeItinerary.hotel.city} • ${activeItinerary.hotel.pricePerNight}/night • {activeItinerary.hotel.reviewScore}★ Superb</p>
          </div>
        </div>

        <button
          onClick={() => onBookHotel(activeItinerary.hotel)}
          className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs shadow-lg shadow-teal-500/20 flex items-center justify-center space-x-1.5 transition-all"
        >
          <span>Book This Hotel</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* DAY-BY-DAY SCHEDULE */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-white">{activeItinerary.title}</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {activeItinerary.days.map(d => (
            <div key={d.day} className="glass-card p-5 rounded-2xl border border-slate-800 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <span className="px-2.5 py-1 rounded-lg bg-indigo-500/20 text-indigo-300 font-bold text-xs">
                  Day {d.day}
                </span>
                <span className="text-xs font-semibold text-slate-300">{d.theme}</span>
              </div>

              <div className="space-y-3 text-xs">
                <div className="space-y-1">
                  <div className="flex items-center space-x-1.5 text-amber-400 font-semibold">
                    <Sun className="w-3.5 h-3.5" />
                    <span>Morning:</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed pl-5">{d.morning}</p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center space-x-1.5 text-teal-400 font-semibold">
                    <Sunset className="w-3.5 h-3.5" />
                    <span>Afternoon:</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed pl-5">{d.afternoon}</p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center space-x-1.5 text-purple-400 font-semibold">
                    <Moon className="w-3.5 h-3.5" />
                    <span>Evening:</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed pl-5">{d.evening}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
