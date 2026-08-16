"""
LangChain-style Python Tool Registry for RoamAI Agent

Educational Note:
Tools empower AI models with the ability to query real data stores,
perform deterministic math calculations, and produce structured outputs.
"""

from typing import List, Dict, Any, Optional
from models import HotelModel

def search_hotels_tool(
    hotels: List[HotelModel],
    destination: Optional[str] = None,
    max_price: Optional[float] = 1000.0,
    min_rating: Optional[int] = 1,
    facilities: Optional[List[str]] = None
) -> Dict[str, Any]:
    dest = destination.lower() if destination else ""
    facilities = facilities or []
    
    results = []
    for h in hotels:
        match_dest = not dest or dest in h.city.lower() or dest in h.country.lower() or dest in h.name.lower()
        match_price = h.pricePerNight <= (max_price or 1000.0)
        match_rating = h.starRating >= (min_rating or 1)
        match_fac = not facilities or all(any(req.lower() in hf.lower() for hf in h.facilities) for req in facilities)

        if match_dest and match_price and match_rating and match_fac:
            results.append(h)

    return {
        "tool_name": "search_hotels",
        "matched_count": len(results),
        "hotels": results,
        "summary": f"Found {len(results)} hotel(s) matching criteria."
    }

def compare_hotels_tool(
    hotels: List[HotelModel],
    hotel_ids: List[str]
) -> Dict[str, Any]:
    matched = [h for h in hotels if any(req_id.lower() in h.id.lower() or req_id.lower() in h.name.lower() for req_id in hotel_ids)]
    if not matched:
        matched = hotels[:2]

    return {
        "tool_name": "compare_hotels",
        "compared_hotel_ids": [h.id for h in matched],
        "hotels": matched,
        "summary": f"Selected {len(matched)} properties for side-by-side comparison."
    }

def calculate_cost_tool(
    hotels: List[HotelModel],
    hotel_id: str,
    nights: int = 3,
    guests: int = 2
) -> Dict[str, Any]:
    hotel = next((h for h in hotels if h.id == hotel_id or hotel_id.lower() in h.name.lower()), hotels[0])
    subtotal = hotel.pricePerNight * nights
    taxes = round(subtotal * 0.12, 2)
    total = subtotal + taxes

    return {
        "tool_name": "calculate_cost",
        "hotel_name": hotel.name,
        "nights": nights,
        "guests": guests,
        "price_per_night": hotel.pricePerNight,
        "subtotal": subtotal,
        "taxes": taxes,
        "total": total,
        "summary": f"Total stay cost for {hotel.name} ({nights} nights): ${total} USD."
    }
