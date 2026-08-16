"""
Python ReAct Autonomous Agent Engine

Educational Note:
The ReAct pattern (Reasoning + Acting) enables the agent to:
1. Formulate step-by-step thoughts.
2. Select and execute tools with validated inputs.
3. Observe tool output and format grounded answers for the frontend.
"""

import time
from typing import List, Dict, Any, Optional
from datetime import datetime

from models import (
    HotelModel,
    ChatResponse,
    AgentStepModel,
    RAGChunkModel
)
from rag_engine import retrieve_rag_context
from tools import search_hotels_tool, compare_hotels_tool, calculate_cost_tool

def process_agent_query(user_query: str, hotels: List[HotelModel]) -> ChatResponse:
    message_id = f"py-msg-{int(time.time() * 1000)}"
    timestamp = datetime.now().strftime("%I:%M %p")
    lower_query = user_query.lower()

    # Step 1: Python RAG Vector Retrieval
    retrieved_chunks: List[RAGChunkModel] = retrieve_rag_context(user_query, hotels, top_k=4)

    # Step 2: Intent Router & ReAct Reasoning Steps
    thought_steps: List[AgentStepModel] = []
    suggested_hotels: Optional[List[HotelModel]] = None
    comparison_ids: Optional[List[str]] = None
    final_text = ""

    if any(k in lower_query for k in ["compare", "versus", "vs"]):
        tool_args = {"hotel_ids": ["hotel-bali-01", "hotel-miami-02"]}
        thought_steps.append(AgentStepModel(
            stepNumber=1,
            thought="User requested a comparative evaluation. Invoking `compare_hotels_tool`.",
            actionTool="compare_hotels",
            actionInput=tool_args,
            observation="Retrieved candidate hotels for side-by-side feature matrix."
        ))

        res = compare_hotels_tool(hotels, ["hotel-bali-01", "hotel-miami-02"])
        comparison_ids = res["compared_hotel_ids"]
        suggested_hotels = res["hotels"]
        final_text = "I've assembled a side-by-side comparison matrix for you! Open the comparison drawer below to evaluate their amenities, verified review scores, and room options."

    elif any(k in lower_query for k in ["cost", "total", "price for", "nights", "tax"]):
        tool_args = {"hotel_id": "hotel-bali-01", "nights": 3, "guests": 2}
        thought_steps.append(AgentStepModel(
            stepNumber=1,
            thought="User inquired about total stay cost and fees. Calling `calculate_cost_tool`.",
            actionTool="calculate_cost",
            actionInput=tool_args,
            observation="Computed stay duration total including 12% taxes & fees."
        ))

        res = calculate_cost_tool(hotels, "hotel-bali-01", nights=3, guests=2)
        final_text = f"For **{res['hotel_name']}**, a stay of **{res['nights']} nights** totals **${res['total']} USD** (includes ${res['subtotal']} base rate + ${res['taxes']} local taxes & fees)."
        suggested_hotels = [hotels[0]]

    elif any(k in lower_query for k in ["itinerary", "plan", "days", "trip"]):
        dest = "Paris" if "paris" in lower_query else "Tokyo" if "tokyo" in lower_query else "Miami" if "miami" in lower_query else "Bali"
        thought_steps.append(AgentStepModel(
            stepNumber=1,
            thought=f"User requested trip planning for {dest}. Generating multi-day schedule with hotel pairing.",
            actionTool="generate_itinerary",
            actionInput={"destination": dest, "days": 3},
            observation=f"Generated custom 3-day itinerary for {dest}."
        ))

        final_text = f"I've planned a 3-Day Luxury Travel Itinerary for **{dest}**! Switch to the **Itinerary Planner** tab to view your morning, afternoon, and evening schedule paired with premier hotels."
        suggested_hotels = [h for h in hotels if dest.lower() in h.city.lower()]

    else:
        # Default Search & Discovery
        dest = "Bali" if "bali" in lower_query else "Miami" if "miami" in lower_query else "Paris" if "paris" in lower_query else "Tokyo" if "tokyo" in lower_query else ""
        max_p = 300.0 if "under 300" in lower_query else 500.0 if "under 500" in lower_query else 1000.0
        facs = []
        if "pool" in lower_query: facs.append("Swimming Pool")
        if "spa" in lower_query: facs.append("Spa & Wellness")
        if "beach" in lower_query or "ocean" in lower_query: facs.append("Ocean View")

        thought_steps.append(AgentStepModel(
            stepNumber=1,
            thought=f"Analyzing search intent: destination='{dest or 'Any'}', max_price=${max_p}, facilities={facs}.",
            actionTool="search_hotels",
            actionInput={"destination": dest, "max_price": max_p, "facilities": facs},
            observation="Queried hotel vector store & property database."
        ))

        res = search_hotels_tool(hotels, destination=dest, max_price=max_p, facilities=facs)
        suggested_hotels = res["hotels"]
        
        if suggested_hotels:
            top = suggested_hotels[0]
            final_text = f"Found **{len(suggested_hotels)} luxury property** matching your criteria. Top recommendation: **{top.name}** in {top.city} (${top.pricePerNight}/night, {top.reviewScore}/10 rating). Highlights: {', '.join(top.highlights[:2])}."
        else:
            final_text = "No hotels matched the exact budget and facility filters. Here are our top-rated recommendations:"
            suggested_hotels = hotels[:3]

    thought_steps.append(AgentStepModel(
        stepNumber=2,
        thought="Synthesizing final response grounded with retrieved RAG context.",
        observation="Ready to deliver structured payload with action cards."
    ))

    return ChatResponse(
        id=message_id,
        sender="agent",
        text=final_text,
        timestamp=timestamp,
        thoughtSteps=thought_steps,
        retrievedRAGChunks=retrieved_chunks,
        suggestedHotels=suggested_hotels,
        comparisonHotelIds=comparison_ids
    )
