import type { Hotel } from '../types';

/**
 * Generate a deterministic pseudo-embedding vector for vector database search simulation.
 * In a production RAG system, this would be computed by an Embedding Model like text-embedding-004.
 */
function generateDeterministicEmbedding(text: string): number[] {
  const embedding: number[] = new Array(64).fill(0);
  for (let i = 0; i < text.length; i++) {
    const charCode = text.charCodeAt(i);
    const index = (charCode * (i + 1)) % 64;
    embedding[index] = (embedding[index] + charCode / 255) / 2;
  }
  // Normalize vector to unit length for Cosine Similarity
  const magnitude = Math.sqrt(embedding.reduce((sum, val) => sum + val * val, 0)) || 1;
  return embedding.map(val => Number((val / magnitude).toFixed(4)));
}

export const INITIAL_HOTELS: Hotel[] = [
  {
    id: 'hotel-bali-01',
    name: 'Ayu Maya Sanctuary & Spa',
    tagline: 'Eco-luxury cliffside retreat overlooking the Indian Ocean',
    city: 'Uluwatu, Bali',
    country: 'Indonesia',
    address: 'Jl. Pantai Suluban No. 88, Uluwatu, Bali',
    description: 'Perched high on the limestone cliffs of Uluwatu, Ayu Maya Sanctuary offers breathtaking ocean views, private infinity pool villas, holistic Ayurvedic spa treatments, and organic farm-to-table dining. Ideal for honeymooners and wellness seekers seeking tranquility.',
    pricePerNight: 280,
    starRating: 5,
    reviewScore: 9.6,
    reviewCount: 342,
    images: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80'
    ],
    facilities: ['Swimming Pool', 'Spa & Wellness', 'Ocean View', 'Breakfast Included', 'Free Wi-Fi', 'Pet Friendly'],
    sentiment: {
      cleanliness: 4.9,
      location: 4.8,
      staff: 4.9,
      value: 4.6,
      amenities: 4.8
    },
    coordinates: { lat: -8.8149, lng: 115.0884 },
    highlights: ['Private Infinity Pool', 'Daily Sunset Yoga', 'Oceanfront Dining', 'Butler Service'],
    rooms: [
      {
        id: 'room-bali-1',
        name: 'Ocean Cliffside Villa',
        pricePerNight: 280,
        maxGuests: 2,
        bedType: '1 King Bed',
        sizeSqFt: 850,
        features: ['Private Pool', 'Ocean View', 'Marble Bath', 'Espresso Machine'],
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'room-bali-2',
        name: 'Grand Sanctuary Suite',
        pricePerNight: 420,
        maxGuests: 4,
        bedType: '2 King Beds',
        sizeSqFt: 1400,
        features: ['Plunge Pool', 'Panoramic Ocean Terrace', 'Outdoor Shower', 'Personal Butler'],
        image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'hotel-miami-02',
    name: 'The Luminary South Beach',
    tagline: 'Art-Deco glamour meets modern oceanfront luxury',
    city: 'Miami Beach',
    country: 'United States',
    address: '1701 Collins Ave, Miami Beach, FL 33139',
    description: 'Located in the heart of South Beach, The Luminary pairs iconic 1930s Art Deco architecture with high-tech guest suites, a vibrant rooftop cocktail lounge, oceanfront cabana pools, and a state-of-the-art gym.',
    pricePerNight: 350,
    starRating: 5,
    reviewScore: 9.3,
    reviewCount: 512,
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1000&q=80'
    ],
    facilities: ['Swimming Pool', 'Rooftop Bar', 'Fitness Center', 'Private Beach', 'Free Wi-Fi', 'EV Charger'],
    sentiment: {
      cleanliness: 4.8,
      location: 4.9,
      staff: 4.7,
      value: 4.4,
      amenities: 4.9
    },
    coordinates: { lat: 25.7907, lng: -80.1300 },
    highlights: ['Beachfront Access', 'Rooftop DJ Pool Sessions', 'Mixology Bar', 'Valet EV Charging'],
    rooms: [
      {
        id: 'room-miami-1',
        name: 'Art Deco Ocean King',
        pricePerNight: 350,
        maxGuests: 2,
        bedType: '1 King Bed',
        sizeSqFt: 550,
        features: ['Ocean Front Balcony', 'Surround Sound System', 'Custom Minibar'],
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'room-miami-2',
        name: 'Penthouse Ocean View Loft',
        pricePerNight: 650,
        maxGuests: 4,
        bedType: '1 King + 1 Sofa Bed',
        sizeSqFt: 1100,
        features: ['Wrap-around Balcony', 'Jacuzzi', 'VIP Nightclub Pass', 'Private Elevator'],
        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'hotel-paris-03',
    name: 'Le Grand Monarque Palais',
    tagline: 'Historic French elegance steps away from the Eiffel Tower',
    city: 'Paris',
    country: 'France',
    address: '24 Avenue Montaigne, 75008 Paris',
    description: 'An architectural jewel situated on Avenue Montaigne, Le Grand Monarque offers Michelin-starred dining, classic Haussmannian balconies with Eiffel Tower views, a Guerlain spa, and refined Parisian hospitality.',
    pricePerNight: 490,
    starRating: 5,
    reviewScore: 9.7,
    reviewCount: 620,
    images: [
      'https://images.unsplash.com/photo-1549294413-26f195200c16?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1509051869401-091f646b901d?auto=format&fit=crop&w=1000&q=80'
    ],
    facilities: ['Spa & Wellness', 'Breakfast Included', 'Free Wi-Fi', 'Airport Shuttle', 'Fitness Center'],
    sentiment: {
      cleanliness: 5.0,
      location: 5.0,
      staff: 4.9,
      value: 4.3,
      amenities: 4.8
    },
    coordinates: { lat: 48.8667, lng: 2.3081 },
    highlights: ['Eiffel Tower View Balcony', 'Michelin 2-Star Restaurant', 'Guerlain Thermal Spa'],
    rooms: [
      {
        id: 'room-paris-1',
        name: 'Deluxe Eiffel View Room',
        pricePerNight: 490,
        maxGuests: 2,
        bedType: '1 Queen Bed',
        sizeSqFt: 420,
        features: ['Balcony View of Eiffel Tower', 'Hermes Toiletries', 'French Breakfast'],
        image: 'https://images.unsplash.com/photo-1549294413-26f195200c16?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'hotel-tokyo-04',
    name: 'Neo-Tokyo Skylight Hotel',
    tagline: 'Futuristic high-tech sanctuary over Shinjuku lights',
    city: 'Tokyo',
    country: 'Japan',
    address: '3-14-1 Nishi-Shinjuku, Tokyo 160-0023',
    description: 'Occupying the top 15 floors of Shinjuku Skylight Tower, this hotel blends Japanese minimalist aesthetic with AI room automation, automated tea ceremony masters, panoramic skyline views, and tranquil Onsen hot spring baths.',
    pricePerNight: 210,
    starRating: 4,
    reviewScore: 9.4,
    reviewCount: 480,
    images: [
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=1000&q=80'
    ],
    facilities: ['Spa & Wellness', 'Fitness Center', 'Free Wi-Fi', 'EV Charger', 'Breakfast Included'],
    sentiment: {
      cleanliness: 5.0,
      location: 4.8,
      staff: 4.8,
      value: 4.7,
      amenities: 4.7
    },
    coordinates: { lat: 35.6895, lng: 139.6917 },
    highlights: ['Natural Indoor Onsen Bath', 'Smart Room Voice Controls', 'Craft Sake Lounge'],
    rooms: [
      {
        id: 'room-tokyo-1',
        name: 'Tatami Executive Suite',
        pricePerNight: 210,
        maxGuests: 3,
        bedType: 'Custom Futon / King Bed',
        sizeSqFt: 500,
        features: ['Skyline Window Wall', 'Soaking Cedar Tub', 'Matcha Tea Bar'],
        image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'hotel-maldives-05',
    name: 'Symphony Azure Overwater Resort',
    tagline: 'Private overwater bungalows surrounded by turquoise lagoon',
    city: 'Male Atoll',
    country: 'Maldives',
    address: 'South Male Atoll, Republic of Maldives',
    description: 'Reach ultimate paradise in the Maldives. Each overwater villa features glass floor viewing panels, direct coral reef lagoon entry, private sundecks, all-inclusive gourmet dining, and motorized water sport adventures.',
    pricePerNight: 620,
    starRating: 5,
    reviewScore: 9.9,
    reviewCount: 290,
    images: [
      'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1000&q=80'
    ],
    facilities: ['Swimming Pool', 'Spa & Wellness', 'Ocean View', 'Breakfast Included', 'Free Wi-Fi', 'All-Inclusive', 'Private Beach'],
    sentiment: {
      cleanliness: 5.0,
      location: 5.0,
      staff: 5.0,
      value: 4.5,
      amenities: 5.0
    },
    coordinates: { lat: 4.1755, lng: 73.5093 },
    highlights: ['Glass Floor Lagoon Window', 'Snorkeling with Sea Turtles', 'Underwater Restaurant'],
    rooms: [
      {
        id: 'room-maldives-1',
        name: 'Sunset Overwater Villa',
        pricePerNight: 620,
        maxGuests: 2,
        bedType: '1 King Bed',
        sizeSqFt: 980,
        features: ['Lagoon Access Ladder', 'Overwater Hammock', 'Champagne Welcome'],
        image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'hotel-swiss-06',
    name: 'Matterhorn Alpine Lodge & Thermal Spa',
    tagline: 'Ski-in/ski-out chalet luxury in Zermatt',
    city: 'Zermatt',
    country: 'Switzerland',
    address: 'Bachstrasse 45, 3920 Zermatt',
    description: 'Nestled in the car-free Alpine village of Zermatt, Matterhorn Alpine Lodge boasts direct ski slope access, wood-burning fireplaces, heated outdoor hydrotherapy pools with Matterhorn views, and cozy fondue parlors.',
    pricePerNight: 390,
    starRating: 5,
    reviewScore: 9.5,
    reviewCount: 380,
    images: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=1000&q=80'
    ],
    facilities: ['Spa & Wellness', 'Swimming Pool', 'Breakfast Included', 'Pet Friendly', 'Free Wi-Fi', 'Fitness Center'],
    sentiment: {
      cleanliness: 4.9,
      location: 4.9,
      staff: 4.8,
      value: 4.4,
      amenities: 4.8
    },
    coordinates: { lat: 46.0207, lng: 7.7491 },
    highlights: ['Ski-in / Ski-out', 'Heated Outdoor Pool', 'Wood Fireplace Suites', 'Swiss Cheese Fondue Room'],
    rooms: [
      {
        id: 'room-swiss-1',
        name: 'Matterhorn Peak Suite',
        pricePerNight: 390,
        maxGuests: 2,
        bedType: '1 King Bed',
        sizeSqFt: 620,
        features: ['Direct Matterhorn View', 'Stone Fireplace', 'Private Sauna'],
        image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80'
      }
    ]
  }
];

// Attach deterministic embeddings to each hotel
INITIAL_HOTELS.forEach(hotel => {
  const textBlob = `${hotel.name} ${hotel.tagline} ${hotel.city} ${hotel.country} ${hotel.description} ${hotel.facilities.join(' ')} ${hotel.highlights.join(' ')}`;
  hotel.embedding = generateDeterministicEmbedding(textBlob);
});
