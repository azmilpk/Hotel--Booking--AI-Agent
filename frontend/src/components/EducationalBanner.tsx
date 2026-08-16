import React, { useState } from 'react';
import { Brain, Cpu, Database, Sparkles, X } from 'lucide-react';

export const EducationalBanner: React.FC = () => {
  const [activeModal, setActiveModal] = useState<'rag' | 'llm' | 'langchain' | null>(null);

  return (
    <div className="bg-gradient-to-r from-indigo-900/80 via-slate-900/90 to-teal-900/80 border-b border-indigo-500/20 px-4 py-2.5 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center space-x-2 text-indigo-300">
          <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="font-semibold text-white">AI Learning Mode Active:</span>
          <span className="hidden md:inline text-slate-300">Master RAG, LLM Tool Calling & ReAct Agent Architecture</span>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setActiveModal('rag')}
            className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 border border-indigo-500/30 transition-colors"
          >
            <Database className="w-3.5 h-3.5 text-teal-400" />
            <span>1. RAG Vector Engine</span>
          </button>

          <button
            onClick={() => setActiveModal('llm')}
            className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/30 transition-colors"
          >
            <Cpu className="w-3.5 h-3.5 text-purple-400" />
            <span>2. LLM Tool Calling</span>
          </button>

          <button
            onClick={() => setActiveModal('langchain')}
            className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 transition-colors"
          >
            <Brain className="w-3.5 h-3.5 text-emerald-400" />
            <span>3. ReAct Agent Loop</span>
          </button>
        </div>
      </div>

      {/* EDUCATIONAL MODAL EXPLAINER */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
          <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-2xl space-y-4">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            {activeModal === 'rag' && (
              <>
                <div className="flex items-center space-x-3 text-teal-400">
                  <Database className="w-7 h-7" />
                  <h3 className="text-xl font-bold text-white">RAG (Retrieval-Augmented Generation)</h3>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  <strong>Retrieval-Augmented Generation (RAG)</strong> grounds Large Language Models with factual knowledge from private database tables or external document stores.
                </p>
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono text-slate-300 space-y-2">
                  <p className="text-amber-400">// How RAG works in RoamAI:</p>
                  <p>1. User Query: <span className="text-emerald-400">"Resort with pool under $300"</span></p>
                  <p>2. Embeddings: Converts query into numerical 64-dimensional vector coordinate.</p>
                  <p>3. Vector Search: Computes <span className="text-indigo-400">Cosine Similarity</span> against 20+ hotel text chunks.</p>
                  <p>4. Context Injection: Top-4 matching text blocks are injected into the LLM system prompt!</p>
                </div>
              </>
            )}

            {activeModal === 'llm' && (
              <>
                <div className="flex items-center space-x-3 text-purple-400">
                  <Cpu className="w-7 h-7" />
                  <h3 className="text-xl font-bold text-white">LLM Function Calling & Tool Specs</h3>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  LLMs aren't limited to plain text generation. Using <strong>Function Calling</strong>, the LLM outputs valid JSON schemas to trigger real application tools like database filtering or price calculation.
                </p>
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono text-purple-300 space-y-1">
                  <p className="text-slate-400">// LLM Structured Tool Call JSON Output:</p>
                  <p className="text-white">{`{`}</p>
                  <p className="ml-4">{`"tool_name": "search_hotels",`}</p>
                  <p className="ml-4">{`"arguments": { "destination": "Bali", "max_price": 300 }`}</p>
                  <p className="text-white">{`}`}</p>
                </div>
              </>
            )}

            {activeModal === 'langchain' && (
              <>
                <div className="flex items-center space-x-3 text-emerald-400">
                  <Brain className="w-7 h-7" />
                  <h3 className="text-xl font-bold text-white">ReAct Agent Architecture (LangChain Pattern)</h3>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  The <strong>ReAct (Reasoning + Acting)</strong> pattern allows AI agents to dynamically solve complex multi-step user requests through a loop of Thought, Action, Observation, and Answer.
                </p>
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono text-emerald-300 space-y-2">
                  <p><span className="text-amber-400">[Thought]:</span> I need to check hotel availability in Paris under $500.</p>
                  <p><span className="text-purple-400">[Action]:</span> Call <code className="text-white bg-slate-800 px-1 py-0.5 rounded">search_hotels(destination="Paris")</code></p>
                  <p><span className="text-teal-400">[Observation]:</span> Found Le Grand Monarque at $490/night.</p>
                  <p><span className="text-emerald-400">[Final Response]:</span> Present recommendation with booking trigger card.</p>
                </div>
              </>
            )}

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition-colors"
              >
                Got it!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
