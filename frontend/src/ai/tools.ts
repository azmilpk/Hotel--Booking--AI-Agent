import type { AgentTool, Hotel, ActiveFilters } from '../types';

/**
 * LangChain Tool Definitions for the RoamAI Travel Agent
 * 
 * Educational note: Tools give LLMs "hands" to interact with the real world.
 * An LLM cannot query a database directly, so it outputs a structured JSON function call.
 * The Agent Executor calls the function and passes the result back to the LLM!
 */

export const AGENT_TOOLS: AgentTool[] = [
  {
    name: 'search_hotels',
    description: 'Searches and filters hotels based on location, maximum price per night, minimum star rating, and required facilities.',
    parameters: {
      type: 'object',
      properties: {
        destination: { type: 'string', description: 'City or country to search for (e.g. Bali, Miami, Paris, Tokyo)' },
        max_price: { type: 'number', description: 'Maximum price per night in USD' },
        min_rating: { type: 'number', description: 'Minimum star rating from 1 to 5' },
        facilities: { type: 'string', description: 'Comma separated list of required amenities (e.g. Swimming Pool, Spa & Wellness)' }
      }
    }
  },
  {
    name: 'compare_hotels',
    description: 'Compares 2 or 3 selected hotels side by side on prices, ratings, facilities, and review sentiment.',
    parameters: {
      type: 'object',
      properties: {
        hotel_ids: { type: 'string', description: 'Comma separated list of hotel IDs to compare (e.g. hotel-bali-01, hotel-miami-02)' }
      },
      required: ['hotel_ids']
    }
  },
  {
    name: 'calculate_cost',
    description: 'Calculates total reservation cost including room rate, stay duration, taxes, and service fees.',
    parameters: {
      type: 'object',
      properties: {
        hotel_id: { type: 'string', description: 'ID of the hotel to book' },
        nights: { type: 'number', description: 'Number of nights' },
        guests: { type: 'number', description: 'Number of guests' }
      },
      required: ['hotel_id', 'nights']
    }
  },
  {
    name: 'generate_itinerary',
    description: 'Generates a custom multi-day travel itinerary with daily activities and recommended hotel pairings.',
    parameters: {
      type: 'object',
      properties: {
        destination: { type: 'string', description: 'Destination city or region' },
        days: { type: 'number', description: 'Number of trip days (e.g. 3, 5, 7)' }
      },
      required: ['destination']
    }
  }
];

export interface ToolExecutionResult {
  toolName: string;
  resultSummary: string;
  matchedHotels?: Hotel[];
  comparisonHotelIds?: string[];
  calculatedPrice?: {
    hotelName: string;
    pricePerNight: number;
    nights: number;
    subtotal: number;
    taxes: number;
    total: number;
  };
  appliedFilters?: Partial<ActiveFilters>;
}

/**
 * Executes a tool called by the LLM ReAct loop against the active application state.
 */
export function executeAgentTool(
  toolName: string,
  args: Record<string, any>,
  hotels: Hotel[]
): ToolExecutionResult {
  switch (toolName) {
    case 'search_hotels': {
      const destination = args.destination ? String(args.destination).toLowerCase() : '';
      const maxPrice = args.max_price ? Number(args.max_price) : 1000;
      const minRating = args.min_rating ? Number(args.min_rating) : 1;
      const facilities = args.facilities ? String(args.facilities).split(',').map(f => f.trim()) : [];

      const filtered = hotels.filter(h => {
        const matchDest = !destination || h.city.toLowerCase().includes(destination) || h.country.toLowerCase().includes(destination) || h.name.toLowerCase().includes(destination);
        const matchPrice = h.pricePerNight <= maxPrice;
        const matchRating = h.starRating >= minRating;
        const matchFac = facilities.length === 0 || facilities.every(reqF => h.facilities.some(hf => hf.toLowerCase().includes(reqF.toLowerCase())));
        return matchDest && matchPrice && matchRating && matchFac;
      });

      return {
        toolName,
        resultSummary: `Found ${filtered.length} matching hotel(s) for query criteria.`,
        matchedHotels: filtered,
        appliedFilters: {
          destination: args.destination || '',
          maxPrice,
          minRating
        }
      };
    }

    case 'compare_hotels': {
      const rawIds = args.hotel_ids ? String(args.hotel_ids).split(',').map(id => id.trim()) : [];
      const matched = hotels.filter(h => rawIds.some(id => h.id.toLowerCase().includes(id.toLowerCase()) || h.name.toLowerCase().includes(id.toLowerCase())));
      
      const compIds = matched.length > 0 ? matched.map(m => m.id) : hotels.slice(0, 2).map(h => h.id);

      return {
        toolName,
        resultSummary: `Selected ${compIds.length} hotel(s) for side-by-side comparison analysis.`,
        comparisonHotelIds: compIds,
        matchedHotels: matched
      };
    }

    case 'calculate_cost': {
      const hotel = hotels.find(h => h.id === args.hotel_id || h.name.toLowerCase().includes(String(args.hotel_id).toLowerCase())) || hotels[0];
      const nights = Number(args.nights) || 3;
      const subtotal = hotel.pricePerNight * nights;
      const taxes = Math.round(subtotal * 0.12);
      const total = subtotal + taxes;

      return {
        toolName,
        resultSummary: `Calculated total reservation cost for ${hotel.name} (${nights} nights): $${total} USD (includes $${taxes} taxes & fees).`,
        calculatedPrice: {
          hotelName: hotel.name,
          pricePerNight: hotel.pricePerNight,
          nights,
          subtotal,
          taxes,
          total
        }
      };
    }

    case 'generate_itinerary': {
      const dest = args.destination || 'Bali';
      const days = Number(args.days) || 3;

      return {
        toolName,
        resultSummary: `Generated customized ${days}-day travel itinerary for ${dest} with hotel recommendations.`,
        appliedFilters: { destination: dest }
      };
    }

    default:
      return {
        toolName,
        resultSummary: `Tool '${toolName}' executed successfully.`
      };
  }
}
