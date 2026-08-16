import React, { useState } from 'react';
import { Database, Search, Cpu, Sparkles, Layers, CheckCircle2 } from 'lucide-react';
import type { Hotel, RAGChunk } from '../types';
import { retrieveRAGContext, embedQueryText } from '../ai/ragEngine';

interface RAGInspectorModalProps {
  hotels: Hotel[];
}

export const RAGInspectorModal: React.FC<RAGInspectorModalProps> = ({ hotels }) => {
  const [testQuery, setTestQuery] = useState('Luxury honeymoon resort in Bali with ocean view pool');
  const [retrievedChunks, setRetrievedChunks] = useState<RAGChunk[]>(() =>
    retrieveRAGContext('Luxury honeymoon resort in Bali with ocean view pool', hotels, 4)
  );

  const queryVector = embedQueryText(testQuery);

  const handleSearch = () => {
    if (!testQuery.trim()) return;
    const results = retrieveRAGContext(testQuery, hotels, 5);
    setRetrievedChunks(results);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      
      {/* HEADER HERO */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-indigo-500/20 space-y-4">
        <div className="flex items-center space-x-3 text-purple-400">
          <div className="p-3 rounded-2xl bg-purple-500/20 border border-purple-500/30">
            <Database className="w-8 h-8 text-teal-400" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">RAG Vector & Embeddings Inspector</h1>
            <p className="text-xs sm:text-sm text-slate-300">Live visual debugger for Retrieval-Augmented Generation & Cosine Similarity search</p>
          </div>
        </div>

        {/* QUERY INPUT FOR RAG DEMO */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={testQuery}
              onChange={(e) => setTestQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Test semantic query (e.g. peaceful ski chalet with spa in Switzerland)"
              className="w-full pl-11 pr-4 py-3 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-teal-400"
            />
          </div>
          <button
            onClick={handleSearch}
            className="px-6 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm shadow-lg shadow-teal-500/20 flex items-center justify-center space-x-2 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Compute Similarity</span>
          </button>
        </div>
      </div>

      {/* VECTOR EMBEDDING VISUALIZER */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* QUERY VECTOR COORDINATES */}
        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <Cpu className="w-4 h-4 text-purple-400" />
              <span>Query Vector Embedding (64-D)</span>
            </h3>
            <span className="text-[10px] font-mono text-teal-400">Normalized L2</span>
          </div>

          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 font-mono text-[10px] text-slate-400 h-44 overflow-y-auto grid grid-cols-4 gap-1">
            {queryVector.slice(0, 32).map((val, idx) => (
              <span key={idx} className="p-1 rounded bg-slate-900 text-center border border-slate-800 text-teal-300">
                {val}
              </span>
            ))}
          </div>

          <p className="text-[11px] text-slate-400 leading-relaxed">
            In vector space, words with similar meanings occupy close spatial coordinates. Cosine similarity measures the angle between vectors!
          </p>
        </div>

        {/* TOP-K RETRIEVED CHUNKS */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center space-x-2">
            <Layers className="w-5 h-5 text-indigo-400" />
            <span>Top-K Retrieved Context Chunks ({retrievedChunks.length})</span>
          </h3>

          <div className="space-y-3">
            {retrievedChunks.map((chunk, index) => (
              <div key={chunk.chunkId} className="glass-card p-4 rounded-2xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-bold">
                      #{index + 1} Match
                    </span>
                    <span className="font-semibold text-white">{chunk.hotelName}</span>
                    <span className="text-slate-400">({chunk.category})</span>
                  </div>

                  <div className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-teal-950 border border-teal-500/40 text-teal-300 font-mono font-bold text-[11px]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />
                    <span>Cosine Sim: {(chunk.similarityScore * 100).toFixed(1)}%</span>
                  </div>
                </div>

                <p className="text-xs text-slate-300 bg-slate-950 p-3 rounded-xl border border-slate-800/80 font-sans leading-relaxed">
                  {chunk.content}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
