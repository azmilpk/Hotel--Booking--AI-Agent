"""
FastAPI Server Entrypoint for RoamAI

Run with:
uvicorn main:app --reload --port 8000
"""

from typing import List
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from models import (
    HotelModel,
    ChatRequest,
    ChatResponse,
    RAGQueryRequest,
    RAGQueryResponse,
    CalculateCostRequest,
    CalculateCostResponse
)
from hotels_db import get_all_hotels, generate_embedding
from rag_engine import retrieve_rag_context
from agent_engine import process_agent_query
from tools import calculate_cost_tool

app = FastAPI(
    title="RoamAI Python Backend",
    description="FastAPI + RAG Vector Engine + ReAct Agent for Luxury Travel & Hotel Booking",
    version="2.4.0"
)

# Configure CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory hotel database
HOTELS_DATABASE: List[HotelModel] = get_all_hotels()

@app.get("/")
def root():
    return {
        "status": "online",
        "service": "RoamAI Python AI Backend",
        "docs_url": "http://localhost:8000/docs",
        "endpoints": ["/api/hotels", "/api/chat", "/api/rag/query", "/api/calculate-cost"]
    }

@app.get("/api/hotels", response_model=List[HotelModel])
def get_hotels():
    """Retrieve all hotel properties from the backend knowledge base."""
    return HOTELS_DATABASE

@app.post("/api/chat", response_model=ChatResponse)
def chat_endpoint(req: ChatRequest):
    """
    Process conversational query via Python ReAct Agent with RAG retrieval.
    """
    if not req.message.strip():
        raise HTTPException(status_code=400, detail="Message cannot be empty.")
    
    response = process_agent_query(req.message, HOTELS_DATABASE)
    return response

@app.post("/api/rag/query", response_model=RAGQueryResponse)
def rag_query_endpoint(req: RAGQueryRequest):
    """
    Execute vector similarity search across chunked hotel knowledge base.
    """
    query_vector = generate_embedding(req.query)
    chunks = retrieve_rag_context(req.query, HOTELS_DATABASE, top_k=req.topK or 4)
    
    return RAGQueryResponse(
        query=req.query,
        queryVectorSnippet=query_vector[:16],
        retrievedChunks=chunks
    )

@app.post("/api/calculate-cost", response_model=CalculateCostResponse)
def calculate_cost_endpoint(req: CalculateCostRequest):
    """
    Compute stay duration subtotal, taxes, and final total.
    """
    res = calculate_cost_tool(HOTELS_DATABASE, req.hotelId, nights=req.nights, guests=req.guests)
    return CalculateCostResponse(
        hotelName=res["hotel_name"],
        pricePerNight=res["price_per_night"],
        nights=res["nights"],
        guests=res["guests"],
        subtotal=res["subtotal"],
        taxesAndFees=res["taxes"],
        totalAmount=res["total"]
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
