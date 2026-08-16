/**
 * Core Data Models & TypeScript Interfaces for RoamAI
 * 
 * Educational note: Strong typing ensures compile-time safety across
 * our RAG vector retriever, LLM function calling schemas, and React UI components.
 */

export type FacilityType = 
  | 'Free Wi-Fi'
  | 'Swimming Pool'
  | 'Spa & Wellness'
  | 'Fitness Center'
  | 'Ocean View'
  | 'Breakfast Included'
  | 'Pet Friendly'
  | 'Rooftop Bar'
  | 'Airport Shuttle'
  | 'EV Charger'
  | 'All-Inclusive'
  | 'Private Beach';

export interface RoomOption {
  id: string;
  name: string;
  pricePerNight: number;
  maxGuests: number;
  bedType: string;
  sizeSqFt: number;
  features: string[];
  image: string;
}

export interface ReviewSentiment {
  cleanliness: number; // 0 to 5
  location: number;
  staff: number;
  value: number;
  amenities: number;
}

export interface Hotel {
  id: string;
  name: string;
  tagline: string;
  city: string;
  country: string;
  address: string;
  description: string;
  pricePerNight: number;
  starRating: number; // 1 to 5 stars
  reviewScore: number; // 0 to 10 scale
  reviewCount: number;
  images: string[];
  facilities: FacilityType[];
  rooms: RoomOption[];
  sentiment: ReviewSentiment;
  coordinates: {
    lat: number;
    lng: number;
  };
  // Vector representation (384-dimensional vector embedding simulation for RAG)
  embedding?: number[];
  highlights: string[];
}

export interface Booking {
  bookingId: string;
  hotelId: string;
  hotelName: string;
  hotelImage: string;
  roomName: string;
  checkInDate: string;
  checkOutDate: string;
  nights: number;
  guests: number;
  pricePerNight: number;
  subtotal: number;
  taxesAndFees: number;
  totalAmount: number;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
  createdAt: string;
  guestName: string;
  guestEmail: string;
}

/** RAG Retrieval Result Chunk */
export interface RAGChunk {
  chunkId: string;
  hotelId: string;
  hotelName: string;
  content: string;
  similarityScore: number; // 0 to 1 (Cosine similarity)
  category: 'Overview' | 'Facilities' | 'Room Details' | 'Reviews';
  vectorSnippet: number[];
}

/** ReAct Agent Tool Definition Schema (LangChain Compatible) */
export interface AgentTool {
  name: string;
  description: string;
  parameters: {
    type: string;
    properties: Record<string, { type: string; description: string }>;
    required?: string[];
  };
}

/** ReAct Agent Step (Thought -> Action -> Observation -> Final Response) */
export interface AgentStep {
  stepNumber: number;
  thought: string;
  actionTool?: string;
  actionInput?: Record<string, any>;
  observation?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'agent' | 'system';
  text: string;
  timestamp: string;
  thoughtSteps?: AgentStep[];
  retrievedRAGChunks?: RAGChunk[];
  suggestedHotels?: Hotel[];
  comparisonHotelIds?: string[];
  actionType?: 'SHOW_HOTELS' | 'SHOW_COMPARISON' | 'PROMPT_BOOKING' | 'GENERATE_ITINERARY';
}

export interface ActiveFilters {
  destination: string;
  minPrice: number;
  maxPrice: number;
  minRating: number; // star rating 1-5
  minReviewScore: number; // 0-10
  selectedFacilities: FacilityType[];
  sortBy: 'price-asc' | 'price-desc' | 'rating-desc' | 'popularity';
}
