"""
Hotel Knowledge Base & Vector Store for Python Backend

Educational Note:
In this module, we maintain our structured hotel property data and generate
64-dimensional vector embeddings used by the Python RAG engine.
"""

import math
from typing import List
from models import HotelModel, RoomOptionModel, SentimentModel

def generate_embedding(text: str) -> List[float]:
    """
    Generates a deterministic 64-dimensional unit vector embedding for text.
    Uses numpy / mathematical normalization for cosine similarity search.
    """
    clean_text = text.lower()
    embedding = [0.0] * 64
    
    for i, char in enumerate(clean_text):
        char_code = ord(char)
        idx = (char_code * (i + 1)) % 64
        embedding[idx] = (embedding[idx] + char_code / 255.0) / 2.0

    # Semantic keyword boosting for vector similarity accuracy
    semantic_tokens = ['pool', 'beach', 'spa', 'luxury', 'wifi', 'breakfast', 'paris', 'bali', 'miami', 'tokyo', 'maldives', 'cheap', 'budget', 'star']
    for idx, token in enumerate(semantic_tokens):
        if token in clean_text:
            embedding[idx % 64] += 0.5

    # L2 Normalization
    magnitude = math.sqrt(sum(v * v for v in embedding)) or 1.0
    return [round(v / magnitude, 4) for v in embedding]

