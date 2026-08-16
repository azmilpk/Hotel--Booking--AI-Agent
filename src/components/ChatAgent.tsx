import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, User, Sparkles, ChevronDown, ChevronUp, Database, Wrench, Scale } from 'lucide-react';
import type { ChatMessage, Hotel, RoomOption } from '../types';
import { processAgentMessage } from '../ai/agentEngine';

interface ChatAgentProps {
  hotels: Hotel[];
  messages: ChatMessage[];
  setMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  onSelectHotel: (hotel: Hotel) => void;
  onBookHotel: (hotel: Hotel, room?: RoomOption) => void;
  onCompareHotels: (hotelIds: string[]) => void;
}

export const ChatAgent: React.FC<ChatAgentProps> = ({
  hotels,
  messages,
  setMessages,
  onSelectHotel,
  onBookHotel,
  onCompareHotels
}) => {
  const [inputText, setInputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [expandedThoughts, setExpandedThoughts] = useState<Record<string, boolean>>({});
  const [expandedRAG, setExpandedRAG] = useState<Record<string, boolean>>({});

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isProcessing]);

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || inputText;
    if (!textToSend.trim() || isProcessing) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    if (!queryText) setInputText('');
    setIsProcessing(true);

    try {
      const agentResult = await processAgentMessage(textToSend, hotels);
      setMessages(prev => [...prev, agentResult.message]);
    } catch (err) {
      console.error('Agent execution error:', err);
    } finally {
      setIsProcessing(false);
    }
  };

  const toggleThought = (id: string) => {
    setExpandedThoughts(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleRAG = (id: string) => {
    setExpandedRAG(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const quickPrompts = [
    'Find beach hotels in Bali under $300 with pool & spa',
    'Compare top luxury hotels in Bali vs Miami',
    'Calculate total stay cost for 3 nights at Ayu Maya Sanctuary',
    'Plan a 3-day Paris luxury itinerary'
  ];

  return (
    <div className="max-w-4xl mx-auto glass-panel rounded-3xl border border-slate-800 h-[750px] flex flex-col overflow-hidden shadow-2xl">
      
      {/* CHAT HEADER */}
      <div className="p-4 sm:p-5 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-teal-400 to-indigo-600 flex items-center justify-center shadow-lg shadow-teal-500/20">
            <Bot className="w-6 h-6 text-slate-950" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="font-bold text-white text-base">RoamAI Concierge</h2>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-500/20 text-teal-300 border border-teal-500/30">
                ReAct Agent Engine
              </span>
            </div>
            <p className="text-xs text-slate-400">Powered by Gemini & RAG Vector Knowledge Base</p>
          </div>
        </div>
      </div>

      {/* CHAT MESSAGES BODY */}
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6">
        
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} space-x-3`}
          >
            {msg.sender === 'agent' && (
              <div className="w-8 h-8 rounded-xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400 shrink-0">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div className={`max-w-[85%] space-y-3 ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
              
              {/* MESSAGE BUBBLE */}
              <div
                className={`p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-indigo-600 text-white rounded-tr-none'
                    : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none'
                }`}
              >
                <p>{msg.text}</p>
                <span className="text-[10px] text-slate-400 block text-right mt-1.5 opacity-70">
                  {msg.timestamp}
                </span>
              </div>

              {/* AGENT THOUGHT STEPS ACCORDION */}
              {msg.thoughtSteps && msg.thoughtSteps.length > 0 && (
                <div className="bg-slate-950/80 border border-slate-800 rounded-xl overflow-hidden text-xs">
                  <button
                    onClick={() => toggleThought(msg.id)}
                    className="w-full px-3.5 py-2 flex items-center justify-between text-indigo-300 bg-indigo-950/30 hover:bg-indigo-950/50 transition-colors font-mono"
                  >
                    <span className="flex items-center space-x-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span>ReAct Agent Thought Chain ({msg.thoughtSteps.length} steps)</span>
                    </span>
                    {expandedThoughts[msg.id] ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  {expandedThoughts[msg.id] && (
                    <div className="p-3.5 space-y-2.5 font-mono text-[11px]">
                      {msg.thoughtSteps.map((step, idx) => (
                        <div key={idx} className="space-y-1 pb-2 border-b border-slate-900 last:border-0 last:pb-0">
                          <p className="text-amber-300 font-semibold">[Thought #{step.stepNumber}]: {step.thought}</p>
                          {step.actionTool && (
                            <p className="text-purple-300 flex items-center space-x-1">
                              <Wrench className="w-3 h-3 text-purple-400" />
                              <span>[Action Tool]: {step.actionTool}({JSON.stringify(step.actionInput)})</span>
                            </p>
                          )}
                          {step.observation && (
                            <p className="text-teal-300">[Observation]: {step.observation}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* RAG CONTEXT ACCORDION */}
              {msg.retrievedRAGChunks && msg.retrievedRAGChunks.length > 0 && (
                <div className="bg-slate-950/80 border border-slate-800 rounded-xl overflow-hidden text-xs">
                  <button
                    onClick={() => toggleRAG(msg.id)}
                    className="w-full px-3.5 py-2 flex items-center justify-between text-teal-300 bg-teal-950/30 hover:bg-teal-950/50 transition-colors font-mono"
                  >
                    <span className="flex items-center space-x-1.5">
                      <Database className="w-3.5 h-3.5 text-teal-400" />
                      <span>RAG Grounded Context ({msg.retrievedRAGChunks.length} chunks retrieved)</span>
                    </span>
                    {expandedRAG[msg.id] ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  {expandedRAG[msg.id] && (
                    <div className="p-3 space-y-2 text-[11px] font-sans text-slate-300">
                      {msg.retrievedRAGChunks.map((chunk, idx) => (
                        <div key={idx} className="p-2 rounded bg-slate-900 border border-slate-800">
                          <div className="flex justify-between font-bold text-teal-300 text-[10px] mb-1">
                            <span>{chunk.hotelName} ({chunk.category})</span>
                            <span>Sim: {(chunk.similarityScore * 100).toFixed(1)}%</span>
                          </div>
                          <p>{chunk.content}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* SUGGESTED HOTEL ACTION CARDS */}
              {msg.suggestedHotels && msg.suggestedHotels.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {msg.suggestedHotels.map(h => (
                    <div key={h.id} className="bg-slate-950 p-3 rounded-2xl border border-slate-800 space-y-2">
                      <img src={h.images[0]} alt={h.name} className="w-full h-24 object-cover rounded-xl" />
                      <h4 className="font-bold text-white text-xs line-clamp-1">{h.name}</h4>
                      <p className="text-[10px] text-slate-400">{h.city} • ${h.pricePerNight}/night • {h.reviewScore}★</p>
                      <div className="flex items-center space-x-2 pt-1">
                        <button
                          onClick={() => onSelectHotel(h)}
                          className="flex-1 py-1.5 rounded-lg bg-indigo-600/80 hover:bg-indigo-600 text-white text-[11px] font-semibold"
                        >
                          Details
                        </button>
                        <button
                          onClick={() => onBookHotel(h)}
                          className="flex-1 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 text-[11px] font-bold"
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* COMPARISON TRIGGER CARD */}
              {msg.comparisonHotelIds && msg.comparisonHotelIds.length > 0 && (
                <div className="p-3 rounded-2xl bg-amber-950/40 border border-amber-500/30 flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-amber-300 text-xs font-semibold">
                    <Scale className="w-4 h-4" />
                    <span>Comparison matrix generated for selected properties!</span>
                  </div>
                  <button
                    onClick={() => onCompareHotels(msg.comparisonHotelIds!)}
                    className="px-3 py-1.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 transition-colors"
                  >
                    Open Drawer
                  </button>
                </div>
              )}

            </div>

            {msg.sender === 'user' && (
              <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center text-white shrink-0">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {isProcessing && (
          <div className="flex items-center space-x-3 text-slate-400 text-xs">
            <div className="w-8 h-8 rounded-xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400 animate-spin">
              <Bot className="w-4 h-4" />
            </div>
            <div className="flex items-center space-x-1 font-mono text-teal-400">
              <span className="animate-pulse">Thinking... (Executing RAG Vector Search & ReAct Loop)</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* QUICK PROMPT CHIPS */}
      <div className="px-4 py-2 bg-slate-950 border-t border-slate-800/80 flex items-center space-x-2 overflow-x-auto text-xs">
        <span className="text-slate-500 font-medium shrink-0">Quick Prompts:</span>
        {quickPrompts.map((qp, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(qp)}
            className="px-3 py-1 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700/60 text-slate-300 hover:text-white shrink-0 transition-colors"
          >
            {qp}
          </button>
        ))}
      </div>

      {/* CHAT INPUT FORM */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-4 bg-slate-950 border-t border-slate-800 flex items-center space-x-3"
      >
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Ask RoamAI anything (e.g. Find beach hotel in Bali with pool under $300)..."
          className="flex-1 px-4 py-3 bg-slate-900 border border-slate-700/80 rounded-2xl text-sm text-white focus:outline-none focus:border-teal-400"
        />
        <button
          type="submit"
          disabled={!inputText.trim() || isProcessing}
          className="p-3.5 rounded-2xl bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-slate-950 font-bold transition-all shadow-lg shadow-teal-500/20"
        >
          <Send className="w-5 h-5" />
        </button>
      </form>

    </div>
  );
};
