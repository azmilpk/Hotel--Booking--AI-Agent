import React, { useState } from 'react';
import { X, Star, MapPin, Check, ShieldCheck, Users, BedDouble, ArrowRight, Bot } from 'lucide-react';
import type { Hotel, RoomOption } from '../types';

interface HotelDetailModalProps {
  hotel: Hotel;
  onClose: () => void;
  onBookRoom: (hotel: Hotel, room: RoomOption) => void;
  onAskAI: (query: string) => void;
}

export const HotelDetailModal: React.FC<HotelDetailModalProps> = ({
  hotel,
  onClose,
  onBookRoom,
  onAskAI
}) => {
  const [selectedRoom, setSelectedRoom] = useState<RoomOption>(hotel.rooms[0] || {
    id: 'default-room',
    name: 'Standard Deluxe Room',
    pricePerNight: hotel.pricePerNight,
    maxGuests: 2,
    bedType: '1 King Bed',
    sizeSqFt: 450,
    features: ['City View', 'Free Wi-Fi'],
    image: hotel.images[0]
  });

  const [activeTab, setActiveTab] = useState<'overview' | 'rooms' | 'sentiment' | 'facilities'>('overview');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl my-8">
        
        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-slate-300 hover:text-white backdrop-blur-md transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* HERO IMAGE & HEADER */}
        <div className="relative h-72 sm:h-80 bg-slate-950">
          <img
            src={hotel.images[0]}
            alt={hotel.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-black/30" />
          
          <div className="absolute bottom-6 left-6 right-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2 text-indigo-300 text-xs font-semibold mb-1">
                <MapPin className="w-4 h-4 text-teal-400" />
                <span>{hotel.address}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{hotel.name}</h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">{hotel.tagline}</p>
            </div>

            <div className="bg-slate-900/90 backdrop-blur-md p-3.5 rounded-2xl border border-slate-700/80 flex items-center space-x-3 shadow-xl">
              <div>
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="text-lg font-bold text-white">{hotel.reviewScore}</span>
                  <span className="text-xs text-slate-400">/ 10</span>
                </div>
                <p className="text-[10px] text-teal-400 font-semibold">{hotel.reviewCount} Verified Reviews</p>
              </div>
            </div>
          </div>
        </div>

        {/* MODAL NAVIGATION TABS */}
        <div className="px-6 py-3 bg-slate-950 border-b border-slate-800 flex items-center space-x-4 overflow-x-auto text-xs font-medium">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-2 border-b-2 transition-colors ${
              activeTab === 'overview' ? 'border-teal-400 text-teal-300' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            Property Overview
          </button>
          <button
            onClick={() => setActiveTab('rooms')}
            className={`pb-2 border-b-2 transition-colors ${
              activeTab === 'rooms' ? 'border-teal-400 text-teal-300' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            Rooms & Pricing ({hotel.rooms.length})
          </button>
          <button
            onClick={() => setActiveTab('sentiment')}
            className={`pb-2 border-b-2 transition-colors ${
              activeTab === 'sentiment' ? 'border-teal-400 text-teal-300' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            Guest Sentiment Analysis
          </button>
          <button
            onClick={() => setActiveTab('facilities')}
            className={`pb-2 border-b-2 transition-colors ${
              activeTab === 'facilities' ? 'border-teal-400 text-teal-300' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            All Amenities ({hotel.facilities.length})
          </button>
        </div>

        {/* CONTENT TABS */}
        <div className="p-6 space-y-6">
          
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-4">
                <h3 className="text-lg font-bold text-white">About the Property</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{hotel.description}</p>
                
                <h4 className="text-sm font-bold text-slate-200 pt-2">Key Highlights</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {hotel.highlights.map((h, i) => (
                    <div key={i} className="flex items-center space-x-2 p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/50 text-xs text-slate-200">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* ACTION CALLOUT SIDEBAR */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4 flex flex-col justify-between">
                <div>
                  <span className="text-xs text-slate-400">Starting Rate</span>
                  <div className="text-3xl font-extrabold text-teal-400 font-sans">${selectedRoom.pricePerNight} <span className="text-xs font-normal text-slate-400">/ night</span></div>
                  <p className="text-xs text-slate-500 mt-1">Selected Room: <strong>{selectedRoom.name}</strong></p>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={() => onBookRoom(hotel, selectedRoom)}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-400 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-teal-500/20 flex items-center justify-center space-x-2 transition-all"
                  >
                    <span>Reserve Room Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onAskAI(`What makes ${hotel.name} in ${hotel.city} special compared to other hotels?`)}
                    className="w-full py-2.5 rounded-xl bg-purple-900/30 hover:bg-purple-900/50 border border-purple-500/30 text-purple-300 text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors"
                  >
                    <Bot className="w-4 h-4" />
                    <span>Ask AI Agent about this hotel</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'rooms' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white">Available Room Types</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {hotel.rooms.map(room => (
                  <div
                    key={room.id}
                    onClick={() => setSelectedRoom(room)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                      selectedRoom.id === room.id
                        ? 'bg-indigo-950/60 border-indigo-500 ring-2 ring-indigo-500/30'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <img src={room.image} alt={room.name} className="w-20 h-20 rounded-xl object-cover" />
                      <div className="flex-1">
                        <h4 className="font-bold text-white text-sm">{room.name}</h4>
                        <div className="flex items-center space-x-3 text-xs text-slate-400 mt-1">
                          <span className="flex items-center"><Users className="w-3.5 h-3.5 mr-1 text-slate-500" /> {room.maxGuests} Guests</span>
                          <span className="flex items-center"><BedDouble className="w-3.5 h-3.5 mr-1 text-slate-500" /> {room.bedType}</span>
                        </div>
                        <p className="text-emerald-400 font-extrabold text-base mt-2">${room.pricePerNight} <span className="text-[10px] text-slate-400">/ night</span></p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'sentiment' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white">Verified Guest Review Breakdown</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Object.entries(hotel.sentiment).map(([key, score]) => (
                  <div key={key} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold capitalize text-slate-300">
                      <span>{key}</span>
                      <span className="text-teal-400 font-bold">{score} / 5.0</span>
                    </div>
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-teal-500 to-indigo-500 rounded-full"
                        style={{ width: `${(score / 5.0) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'facilities' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {hotel.facilities.map((fac, idx) => (
                <div key={idx} className="flex items-center space-x-2 p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-medium text-slate-200">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>{fac}</span>
                </div>
              ))}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