RAW_HOTELS_DATA = [
    {
        "id": "hotel-bali-01",
        "name": "Ayu Maya Sanctuary & Spa",
        "tagline": "Eco-luxury cliffside retreat overlooking the Indian Ocean",
        "city": "Uluwatu, Bali",
        "country": "Indonesia",
        "address": "Jl. Pantai Suluban No. 88, Uluwatu, Bali",
        "description": "Perched high on the limestone cliffs of Uluwatu, Ayu Maya Sanctuary offers breathtaking ocean views, private infinity pool villas, holistic Ayurvedic spa treatments, and organic farm-to-table dining. Ideal for honeymooners and wellness seekers seeking tranquility.",
        "pricePerNight": 280.0,
        "starRating": 5,
        "reviewScore": 9.6,
        "reviewCount": 342,
        "images": [
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80"
        ],
        "facilities": ["Swimming Pool", "Spa & Wellness", "Ocean View", "Breakfast Included", "Free Wi-Fi", "Pet Friendly"],
        "sentiment": {
            "cleanliness": 4.9,
            "location": 4.8,
            "staff": 4.9,
            "value": 4.6,
            "amenities": 4.8
        },
        "coordinates": {"lat": -8.8149, "lng": 115.0884},
        "highlights": ["Private Infinity Pool", "Daily Sunset Yoga", "Oceanfront Dining", "Butler Service"],
        "rooms": [
            {
                "id": "room-bali-1",
                "name": "Ocean Cliffside Villa",
                "pricePerNight": 280.0,
                "maxGuests": 2,
                "bedType": "1 King Bed",
                "sizeSqFt": 850,
                "features": ["Private Pool", "Ocean View", "Marble Bath", "Espresso Machine"],
                "image": "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80"
            },
            {
                "id": "room-bali-2",
                "name": "Grand Sanctuary Suite",
                "pricePerNight": 420.0,
                "maxGuests": 4,
                "bedType": "2 King Beds",
                "sizeSqFt": 1400,
                "features": ["Plunge Pool", "Panoramic Ocean Terrace", "Outdoor Shower", "Personal Butler"],
                "image": "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80"
            }
        ]
    },
    {
        "id": "hotel-miami-02",
        "name": "The Luminary South Beach",
        "tagline": "Art-Deco glamour meets modern oceanfront luxury",
        "city": "Miami Beach",
        "country": "United States",
        "address": "1701 Collins Ave, Miami Beach, FL 33139",
        "description": "Located in the heart of South Beach, The Luminary pairs iconic 1930s Art Deco architecture with high-tech guest suites, a vibrant rooftop cocktail lounge, oceanfront cabana pools, and a state-of-the-art gym.",
        "pricePerNight": 350.0,
        "starRating": 5,
        "reviewScore": 9.3,
        "reviewCount": 512,
        "images": [
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1000&q=80"
        ],
        "facilities": ["Swimming Pool", "Rooftop Bar", "Fitness Center", "Private Beach", "Free Wi-Fi", "EV Charger"],
        "sentiment": {
            "cleanliness": 4.8,
            "location": 4.9,
            "staff": 4.7,
            "value": 4.4,
            "amenities": 4.9
        },
        "coordinates": {"lat": 25.7907, "lng": -80.1300},
        "highlights": ["Beachfront Access", "Rooftop DJ Pool Sessions", "Mixology Bar", "Valet EV Charging"],
        "rooms": [
            {
                "id": "room-miami-1",
                "name": "Art Deco Ocean King",
                "pricePerNight": 350.0,
                "maxGuests": 2,
                "bedType": "1 King Bed",
                "sizeSqFt": 550,
                "features": ["Ocean Front Balcony", "Surround Sound System", "Custom Minibar"],
                "image": "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80"
            }
        ]
    },
    {
        "id": "hotel-paris-03",
        "name": "Le Grand Monarque Palais",
        "tagline": "Historic French elegance steps away from the Eiffel Tower",
        "city": "Paris",
        "country": "France",
        "address": "24 Avenue Montaigne, 75008 Paris",
        "description": "An architectural jewel situated on Avenue Montaigne, Le Grand Monarque offers Michelin-starred dining, classic Haussmannian balconies with Eiffel Tower views, a Guerlain spa, and refined Parisian hospitality.",
        "pricePerNight": 490.0,
        "starRating": 5,
        "reviewScore": 9.7,
        "reviewCount": 620,
        "images": [
            "https://images.unsplash.com/photo-1549294413-26f195200c16?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80"
        ],
        "facilities": ["Spa & Wellness", "Breakfast Included", "Free Wi-Fi", "Airport Shuttle", "Fitness Center"],
        "sentiment": {
            "cleanliness": 5.0,
            "location": 5.0,
            "staff": 4.9,
            "value": 4.3,
            "amenities": 4.8
        },
        "coordinates": {"lat": 48.8667, "lng": 2.3081},
        "highlights": ["Eiffel Tower View Balcony", "Michelin 2-Star Restaurant", "Guerlain Thermal Spa"],
        "rooms": [
            {
                "id": "room-paris-1",
                "name": "Deluxe Eiffel View Room",
                "pricePerNight": 490.0,
                "maxGuests": 2,
                "bedType": "1 Queen Bed",
                "sizeSqFt": 420,
                "features": ["Balcony View of Eiffel Tower", "Hermes Toiletries", "French Breakfast"],
                "image": "https://images.unsplash.com/photo-1549294413-26f195200c16?auto=format&fit=crop&w=800&q=80"
            }
        ]
    },
    {
        "id": "hotel-tokyo-04",
        "name": "Neo-Tokyo Skylight Hotel",
        "tagline": "Futuristic high-tech sanctuary over Shinjuku lights",
        "city": "Tokyo",
        "country": "Japan",
        "address": "3-14-1 Nishi-Shinjuku, Tokyo 160-0023",
        "description": "Occupying the top 15 floors of Shinjuku Skylight Tower, this hotel blends Japanese minimalist aesthetic with AI room automation, automated tea ceremony masters, panoramic skyline views, and tranquil Onsen hot spring baths.",
        "pricePerNight": 210.0,
        "starRating": 4,
        "reviewScore": 9.4,
        "reviewCount": 480,
        "images": [
            "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1000&q=80"
        ],
        "facilities": ["Spa & Wellness", "Fitness Center", "Free Wi-Fi", "EV Charger", "Breakfast Included"],
        "sentiment": {
            "cleanliness": 5.0,
            "location": 4.8,
            "staff": 4.8,
            "value": 4.7,
            "amenities": 4.7
        },
        "coordinates": {"lat": 35.6895, "lng": 139.6917},
        "highlights": ["Natural Indoor Onsen Bath", "Smart Room Voice Controls", "Craft Sake Lounge"],
        "rooms": [
            {
                "id": "room-tokyo-1",
                "name": "Tatami Executive Suite",
                "pricePerNight": 210.0,
                "maxGuests": 3,
                "bedType": "Custom Futon / King Bed",
                "sizeSqFt": 500,
                "features": ["Skyline Window Wall", "Soaking Cedar Tub", "Matcha Tea Bar"],
                "image": "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80"
            }
        ]
    }
]

def get_all_hotels() -> List[HotelModel]:
    hotels = []
    for h in RAW_HOTELS_DATA:
        text_blob = f"{h['name']} {h['tagline']} {h['city']} {h['country']} {h['description']} {' '.join(h['facilities'])} {' '.join(h['highlights'])}"
        emb = generate_embedding(text_blob)
        hotel_obj = HotelModel(
            id=h["id"],
            name=h["name"],
            tagline=h["tagline"],
            city=h["city"],
            country=h["country"],
            address=h["address"],
            description=h["description"],
            pricePerNight=h["pricePerNight"],
            starRating=h["starRating"],
            reviewScore=h["reviewScore"],
            reviewCount=h["reviewCount"],
            images=h["images"],
            facilities=h["facilities"],
            sentiment=SentimentModel(**h["sentiment"]),
            coordinates=h["coordinates"],
            highlights=h["highlights"],
            rooms=[RoomOptionModel(**r) for r in h["rooms"]],
            embedding=emb
        )
        hotels.append(hotel_obj)
    return hotels
