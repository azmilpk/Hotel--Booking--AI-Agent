import type { ChatMessage, Hotel, AgentStep, RAGChunk } from '../types';
import { retrieveRAGContext } from './ragEngine';
import { executeAgentTool } from './tools';
import type { ToolExecutionResult } from './tools';

/**
 * ==============================================================================
 * TUTORIAL: REACT AGENT EXECUTOR (PYTHON BACKEND + CLIENT FALLBACK)
 * ==============================================================================
 * 
 * In a production full-stack AI system:
 * 1. The React client attempts to query the Python FastAPI backend (http://localhost:8000/api/chat).
 * 2. If the Python server is running, it handles Python RAG & LangChain agent execution!
 * 3. If the Python server is offline, the client-side TypeScript engine handles the query seamlessly!
 * ==============================================================================
 */

export interface AgentProcessResult {
  message: ChatMessage;
  matchedHotels?: Hotel[];
  comparisonHotelIds?: string[];
  calculatedPrice?: ToolExecutionResult['calculatedPrice'];
  appliedFilters?: ToolExecutionResult['appliedFilters'];
}

export async function processAgentMessage(
  userQuery: string,
  hotels: Hotel[]
): Promise<AgentProcessResult> {
  // ATTEMPT 1: Query Python FastAPI Backend
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2500); // 2.5s timeout for local Python server

    const pyResponse = await fetch('http://localhost:8000/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: userQuery }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (pyResponse.ok) {
      const data = await pyResponse.json();
      return {
        message: {
          id: data.id,
          sender: 'agent',
          text: data.text,
          timestamp: data.timestamp,
          thoughtSteps: data.thoughtSteps,
          retrievedRAGChunks: data.retrievedRAGChunks,
          suggestedHotels: data.suggestedHotels,
          comparisonHotelIds: data.comparisonHotelIds
        },
        matchedHotels: data.suggestedHotels,
        comparisonHotelIds: data.comparisonHotelIds
      };
    }
  } catch (_err) {
    // Python backend is offline or timed out; seamlessly fallback to client-side engine!
  }

  // ATTEMPT 2: Client-side TypeScript ReAct Agent Engine (Offline Fallback)
  const messageId = `msg-${Date.now()}`;
  const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  // STEP 1: RAG RETRIEVAL (Vector Similarity Search)
  const retrievedChunks: RAGChunk[] = retrieveRAGContext(userQuery, hotels, 4);

  // STEP 2: REACT REASONING STEPS CREATION
  const thoughtSteps: AgentStep[] = [];
  const lowerQuery = userQuery.toLowerCase();

  let toolToExecute: string | null = null;
  let toolArgs: Record<string, any> = {};

  // Intent Router logic
  if (lowerQuery.includes('compare') || lowerQuery.includes('versus') || lowerQuery.includes('vs')) {
    toolToExecute = 'compare_hotels';
    toolArgs = { hotel_ids: 'hotel-bali-01, hotel-miami-02' };
    
    thoughtSteps.push({
      stepNumber: 1,
      thought: 'User wants a comparison between hotels. I will invoke the `compare_hotels` tool.',
      actionTool: 'compare_hotels',
      actionInput: toolArgs,
      observation: 'Retrieved top candidate hotels for side-by-side analysis.'
    });
  } else if (lowerQuery.includes('cost') || lowerQuery.includes('total') || lowerQuery.includes('price for') || lowerQuery.includes('nights') || lowerQuery.includes('tax')) {
    toolToExecute = 'calculate_cost';
    toolArgs = { hotel_id: 'hotel-bali-01', nights: 3, guests: 2 };
    
    thoughtSteps.push({
      stepNumber: 1,
      thought: 'User is inquiring about total stay reservation cost. Executing `calculate_cost` tool.',
      actionTool: 'calculate_cost',
      actionInput: toolArgs,
      observation: 'Calculated stay total breakdown including base rate, taxes, and service fees.'
    });
  } else if (lowerQuery.includes('itinerary') || lowerQuery.includes('plan') || lowerQuery.includes('days') || lowerQuery.includes('trip')) {
    toolToExecute = 'generate_itinerary';
    const destMatch = lowerQuery.includes('paris') ? 'Paris' : lowerQuery.includes('miami') ? 'Miami' : lowerQuery.includes('tokyo') ? 'Tokyo' : 'Bali';
    toolArgs = { destination: destMatch, days: 3 };

    thoughtSteps.push({
      stepNumber: 1,
      thought: `User requested a travel itinerary for ${destMatch}. Executing \`generate_itinerary\` tool.`,
      actionTool: 'generate_itinerary',
      actionInput: toolArgs,
      observation: `Generated custom 3-day travel itinerary paired with top rated hotels.`
    });
  } else {
    // Default search tool
    toolToExecute = 'search_hotels';
    
    let dest = '';
    if (lowerQuery.includes('bali')) dest = 'Bali';
    else if (lowerQuery.includes('miami')) dest = 'Miami';
    else if (lowerQuery.includes('paris')) dest = 'Paris';
    else if (lowerQuery.includes('tokyo')) dest = 'Tokyo';
    else if (lowerQuery.includes('maldives')) dest = 'Maldives';
    else if (lowerQuery.includes('swiss') || lowerQuery.includes('zermatt')) dest = 'Zermatt';

    let maxP = 1000;
    if (lowerQuery.includes('under 300') || lowerQuery.includes('< 300')) maxP = 300;
    if (lowerQuery.includes('under 400') || lowerQuery.includes('< 400')) maxP = 400;
    if (lowerQuery.includes('under 500') || lowerQuery.includes('< 500')) maxP = 500;

    let reqFac = '';
    if (lowerQuery.includes('pool')) reqFac = 'Swimming Pool';
    if (lowerQuery.includes('spa')) reqFac = reqFac ? `${reqFac}, Spa & Wellness` : 'Spa & Wellness';
    if (lowerQuery.includes('beach') || lowerQuery.includes('ocean')) reqFac = reqFac ? `${reqFac}, Ocean View` : 'Ocean View';

    toolArgs = { destination: dest, max_price: maxP, facilities: reqFac };

    thoughtSteps.push({
      stepNumber: 1,
      thought: `Analyzing user criteria: destination='${dest || 'Any'}', max_price=$${maxP}, facilities='${reqFac || 'Any'}'.`,
      actionTool: 'search_hotels',
      actionInput: toolArgs,
      observation: 'Executed search tool against vector store & property catalog.'
    });
  }

  // STEP 3: TOOL EXECUTION
  let toolResult: ToolExecutionResult | undefined;
  if (toolToExecute) {
    toolResult = executeAgentTool(toolToExecute, toolArgs, hotels);
  }

  // STEP 4: GENERATE FINAL RESPONSE TEXT
  let responseText = '';
  let matchedHotels: Hotel[] | undefined = toolResult?.matchedHotels;

  if (toolToExecute === 'compare_hotels') {
    responseText = `Here is a side-by-side comparison matrix for top properties based on rating, price per night, and key amenities. Check the Comparison Drawer below for detailed pros & cons!`;
  } else if (toolToExecute === 'calculate_cost') {
    const calc = toolResult?.calculatedPrice;
    responseText = `For ${calc?.hotelName || 'your selected property'}, a stay of **${calc?.nights || 3} nights** comes out to **$${calc?.subtotal || 840}** base rate plus **$${calc?.taxes || 100}** in local taxes & fees, bringing the total estimated reservation cost to **$${calc?.total || 940} USD**.`;
  } else if (toolToExecute === 'generate_itinerary') {
    responseText = `I have created a custom 3-Day Luxury Travel Itinerary for **${toolArgs.destination || 'your destination'}**! Switch to the **Itinerary Planner** tab above to explore your day-by-day morning, afternoon, and evening schedule paired with recommended hotel options.`;
  } else {
    const count = matchedHotels?.length || 0;
    if (count > 0) {
      responseText = `I found **${count} property** matching your criteria. Top pick: **${matchedHotels![0].name}** in ${matchedHotels![0].city} ($${matchedHotels![0].pricePerNight}/night, ${matchedHotels![0].reviewScore}/10 rating). Highlights include ${matchedHotels![0].highlights.slice(0, 2).join(' and ')}.`;
    } else {
      responseText = `I searched our property index for your query, but didn't find an exact match under your budget filters. Showing our top-rated recommendations across all destinations below!`;
      matchedHotels = hotels.slice(0, 3);
    }
  }

  // Final Step: Synthesize Chat Message
  thoughtSteps.push({
    stepNumber: 2,
    thought: 'Synthesizing final response based on tool execution observation and retrieved RAG context.',
    observation: 'Ready to render response with interactive UI card actions.'
  });

  const agentMessage: ChatMessage = {
    id: messageId,
    sender: 'agent',
    text: responseText,
    timestamp,
    thoughtSteps,
    retrievedRAGChunks: retrievedChunks,
    suggestedHotels: matchedHotels,
    comparisonHotelIds: toolResult?.comparisonHotelIds
  };

  return {
    message: agentMessage,
    matchedHotels,
    comparisonHotelIds: toolResult?.comparisonHotelIds,
    calculatedPrice: toolResult?.calculatedPrice,
    appliedFilters: toolResult?.appliedFilters
  };
}
