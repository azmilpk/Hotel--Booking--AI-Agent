"""
Pydantic Data Models for RoamAI Python Backend

Educational Note:
Pydantic guarantees automatic request validation, type enforcement,
and serialization to/from JSON for FastAPI endpoints.
"""

from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field

class RoomOptionModel(BaseModel):
    id: str
    name: str
    pricePerNight: float
    maxGuests: int
    bedType: str
    sizeSqFt: int
    features: List[str]
    image: str

class SentimentModel(BaseModel):
    cleanliness: float
    location: float
    staff: float
    value: float
    amenities: float

class HotelModel(BaseModel):
    id: str
    name: str
    tagline: str
    city: str
    country: str
    address: str
    description: str
    pricePerNight: float
    starRating: int
    reviewScore: float
    reviewCount: int
    images: List[str]
    facilities: List[str]
    sentiment: SentimentModel
    coordinates: Dict[str, float]
    highlights: List[str]
    rooms: List[RoomOptionModel]
    embedding: Optional[List[float]] = None

class RAGChunkModel(BaseModel):
    chunkId: str
    hotelId: str
    hotelName: str
    category: str
    content: str
    similarityScore: float
    vectorSnippet: List[float] = Field(default_factory=list)

class AgentStepModel(BaseModel):
    stepNumber: int
    thought: str
    actionTool: Optional[str] = None
    actionInput: Optional[Dict[str, Any]] = None
    observation: Optional[str] = None

class ChatRequest(BaseModel):
    message: str
    conversationHistory: Optional[List[Dict[str, Any]]] = None

class ChatResponse(BaseModel):
    id: str
    sender: str = "agent"
    text: str
    timestamp: str
    thoughtSteps: List[AgentStepModel]
    retrievedRAGChunks: List[RAGChunkModel]
    suggestedHotels: Optional[List[HotelModel]] = None
    comparisonHotelIds: Optional[List[str]] = None

class RAGQueryRequest(BaseModel):
    query: str
    topK: Optional[int] = 4

class RAGQueryResponse(BaseModel):
    query: str
    queryVectorSnippet: List[float]
    retrievedChunks: List[RAGChunkModel]

class CalculateCostRequest(BaseModel):
    hotelId: str
    nights: int = 3
    guests: int = 2

class CalculateCostResponse(BaseModel):
    hotelName: str
    pricePerNight: float
    nights: int
    guests: int
    subtotal: float
    taxesAndFees: float
    totalAmount: float
