import React from 'react';
import { Compass, Bot, Database, Calendar, BookmarkCheck, Scale } from 'lucide-react';

interface NavbarProps {
  activeTab: 'explore' | 'assistant' | 'rag-inspector' | 'itinerary' | 'bookings';
  setActiveTab: (tab: 'explore' | 'assistant' | 'rag-inspector' | 'itinerary' | 'bookings') => void;
  comparisonCount: number;
  openComparison: () => void;
  bookingCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  comparisonCount,
  openComparison,
  bookingCount
}) => {
  return (
    <header className="sticky top-0 z-40 glass-panel border-b border-slate-800/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* BRAND LOGO */}
        <div 
          onClick={() => setActiveTab('explore')}
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-teal-400 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
            <Compass className="w-6 h-6 text-white animate-spin-slow" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-bold text-xl tracking-tight text-white font-sans">Roam<span className="text-teal-400">AI</span></span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">v2.4</span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">Autonomous AI Travel Agent & RAG Explorer</p>
          </div>
        </div>

        {/* NAVIGATION TABS */}
        <nav className="flex items-center space-x-1 sm:space-x-2">
          <button
            onClick={() => setActiveTab('explore')}
            className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              activeTab === 'explore'
                ? 'bg-indigo-600/90 text-white shadow-lg shadow-indigo-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span className="hidden sm:inline">Explore Hotels</span>
          </button>

          <button
            onClick={() => setActiveTab('assistant')}
            className={`relative flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              activeTab === 'assistant'
                ? 'bg-indigo-600/90 text-white shadow-lg shadow-indigo-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Bot className="w-4 h-4 text-teal-400" />
            <span>AI Concierge</span>
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
            </span>
          </button>

          <button
            onClick={() => setActiveTab('rag-inspector')}
            className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              activeTab === 'rag-inspector'
                ? 'bg-indigo-600/90 text-white shadow-lg shadow-indigo-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Database className="w-4 h-4 text-purple-400" />
            <span className="hidden md:inline">RAG Inspector</span>
          </button>

          <button
            onClick={() => setActiveTab('itinerary')}
            className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              activeTab === 'itinerary'
                ? 'bg-indigo-600/90 text-white shadow-lg shadow-indigo-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Calendar className="w-4 h-4 text-amber-400" />
            <span className="hidden md:inline">Itinerary</span>
          </button>

          <button
            onClick={() => setActiveTab('bookings')}
            className={`relative flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              activeTab === 'bookings'
                ? 'bg-indigo-600/90 text-white shadow-lg shadow-indigo-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <BookmarkCheck className="w-4 h-4" />
            <span className="hidden sm:inline">Bookings</span>
            {bookingCount > 0 && (
              <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-teal-500 text-slate-950">
                {bookingCount}
              </span>
            )}
          </button>
        </nav>

        {/* COMPARISON DRAWER TRIGGER */}
        <div className="flex items-center space-x-2">
          {comparisonCount > 0 && (
            <button
              onClick={openComparison}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-semibold animate-pulse transition-all"
            >
              <Scale className="w-4 h-4" />
              <span>Compare ({comparisonCount})</span>
            </button>
          )}
        </div>

      </div>
    </header>
  );
};
