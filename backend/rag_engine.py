"""
Python RAG (Retrieval-Augmented Generation) Vector Similarity Engine

Educational Masterclass:
1. Cosine Similarity Formula: (A • B) / (||A|| * ||B||)
2. Document Chunking: Splitting unstructured hotel data into discrete searchable blocks.
3. Top-K Context Retrieval: Selecting the highest-scoring vector matches to ground the LLM.
"""

import math
from typing import List
from models import HotelModel, RAGChunkModel
from hotels_db import generate_embedding

def calculate_cosine_similarity(vec_a: List[float], vec_b: List[float]) -> float:
    """
    Computes the cosine of the angle between two N-dimensional vectors.
    """
    if not vec_a or not vec_b or len(vec_a) != len(vec_b):
        return 0.0

    dot_product = sum(a * b for a, b in zip(vec_a, vec_b))
    norm_a = math.sqrt(sum(a * a for a in vec_a))
    norm_b = math.sqrt(sum(b * b for b in vec_b))

    if norm_a == 0.0 or norm_b == 0.0:
        return 0.0

    return dot_product / (norm_a * norm_b)

def chunk_hotels(hotels: List[HotelModel]) -> List[RAGChunkModel]:
    """
    Chunks property details into focused semantic units for the vector store.
    """
    chunks = []
    for h in hotels:
        # 1. Overview Chunk
        chunks.append(RAGChunkModel(
            chunkId=f"{h.id}-overview",
            hotelId=h.id,
            hotelName=h.name,
            category="Overview",
            content=f"{h.name} is a {h.starRating}-star luxury hotel in {h.city}, {h.country}. {h.description} Starting rate: ${h.pricePerNight}/night. Verified review score: {h.reviewScore}/10 ({h.reviewCount} reviews).",
            similarityScore=0.0,
            vectorSnippet=h.embedding or []
        ))

        # 2. Facilities Chunk
        chunks.append(RAGChunkModel(
            chunkId=f"{h.id}-facilities",
            hotelId=h.id,
            hotelName=h.name,
            category="Facilities",
            content=f"{h.name} features the following amenities: {', '.join(h.facilities)}. Highlights include: {', '.join(h.highlights)}.",
            similarityScore=0.0,
            vectorSnippet=h.embedding or []
        ))

        # 3. Room Option Chunks
        for r in h.rooms:
            chunks.append(RAGChunkModel(
                chunkId=f"{h.id}-room-{r.id}",
                hotelId=h.id,
                hotelName=h.name,
                category="Room Details",
                content=f"{h.name} offers room '{r.name}' at ${r.pricePerNight}/night. Max guests: {r.maxGuests}, Bed: {r.bedType}, Size: {r.sizeSqFt} sq ft. Features: {', '.join(r.features)}.",
                similarityScore=0.0,
                vectorSnippet=h.embedding or []
            ))

        # 4. Reviews & Sentiment Chunk
        chunks.append(RAGChunkModel(
            chunkId=f"{h.id}-reviews",
            hotelId=h.id,
            hotelName=h.name,
            category="Reviews",
            content=f"{h.name} guest sentiment ratings: Cleanliness: {h.sentiment.cleanliness}/5, Location: {h.sentiment.location}/5, Staff: {h.sentiment.staff}/5, Value: {h.sentiment.value}/5, Amenities: {h.sentiment.amenities}/5.",
            similarityScore=0.0,
            vectorSnippet=h.embedding or []
        ))

    return chunks

def retrieve_rag_context(query: str, hotels: List[HotelModel], top_k: int = 4) -> List[RAGChunkModel]:
    """
    RAG Core: Converts query into vector embedding, scores all chunks, and returns top-K results.
    """
    query_vector = generate_embedding(query)
    all_chunks = chunk_hotels(hotels)
    lower_query = query.lower()

    scored_chunks = []
    for chunk in all_chunks:
        sim = calculate_cosine_similarity(query_vector, chunk.vectorSnippet)
        
        # Keyword booster
        boost = 0.0
        for word in lower_query.split():
            if len(word) > 3 and word in chunk.content.lower():
                boost += 0.15

        final_score = round(min(0.99, max(0.10, sim + boost)), 3)
        chunk_copy = chunk.model_copy()
        chunk_copy.similarityScore = final_score
        scored_chunks.append(chunk_copy)

    # Sort descending by score
    scored_chunks.sort(key=lambda c: c.similarityScore, reverse=True)
    return scored_chunks[:top_k]

def format_rag_prompt_context(chunks: List[RAGChunkModel]) -> str:
    if not chunks:
        return "No specific hotel context retrieved."

    lines = []
    for i, c in enumerate(chunks):
        lines.append(f"[Chunk #{i+1}] Hotel: {c.hotelName} ({c.category}) - Sim: {c.similarityScore}\nContent: {c.content}")
    return "\n\n".join(lines)
