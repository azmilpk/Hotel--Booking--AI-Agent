import { useState, useEffect, useMemo } from 'react';
import { EducationalBanner } from './components/EducationalBanner';
import { Navbar } from './components/Navbar';
import { FilterBar } from './components/FilterBar';
import { HotelCard } from './components/HotelCard';
import { HotelDetailModal } from './components/HotelDetailModal';
import { ComparisonDrawer } from './components/ComparisonDrawer';
import { ChatAgent } from './components/ChatAgent';
import { RAGInspectorModal } from './components/RAGInspectorModal';
import { BookingModal } from './components/BookingModal';
import { ItineraryPlanner } from './components/ItineraryPlanner';

import { INITIAL_HOTELS } from './data/hotels';
import type { Hotel, ActiveFilters, Booking, ChatMessage, RoomOption, FacilityType } from './types';
import { Sparkles, BookmarkCheck, Compass } from 'lucide-react';

export function App() {
  const [activeTab, setActiveTab] = useState<'explore' | 'assistant' | 'rag-inspector' | 'itinerary' | 'bookings'>('explore');
  
  // Data State
  const [hotels] = useState<Hotel[]>(INITIAL_HOTELS);
  
  // Active Filter State
  const [filters, setFilters] = useState<ActiveFilters>({
    destination: '',
    minPrice: 100,
    maxPrice: 1000,
    minRating: 1,
    minReviewScore: 0,
    selectedFacilities: [],
    sortBy: 'popularity'
  });

  // Modal & Selection States
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [bookingTarget, setBookingTarget] = useState<{ hotel: Hotel; room?: RoomOption } | null>(null);
  const [comparedIds, setComparedIds] = useState<string[]>([]);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);

  // Bookings History (Persisted in localStorage)
  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('roam_ai_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('roam_ai_bookings', JSON.stringify(bookings));
  }, [bookings]);

  // Chat Messages State
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      sender: 'agent',
      text: `Welcome to RoamAI! I am your AI Travel Concierge. I can help you search hotels by price or facilities, compare luxury properties side-by-side, calculate reservation costs, and generate customized travel itineraries. How can I assist your trip today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  // Extract all unique facilities for filter bar chips
  const allFacilities = useMemo<FacilityType[]>(() => {
    const set = new Set<FacilityType>();
    hotels.forEach(h => h.facilities.forEach(f => set.add(f)));
    return Array.from(set);
  }, [hotels]);

  // Filter & Sort Logic
  const filteredHotels = useMemo(() => {
    let result = hotels.filter(h => {
      const matchDest = !filters.destination || 
        h.city.toLowerCase().includes(filters.destination.toLowerCase()) || 
        h.country.toLowerCase().includes(filters.destination.toLowerCase()) ||
        h.name.toLowerCase().includes(filters.destination.toLowerCase());
      
      const matchPrice = h.pricePerNight <= filters.maxPrice;
      const matchRating = h.starRating >= filters.minRating;
      const matchFac = filters.selectedFacilities.length === 0 || 
        filters.selectedFacilities.every(fac => h.facilities.includes(fac));

      return matchDest && matchPrice && matchRating && matchFac;
    });

    // Sorting
    if (filters.sortBy === 'price-asc') {
      result.sort((a, b) => a.pricePerNight - b.pricePerNight);
    } else if (filters.sortBy === 'price-desc') {
      result.sort((a, b) => b.pricePerNight - a.pricePerNight);
    } else if (filters.sortBy === 'rating-desc') {
      result.sort((a, b) => b.reviewScore - a.reviewScore);
    }

    return result;
  }, [hotels, filters]);

  // Handlers
  const toggleCompare = (hotel: Hotel) => {
    setComparedIds(prev => {
      if (prev.includes(hotel.id)) {
        return prev.filter(id => id !== hotel.id);
      } else {
        if (prev.length >= 3) {
          alert('You can compare up to 3 hotels at once.');
          return prev;
        }
        return [...prev, hotel.id];
      }
    });
  };

  const resetFilters = () => {
    setFilters({
      destination: '',
      minPrice: 100,
      maxPrice: 1000,
      minRating: 1,
      minReviewScore: 0,
      selectedFacilities: [],
      sortBy: 'popularity'
    });
  };

  const handleAskAI = (_query: string) => {
    setActiveTab('assistant');
  };

  const handleConfirmBooking = (newBooking: Booking) => {
    setBookings(prev => [newBooking, ...prev]);
  };

  const comparedHotels = useMemo(() => {
    return hotels.filter(h => comparedIds.includes(h.id));
  }, [hotels, comparedIds]);

  return (
    <div className="min-h-screen bg-[#0b0f17] text-slate-100 font-sans flex flex-col selection:bg-teal-500 selection:text-slate-950">
      
      {/* EDUCATIONAL AI SPOTLIGHT BANNER */}
      <EducationalBanner />

      {/* STICKY NAVBAR */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        comparisonCount={comparedIds.length}
        openComparison={() => setIsComparisonOpen(true)}
        bookingCount={bookings.length}
      />

      {/* MAIN CONTAINER */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* VIEW 1: EXPLORE HOTELS */}
        {activeTab === 'explore' && (
          <div className="space-y-6">
            
            {/* HERO TITLE SECTION */}
            <div className="text-center max-w-3xl mx-auto space-y-3 mb-8">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                <span>Next-Gen Intelligent Hotel Discovery</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                Find & Reserve Extraordinary <span className="bg-gradient-to-r from-teal-400 to-indigo-400 bg-clip-text text-transparent">Luxury Stays</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                Filter by verified ratings, ocean views, rooftop bars, and spa amenities—or let our autonomous AI agent plan your complete itinerary!
              </p>
            </div>

            {/* FILTER BAR */}
            <FilterBar
              filters={filters}
              setFilters={setFilters}
              resetFilters={resetFilters}
              allFacilities={allFacilities}
              totalResults={filteredHotels.length}
            />

            {/* HOTEL CARDS GRID */}
            {filteredHotels.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredHotels.map(hotel => (
                  <HotelCard
                    key={hotel.id}
                    hotel={hotel}
                    onSelect={(h) => setSelectedHotel(h)}
                    isCompared={comparedIds.includes(hotel.id)}
                    onToggleCompare={toggleCompare}
                    onAskAI={handleAskAI}
                  />
                ))}
              </div>
            ) : (
              <div className="glass-panel p-12 rounded-3xl text-center space-y-4 max-w-md mx-auto">
                <Compass className="w-12 h-12 text-slate-500 mx-auto" />
                <h3 className="text-lg font-bold text-white">No properties match your filters</h3>
                <p className="text-xs text-slate-400">Try adjusting your price slider or removing some facility constraints.</p>
                <button
                  onClick={resetFilters}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold"
                >
                  Reset All Filters
                </button>
              </div>
            )}

          </div>
        )}

        {/* VIEW 2: AI CONCIERGE CHAT ASSISTANT */}
        {activeTab === 'assistant' && (
          <ChatAgent
            hotels={hotels}
            messages={chatMessages}
            setMessages={setChatMessages}
            onSelectHotel={(h) => setSelectedHotel(h)}
            onBookHotel={(h, r) => setBookingTarget({ hotel: h, room: r })}
            onCompareHotels={(ids) => {
              setComparedIds(ids);
              setIsComparisonOpen(true);
            }}
          />
        )}

        {/* VIEW 3: RAG VECTOR INSPECTOR */}
        {activeTab === 'rag-inspector' && (
          <RAGInspectorModal hotels={hotels} />
        )}

        {/* VIEW 4: ITINERARY PLANNER */}
        {activeTab === 'itinerary' && (
          <ItineraryPlanner
            hotels={hotels}
            onBookHotel={(h) => setBookingTarget({ hotel: h })}
          />
        )}

        {/* VIEW 5: MY BOOKINGS */}
        {activeTab === 'bookings' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
                  <BookmarkCheck className="w-6 h-6 text-teal-400" />
                  <span>My Reservations History ({bookings.length})</span>
                </h1>
                <p className="text-xs text-slate-400">Manage your active and completed hotel reservations</p>
              </div>
            </div>

            {bookings.length > 0 ? (
              <div className="space-y-4">
                {bookings.map(b => (
                  <div key={b.bookingId} className="glass-card p-5 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center space-x-4">
                      <img src={b.hotelImage} alt={b.hotelName} className="w-20 h-20 rounded-xl object-cover" />
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="px-2 py-0.5 rounded-md bg-teal-500/20 text-teal-300 font-mono text-[10px] font-bold">
                            {b.bookingId}
                          </span>
                          <span className="text-xs font-semibold text-emerald-400">● {b.status}</span>
                        </div>
                        <h3 className="text-base font-bold text-white mt-1">{b.hotelName}</h3>
                        <p className="text-xs text-slate-400">{b.roomName} • {b.nights} nights ({b.guests} guests)</p>
                        <p className="text-[11px] text-slate-500">{b.checkInDate} — {b.checkOutDate}</p>
                      </div>
                    </div>

                    <div className="text-right sm:border-l sm:border-slate-800 sm:pl-6 w-full sm:w-auto flex sm:flex-col justify-between items-center sm:items-end">
                      <div>
                        <span className="text-xs text-slate-400">Total Amount</span>
                        <div className="text-xl font-extrabold text-teal-400 font-sans">${b.totalAmount} USD</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="glass-panel p-12 rounded-3xl text-center space-y-4">
                <BookmarkCheck className="w-12 h-12 text-slate-600 mx-auto" />
                <h3 className="text-lg font-bold text-white">No active bookings yet</h3>
                <p className="text-xs text-slate-400">Explore properties or chat with our AI Concierge to reserve your stay.</p>
                <button
                  onClick={() => setActiveTab('explore')}
                  className="px-4 py-2 rounded-xl bg-teal-500 text-slate-950 font-bold text-xs"
                >
                  Explore Stays Now
                </button>
              </div>
            )}
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-800/80 py-8 bg-slate-950 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <Compass className="w-5 h-5 text-teal-400" />
            <span className="font-bold text-slate-300">RoamAI Hotel & Travel Agent Platform</span>
            <span>• Educational Portfolio Masterclass</span>
          </div>
          <p>© 2026 RoamAI Inc. Demonstrating LLMs, RAG Engine, ReAct Agents & Vector Search.</p>
        </div>
      </footer>

      {/* MODALS */}
      {selectedHotel && (
        <HotelDetailModal
          hotel={selectedHotel}
          onClose={() => setSelectedHotel(null)}
          onBookRoom={(h, r) => {
            setSelectedHotel(null);
            setBookingTarget({ hotel: h, room: r });
          }}
          onAskAI={(q) => {
            setSelectedHotel(null);
            handleAskAI(q);
          }}
        />
      )}

      {bookingTarget && (
        <BookingModal
          hotel={bookingTarget.hotel}
          room={bookingTarget.room}
          onClose={() => setBookingTarget(null)}
          onConfirmBooking={handleConfirmBooking}
        />
      )}

      {isComparisonOpen && (
        <ComparisonDrawer
          hotels={comparedHotels}
          onClose={() => setIsComparisonOpen(false)}
          onRemove={(id) => setComparedIds(prev => prev.filter(i => i !== id))}
          onBook={(h) => {
            setIsComparisonOpen(false);
            setBookingTarget({ hotel: h });
          }}
        />
      )}

    </div>
  );
}

export default App;
