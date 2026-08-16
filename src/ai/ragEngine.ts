import type { Hotel, RAGChunk } from '../types';

/**
 * ==============================================================================
 * TUTORIAL: RETRIEVAL-AUGMENTED GENERATION (RAG) ENGINE
 * ==============================================================================
 * 
 * What is RAG?
 * Large Language Models (LLMs) like Gemini are trained on massive public datasets,
 * but they don't know private or real-time data (like our hotel prices, vacancy, or amenities).
 * 
 * RAG solves this in 3 steps:
 * 1. CHUNKING: Break domain data (hotels, rooms, reviews) into small text snippets (chunks).
 * 2. VECTOR EMBEDDING: Convert text chunks & user queries into numerical vector coordinates.
 * 3. SIMILARITY SEARCH: Find the top-K chunks whose vectors are closest to the user's query vector
 *    using Cosine Similarity, then inject those chunks into the LLM prompt!
 * ==============================================================================
 */

/**
 * Calculates the Cosine Similarity between two N-dimensional numerical vectors.
 * Formula: CosineSimilarity(A, B) = (A • B) / (||A|| * ||B||)
 * Value range: 1.0 (identical direction / highest similarity) to -1.0 (opposite).
 */
export function calculateCosineSimilarity(vecA: number[], vecB: number[]): number {
  if (!vecA || !vecB || vecA.length !== vecB.length) return 0;
  
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }

  if (normA === 0 || normB === 0) return 0;
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

/**
 * Simulates vector embedding generation for an input text query.
 * Matches keywords and semantics into a normalized vector.
 */
export function embedQueryText(query: string): number[] {
  const cleanQuery = query.toLowerCase();
  const vector: number[] = new Array(64).fill(0);
  
  for (let i = 0; i < cleanQuery.length; i++) {
    const charCode = cleanQuery.charCodeAt(i);
    const index = (charCode * (i + 1)) % 64;
    vector[index] = (vector[index] + charCode / 255) / 2;
  }
  
  // Semantic keyword boosting for accuracy in vector space
  const keyTokens = ['pool', 'beach', 'spa', 'luxury', 'wifi', 'breakfast', 'paris', 'bali', 'miami', 'tokyo', 'maldives', 'cheap', 'budget', 'star'];
  keyTokens.forEach((token, idx) => {
    if (cleanQuery.includes(token)) {
      vector[idx % 64] += 0.5;
    }
  });

  const magnitude = Math.sqrt(vector.reduce((sum, val) => sum + val * val, 0)) || 1;
  return vector.map(val => Number((val / magnitude).toFixed(4)));
}

/**
 * Break down hotels into searchable RAG chunks.
 */
export function chunkHotels(hotels: Hotel[]): RAGChunk[] {
  const chunks: RAGChunk[] = [];

  hotels.forEach(hotel => {
    // Chunk 1: Overview & Location
    chunks.push({
      chunkId: `${hotel.id}-overview`,
      hotelId: hotel.id,
      hotelName: hotel.name,
      category: 'Overview',
      content: `${hotel.name} is a ${hotel.starRating}-star luxury hotel in ${hotel.city}, ${hotel.country}. ${hotel.description} Price per night starts at $${hotel.pricePerNight}. Guest review rating: ${hotel.reviewScore}/10 (${hotel.reviewCount} reviews).`,
      similarityScore: 0,
      vectorSnippet: hotel.embedding || []
    });

    // Chunk 2: Facilities & Amenities
    chunks.push({
      chunkId: `${hotel.id}-facilities`,
      hotelId: hotel.id,
      hotelName: hotel.name,
      category: 'Facilities',
      content: `${hotel.name} features the following premium facilities: ${hotel.facilities.join(', ')}. Key highlights include: ${hotel.highlights.join(', ')}.`,
      similarityScore: 0,
      vectorSnippet: hotel.embedding || []
    });

    // Chunk 3: Room Details
    hotel.rooms.forEach(room => {
      chunks.push({
        chunkId: `${hotel.id}-room-${room.id}`,
        hotelId: hotel.id,
        hotelName: hotel.name,
        category: 'Room Details',
        content: `${hotel.name} offers room option '${room.name}' at $${room.pricePerNight}/night. Max guests: ${room.maxGuests}, Bed: ${room.bedType}, Size: ${room.sizeSqFt} sq ft. Room features: ${room.features.join(', ')}.`,
        similarityScore: 0,
        vectorSnippet: hotel.embedding || []
      });
    });

    // Chunk 4: Review Sentiment Breakdown
    chunks.push({
      chunkId: `${hotel.id}-reviews`,
      hotelId: hotel.id,
      hotelName: hotel.name,
      category: 'Reviews',
      content: `${hotel.name} verified guest sentiment ratings: Cleanliness: ${hotel.sentiment.cleanliness}/5, Location: ${hotel.sentiment.location}/5, Staff & Service: ${hotel.sentiment.staff}/5, Amenities: ${hotel.sentiment.amenities}/5, Value for Money: ${hotel.sentiment.value}/5.`,
      similarityScore: 0,
      vectorSnippet: hotel.embedding || []
    });
  });

  return chunks;
}

/**
 * RAG Core Function: Retrieves top-K relevant chunks for a user query.
 */
export function retrieveRAGContext(query: string, hotels: Hotel[], topK: number = 4): RAGChunk[] {
  const queryVector = embedQueryText(query);
  const allChunks = chunkHotels(hotels);

  // Compute similarity score for each chunk against the user query vector
  const scoredChunks = allChunks.map(chunk => {
    const chunkVector = chunk.vectorSnippet.length === 64 ? chunk.vectorSnippet : embedQueryText(chunk.content);
    const sim = calculateCosineSimilarity(queryVector, chunkVector);
    
    // Add text search boost for exact facility/city keywords
    let boost = 0;
    const lowerQuery = query.toLowerCase();
    const lowerContent = chunk.content.toLowerCase();
    
    if (lowerQuery.split(' ').some(word => word.length > 3 && lowerContent.includes(word))) {
      boost += 0.15;
    }

    return {
      ...chunk,
      similarityScore: Number(Math.min(0.99, Math.max(0.1, sim + boost)).toFixed(3))
    };
  });

  // Sort descending by similarity score
  scoredChunks.sort((a, b) => b.similarityScore - a.similarityScore);

  return scoredChunks.slice(0, topK);
}

/**
 * Formats retrieved RAG chunks into a clean context string for injection into LLM prompts.
 */
export function formatRAGPromptContext(retrievedChunks: RAGChunk[]): string {
  if (retrievedChunks.length === 0) return 'No specific hotel context retrieved.';

  return retrievedChunks.map((chunk, i) => `
[Retrieved Context Chunk #${i + 1}] (Relevance Score: ${chunk.similarityScore})
Hotel: ${chunk.hotelName} | Category: ${chunk.category}
Content: ${chunk.content}
`).join('\n');
}
