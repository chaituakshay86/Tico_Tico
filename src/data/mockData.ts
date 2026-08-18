export interface Property {
  id: string;
  title: string;
  titleEs?: string;
  tagline: string;
  taglineEs?: string;
  location: string;
  locationEs?: string;
  region: "papagayo" | "manuel-antonio" | "arenal" | "santa-teresa" | "nosara" | "tamarindo";
  pricePerNight: number;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  rating: number;
  reviewsCount: number;
  heroImage: string;
  galleryImages: string[];
  description: string;
  descriptionEs?: string;
  highlights: string[];
  amenities: string[];
  featured?: boolean;
  badge?: string;
  badgeEs?: string;
  categories?: string[];
  hasBeachAccess?: boolean;
  hasPool?: boolean;
  hasChef?: boolean;
  propertySize?: string;
  roomDetails?: Array<{ name?: string; bed?: string; view?: string; bath?: string }>;
  optionalServices?: Array<{ id: string; name: string; nameEs?: string; price: number; unit?: string }>;
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  taglineEs?: string;
  description: string;
  descriptionEs?: string;
  image: string;
  propertiesCount: number;
  vibe: string;
  vibeEs?: string;
}

export interface Experience {
  id: string;
  title: string;
  titleEs?: string;
  category: "Adventure" | "Wellness" | "Culinary" | "Wildlife";
  duration: string;
  durationEs?: string;
  location: string;
  locationEs?: string;
  description: string;
  descriptionEs?: string;
  image: string;
  pricePerPerson: number;
  heroImage?: string;
  galleryImages?: string[];
  rating?: number;
  reviewsCount?: number;
  startingPrice?: number;
  groupSize?: string;
  groupSizeEs?: string;
  shortDescription?: string;
  shortDescriptionEs?: string;
  difficulty?: string;
  difficultyEs?: string;
  type?: string;
  typeEs?: string;
  priceUnit?: string;
  priceUnitEs?: string;
  bestTime?: string;
  bestTimeEs?: string;
  detailedDescription?: string;
  detailedDescriptionEs?: string;
  itinerary?: Array<{ time?: string; title?: string; titleEs?: string; description?: string; descriptionEs?: string }>;
  whatsIncluded?: string[];
  whatsIncludedEs?: string[];
  whatsNotIncluded?: string[];
  whatsNotIncludedEs?: string[];
  whatToBring?: string[];
  whatToBringEs?: string[];
}

export interface Offer {
  id: string;
  title: string;
  titleEs?: string;
  discount: string;
  description: string;
  descriptionEs?: string;
  validity: string;
  validityEs?: string;
  code: string;
  image: string;
  minNights: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  titleEs?: string;
  excerpt: string;
  excerptEs?: string;
  content: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  date: string;
  readTime: string;
  category: string;
  image: string;
}

export const PROPERTIES: Property[] = [
  {
    id: "villa-pacifica-estate",
    title: "Villa Pacifica Estate",
    titleEs: "Finca Villa Pacífico",
    tagline: "Clifftop Architectural Masterpiece with Private Helipad & Infinity Bay Views",
    taglineEs: "Obra Maestra Arquitectónica en el Acantilado con Helipuerto Privado y Vistas a la Bahía",
    location: "Peninsula Papagayo, Guanacaste",
    locationEs: "Península Papagayo, Guanacaste",
    region: "papagayo",
    pricePerNight: 4200,
    bedrooms: 6,
    bathrooms: 7.5,
    maxGuests: 12,
    rating: 4.98,
    reviewsCount: 42,
    heroImage: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600&q=85",
    galleryImages: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    ],
    description: "Perched dramatically on the clifftops of Peninsula Papagayo, Villa Pacifica combines minimalist modern architecture with lush tropical surroundings. Features a zero-edge infinity pool, full-time private chef, sommelier service, and private yacht access.",
    descriptionEs: "Ubicada de forma dramática en los acantilados de Península Papagayo, Villa Pacífico combina arquitectura moderna minimalista con frondosos entornos tropicales. Cuenta con piscina con borde infinito, chef privado y acceso a yate.",
    highlights: [
      "Full-time Private Chef & Sommelier Included",
      "100ft Zero-Edge Infinity Pool Overlooking Pacific",
      "Private Deep-Water Dock & Yacht Access",
      "Custom Wellness Pavilion & Hydrotherapy Spa",
    ],
    amenities: [
      "Private Chef",
      "Butler Service",
      "Infinity Pool",
      "Helipad Access",
      "Ocean View",
      "Private Beach Access",
      "Sonos Sound System",
      "Wine Cellar",
      "Tesla Charger",
    ],
    featured: true,
  },
  {
    id: "casa-horizon-rainforest",
    title: "Casa Horizon Rainforest Sanctuary",
    titleEs: "Santuario Casa Horizon",
    tagline: "Ultra-Private Treehouse Sanctuary Surrounded by Howler Monkeys & Macaws",
    taglineEs: "Santuario Ultra Privado Rodeado de Naturaleza Exótica y Monos Aulladores",
    location: "Manuel Antonio, Puntarenas",
    locationEs: "Manuel Antonio, Puntarenas",
    region: "manuel-antonio",
    pricePerNight: 2800,
    bedrooms: 5,
    bathrooms: 5.5,
    maxGuests: 10,
    rating: 4.95,
    reviewsCount: 38,
    heroImage: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=85",
    galleryImages: [
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    ],
    description: "Nestled directly in the primary rainforest canopy of Manuel Antonio, Casa Horizon offers rare immersion into biodiverse nature paired with 5-star hotel luxury. Floor-to-ceiling glass walls seamlessly merge indoor living spaces with monkey sightings and Pacific sunset vistas.",
    descriptionEs: "Enclavada en el dosel de la selva tropical de Manuel Antonio, Casa Horizon ofrece una inmersión única en la naturaleza más lujo de 5 estrellas.",
    highlights: [
      "Biophilic Design with Living Green Walls",
      "Heated Saltwater Infinity Plunge Pools",
      "Daily On-Site Naturalist Guide Included",
      "Private Organic Botanical Garden",
    ],
    amenities: [
      "Rainforest Canopy View",
      "Naturalist Guide",
      "Private Plunge Pool",
      "Daily Housekeeping",
      "Gourmet Kitchen",
      "Starlink Wi-Fi",
    ],
    featured: true,
  },
  {
    id: "arenal-volcano-estate",
    title: "Arenal Volcano Eco Estate",
    titleEs: "Finca Ecológica Volcán Arenal",
    tagline: "Thermal Springs Estate with Unrivaled Volcano & Rainforest Views",
    taglineEs: "Finca de Aguas Termales con Vistas Inigualables al Volcán y la Selva",
    location: "La Fortuna, Arenal",
    locationEs: "La Fortuna, Arenal",
    region: "arenal",
    pricePerNight: 3500,
    bedrooms: 4,
    bathrooms: 4.5,
    maxGuests: 8,
    rating: 4.99,
    reviewsCount: 51,
    heroImage: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=85",
    galleryImages: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80",
    ],
    description: "Experience the soothing power of natural geothermal mineral springs fed directly into your estate pools. Situated on 150 private acres facing Arenal Volcano, this eco-mansion offers world-class spa facilities, organic farm-to-table dining, and absolute tranquility.",
    descriptionEs: "Disfrute del poder relajante de las aguas termales geotérmicas naturales en su piscina privada con vistas al icónico Volcán Arenal.",
    highlights: [
      "Natural Private Geothermal Hot Springs Pools",
      "150-Acre Private Rainforest Reserve with Trails",
      "Full Organic Farm & Farm-to-Table Dining",
      "Dedicated Private Massage Therapists",
    ],
    amenities: [
      "Natural Thermal Pools",
      "Volcano View",
      "Spa & Sauna",
      "Private Chef",
      "Helipad",
      "Organic Farm Tour",
    ],
    featured: true,
  },
  {
    id: "santa-teresa-ocean-villa",
    title: "Santa Teresa Ocean Villa",
    titleEs: "Villa Oceanía Santa Teresa",
    tagline: "Barefoot Luxury Compound Directly on Santa Teresa World-Class Surf Break",
    taglineEs: "Residencia Frente al Mar en las Mejores Olas de Santa Teresa",
    location: "Santa Teresa, Puntarenas",
    locationEs: "Santa Teresa, Puntarenas",
    region: "santa-teresa",
    pricePerNight: 3100,
    bedrooms: 5,
    bathrooms: 5,
    maxGuests: 10,
    rating: 4.93,
    reviewsCount: 29,
    heroImage: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=85",
    galleryImages: [
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80",
    ],
    description: "The ultimate bohemian-chic oceanfront compound in Santa Teresa. Step directly onto powder-white sand and world-class surf waves. Features teak wood craftsmanship, open-air pavilion design, custom surf butler service, and sunset fire pits.",
    descriptionEs: "La residencia definitiva de lujo bohemio frente al mar en Santa Teresa. Acceso directo a playas de arena blanca y olas de clase mundial.",
    highlights: [
      "Direct Oceanfront Access to Premier Surf Break",
      "Private Surf Master & Board Storage Locker",
      "Sunset Lounge Pavilion with Fire Pit",
      "Daily Outdoor Massage & Yoga Sessions",
    ],
    amenities: [
      "Direct Beach Access",
      "Private Surf Instructor",
      "Fire Pit Lounge",
      "Infinity Pool",
      "Outdoor Kitchen",
    ],
    featured: true,
  },
  {
    id: "casa-mariposa-retreat",
    title: "Casa Mariposa Private Retreat",
    titleEs: "Retiro Privado Casa Mariposa",
    tagline: "Tropical Minimalist Eco-Mansion Overlooking Guiones Ocean Reserve",
    taglineEs: "Mansión Ecológica Minimalista con Vistas a la Reserva de Guiones",
    location: "Nosara, Guanacaste",
    locationEs: "Nosara, Guanacaste",
    region: "nosara",
    pricePerNight: 3800,
    bedrooms: 5,
    bathrooms: 6,
    maxGuests: 10,
    rating: 4.97,
    reviewsCount: 34,
    heroImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85",
    galleryImages: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    ],
    description: "Designed for ultimate wellness and surf luxury, Casa Mariposa sits elevated on Nosara's coastal ridges. Features an open-air yoga shala, salt-water infinity lap pool, full-time private nutritionist chef, and secluded jungle trails.",
    descriptionEs: "Diseñada para el bienestar supremo y el surf de lujo, Casa Mariposa se ubica en las colinas costeras de Nosara. Cuenta con shala de yoga al aire libre y piscina olímpica salada.",
    highlights: [
      "Private Outdoor Open-Air Yoga Pavilion",
      "75ft Saltwater Lap Pool with Floating Sunbeds",
      "Full Organic Nutritionist Chef Included",
      "Direct Access to Guiones Turtle Reserve",
    ],
    amenities: [
      "Yoga Shala",
      "Saltwater Lap Pool",
      "Nutritionist Chef",
      "Ocean Vistas",
      "Starlink Internet",
      "Spa Treatment Room",
    ],
    featured: true,
  },
  {
    id: "villa-esmeralda",
    title: "Villa Esmeralda",
    titleEs: "Villa Esmeralda",
    tagline: "Ultra-Modern Oceanfront Residence with Sunken Sunset Lounge",
    taglineEs: "Residencia Ultra Moderna Frente al Mar con Salón Hundido al Atardecer",
    location: "Tamarindo, Guanacaste",
    locationEs: "Tamarindo, Guanacaste",
    region: "tamarindo",
    pricePerNight: 4500,
    bedrooms: 7,
    bathrooms: 8,
    maxGuests: 14,
    rating: 4.99,
    reviewsCount: 46,
    heroImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85",
    galleryImages: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
    ],
    description: "Villa Esmeralda sets a new benchmark for oceanfront luxury in Guanacaste. Featuring expansive glass walls, a sunken pool-lounge, private wine cellar, dedicated butler team, and direct private beach access.",
    descriptionEs: "Villa Esmeralda establece un nuevo estándar de lujo frente al mar en Guanacaste. Con paredes de cristal panorámicas, salón hundido junto a la piscina y acceso a playa privada.",
    highlights: [
      "Sunken Pool Lounge & Fire Feature",
      "Private Sommelier Wine Cellar with 500+ Vintage Bottles",
      "Full Team of 4 Dedicated Service Staff",
      "Direct Private Gated Beach Access",
    ],
    amenities: [
      "Sunken Pool Lounge",
      "Wine Cellar",
      "Full Staff",
      "Direct Beach Access",
    ],
    featured: true,
  },
  {
    id: "monteverde-cloud-forest-lodge",
    title: "Monteverde Cloud Sanctuary",
    titleEs: "Santuario Bosque Nuboso Monteverde",
    tagline: "High-Altitude Eco-Lodge in Misty Canopy with Private Observatory & Hot Tubs",
    taglineEs: "Eco-Lodge de Alta Montaña con Observatorio Privado y Jacuzzis de Hidromasaje",
    location: "Monteverde, Puntarenas",
    locationEs: "Monteverde, Puntarenas",
    region: "monteverde" as any,
    pricePerNight: 2900,
    bedrooms: 4,
    bathrooms: 4.5,
    maxGuests: 8,
    rating: 4.96,
    reviewsCount: 32,
    heroImage: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85",
    galleryImages: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    ],
    description: "Suspended above the misty cloud forest of Monteverde, this architectural sanctuary features panoramic glass domes, heated cedarwood hot tubs, private orchid gardens, and nightly astronomy tours.",
    descriptionEs: "Suspendido sobre el bosque nuboso de Monteverde, este santuario cuenta con domos de cristal panorámicos y tinas de hidromasaje de cedro.",
    highlights: [
      "Private Astronomy Telescope & Stargazing Deck",
      "Heated Outdoor Cedarwood Hot Tubs",
      "Private Orchid & Hummingbird Sanctuary",
      "Organic Farm Breakfast Prepared Daily",
    ],
    amenities: [
      "Cloud Forest View",
      "Cedar Hot Tub",
      "Astronomy Deck",
      "Private Chef",
      "Fireplace",
      "Hummingbird Garden",
    ],
    featured: true,
    badge: "ECO LUXURY",
  },
  {
    id: "papagayo-crown-villa",
    title: "Papagayo Crown Royal Villa",
    titleEs: "Villa Real Corona Papagayo",
    tagline: "Ultra-Exclusive Oceanfront Compound with Private Helipad & Yacht Charter",
    taglineEs: "Residencia Ultra Exclusiva Frente al Mar con Helipuerto y Charter de Yate",
    location: "Peninsula Papagayo, Guanacaste",
    locationEs: "Península Papagayo, Guanacaste",
    region: "papagayo",
    pricePerNight: 5500,
    bedrooms: 8,
    bathrooms: 9,
    maxGuests: 16,
    rating: 5.0,
    reviewsCount: 64,
    heroImage: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600&q=85",
    galleryImages: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    ],
    description: "The crown jewel of Peninsula Papagayo. Featuring 8 master suites, 120ft infinity pool, private helipad, 24/7 personal butler service, and dedicated 50ft private catamaran charter.",
    descriptionEs: "La joya de la corona de Península Papagayo. Con 8 suites principales, piscina de 120 pies, helipuerto privado y catamarán exclusivo.",
    highlights: [
      "50ft Private Catamaran Charter Included",
      "120ft Infinity Pool Overlooking Emerald Bay",
      "Private Helipad & Jet Airport Transfers",
      "Dedicated Full Staff of 6 Concierge Professionals",
    ],
    amenities: [
      "Private Yacht",
      "Helipad",
      "120ft Pool",
      "Butler & Chef",
      "Spa & Gym",
      "Beach Access",
    ],
    featured: true,
    badge: "ROYAL ESTATE",
  },
];

export const DESTINATIONS: Destination[] = [
  {
    id: "dest-papagayo",
    slug: "papagayo",
    name: "Peninsula Papagayo",
    tagline: "Exclusive Coastal Glamour & Calm Waters",
    taglineEs: "Glamour Costero Exclusivo y Aguas Tranquilas",
    description: "Costa Rica’s premier ultra-luxury enclave featuring secluded golden beaches, Arnold Palmer golf, and calm turquoise Pacific bays.",
    descriptionEs: "El enclave de ultra lujo número uno de Costa Rica, con playas doradas privadas, golf de primer nivel y aguas turquesas.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    propertiesCount: 14,
    vibe: "Sophisticated Coastal Elegance",
    vibeEs: "Elegancia Costera Sofisticada",
  },
  {
    id: "dest-manuel-antonio",
    slug: "manuel-antonio",
    name: "Manuel Antonio",
    tagline: "Where Primary Jungle Meets Emerald Ocean",
    taglineEs: "Donde la Selva Virgen Encuentra el Mar Esmeralda",
    description: "World-famous national park setting where monkeys, sloths, and toucans thrive alongside clifftop infinity estates.",
    descriptionEs: "Famoso parque nacional donde la fauna silvestre habita junto a fincas privadas en acantilados sobre el océano.",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
    propertiesCount: 18,
    vibe: "Lush Wildlife & Panoramic Ocean Vistas",
    vibeEs: "Naturaleza Exuberante y Vistas Panorámicas",
  },
  {
    id: "dest-arenal",
    slug: "arenal",
    name: "Arenal Volcano & Rainforest",
    tagline: "Geothermal Springs & Majestic Rainforests",
    taglineEs: "Aguas Termales y Selvas Majestuosas",
    description: "Rejuvenate in natural thermal waters while admiring the iconic volcanic peak and exploring rich primary jungle canopies.",
    descriptionEs: "Rejuvenezca en aguas termales naturales mientras contempla la vista al volcán y explora la selva tropical.",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80",
    propertiesCount: 9,
    vibe: "Rejuvenation & Eco-Adventure",
    vibeEs: "Rejuvenecimiento y Eco-Aventura",
  },
  {
    id: "dest-santa-teresa",
    slug: "santa-teresa",
    name: "Santa Teresa",
    tagline: "Bohemian Luxury & World-Class Waves",
    taglineEs: "Lujo Bohemio y Olas de Clase Mundial",
    description: "A trendy coastal haven beloved by international jetsetters, surfers, and wellness enthusiasts seeking casual barefoot luxury.",
    descriptionEs: "Un refugio costero de moda preferido por viajeros internacionales, surfistas y entusiastas del bienestar.",
    image: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=1200&q=80",
    propertiesCount: 12,
    vibe: "Chic Surf & Sunset Culture",
    vibeEs: "Cultura Chic de Surf y Atardeceres",
  },
  {
    id: "dest-nosara",
    slug: "nosara",
    name: "Nosara & Guiones",
    tagline: "Pura Vida Wellness & Secluded Coastal Reserves",
    taglineEs: "Bienestar Pura Vida y Reservas Costeras Privadas",
    description: "World-renowned wellness capital surrounded by protected turtle sanctuaries, yoga retreats, and pristine Pacific breaks.",
    descriptionEs: "Capital mundial del bienestar rodeada de santuarios de tortugas, retiros de yoga y olas del Pacífico.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    propertiesCount: 11,
    vibe: "Pure Wellness & Organic Luxury",
    vibeEs: "Bienestar Puro y Lujo Orgánico",
  },
  {
    id: "dest-tamarindo",
    slug: "tamarindo",
    name: "Tamarindo Bay",
    tagline: "Vibrant Oceanfront Luxury & Sunset Living",
    taglineEs: "Lujo Frente al Mar y Atardeceres Inolvidables",
    description: "Golden sand beaches, private catamaran marinas, fine dining, and modern architectural beachfront estates.",
    descriptionEs: "Playas de arena dorada, marinas de catamarán privadas, alta cocina y residencias modernas de arquitectura marina.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    propertiesCount: 15,
    vibe: "Vibrant Sunset Coastal Charm",
    vibeEs: "Encanto Costero y Atardeceres Vibrantes",
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: "exp-yacht",
    title: "Private Catamaran Charter & Hidden Cove Snorkeling",
    titleEs: "Chárter de Catamarán Privado y Snorkel en Calas Secretas",
    category: "Adventure",
    duration: "Full Day (8 hrs)",
    location: "Peninsula Papagayo",
    description: "Sail aboard a luxury 65ft Lagoon catamaran into pristine marine reserves. Includes private chef-prepared sushi, champagne, stand-up paddleboarding, and dolphin watching.",
    descriptionEs: "Navegue a bordo de un lujoso catamarán Lagoon de 65 pies en reservas marinas vírgenes. Incluye sushi de chef privado y champagne.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
    pricePerPerson: 450,
  },
  {
    id: "exp-heli-tour",
    title: "Helicopter Rainforest & Volcano Expedition",
    titleEs: "Expedición en Helicóptero por la Selva y Volcanes",
    category: "Adventure",
    duration: "4 Hours",
    location: "Arenal & Osa Peninsula",
    description: "Soar over crater lakes, cascading jungle waterfalls, and touch down at a remote private reserve for an exclusive gourmet lunch.",
    descriptionEs: "Vuele sobre lagos volcánicos y cascadas impresionantes, aterrizando en una reserva privada para un almuerzo gourmet exclusivo.",
    image: "https://images.unsplash.com/photo-1508672019048-805479767513?auto=format&fit=crop&w=800&q=80",
    pricePerPerson: 1200,
  },
  {
    id: "exp-wellness",
    title: "Sound Healing & Thermal Mineral Ritual",
    titleEs: "Ritual de Sanación Holística y Aguas Termales Minerales",
    category: "Wellness",
    duration: "3 Hours",
    location: "Arenal Valley",
    description: "Private twilight sound bath ceremony accompanied by volcanic mud wraps and hot mineral bath soaking under the rainforest stars.",
    descriptionEs: "Ceremonia privada de baño de sonido acompañada de envolturas de barro volcánico bajo las estrellas de la selva.",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80",
    pricePerPerson: 320,
  },
];

export const OFFERS: Offer[] = [
  {
    id: "offer-green-season",
    title: "Pura Vida Green Season Escape",
    titleEs: "Escapada de Temporada Verde Pura Vida",
    discount: "25% OFF",
    description: "Receive 25% off stays of 5 nights or more during our lush green season. Includes complimentary airport helicopter transfer.",
    descriptionEs: "Obtenga un 25% de descuento en estancias de 5 noches o más durante la verde temporada. Incluye traslado en helicóptero de cortesía.",
    validity: "Valid May 1 - Nov 15",
    validityEs: "Válido May 1 - Nov 15",
    code: "PURAGREEN25",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    minNights: 5,
  },
  {
    id: "offer-extended-stay",
    title: "Ultimate Sanctuary Residence",
    titleEs: "Residencia Santuario Definitiva",
    discount: "7th Night Complimentary",
    description: "Book 6 consecutive nights at any of our Papagayo or Manuel Antonio estates and receive your 7th night completely complimentary plus $500 spa credit.",
    descriptionEs: "Reserve 6 noches consecutivas en nuestras fincas de Papagayo o Manuel Antonio y reciba la 7ª noche de cortesía más $500 en crédito de spa.",
    validity: "Year-Round Exception Holidays",
    validityEs: "Todo el año excepto festivos",
    code: "LUXURY7",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80",
    minNights: 6,
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-ultimate-guide-luxury-travel",
    slug: "ultimate-guide-to-luxury-travel-in-costa-rica",
    title: "The Ultimate Guide to Luxury Travel in Costa Rica",
    titleEs: "La Guía Definitiva para Viajar con Lujo en Costa Rica",
    excerpt: "Discover the best way to combine volcanic landscapes, private villas, beach clubs, and tailored experiences into one seamless Costa Rica escape.",
    excerptEs: "Descubra la mejor manera de combinar paisajes volcánicos, villas privadas, clubes playeros y experiencias personalizadas en un viaje impecable a Costa Rica.",
    content: "Costa Rica blends dramatic landscapes...",
    author: {
      name: "Elena Rostova",
      role: "Luxury Travel Curator",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    },
    date: "August 2, 2026",
    readTime: "6 min read",
    category: "Luxury Travel",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "blog-best-private-villas",
    slug: "best-private-villas-in-costa-rica",
    title: "Best Private Villas in Costa Rica",
    titleEs: "Las Mejores Villas Privadas de Costa Rica",
    excerpt: "From cliffside residences to rainforest sanctuaries, these villas define privacy, design, and effortless hospitality.",
    excerptEs: "Desde residencias en acantilados hasta santuarios en la selva, estas villas representan privacidad, diseño y hospitalidad sin esfuerzo.",
    content: "For travelers seeking the privacy...",
    author: {
      name: "Mateo Alvarez",
      role: "Villa Specialist",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    },
    date: "August 5, 2026",
    readTime: "5 min read",
    category: "Travel Guide",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "blog-hidden-beaches",
    slug: "10-hidden-beaches-you-should-discover",
    title: "10 Hidden Beaches You Should Discover",
    titleEs: "10 Playas Secretas que Debe Descubrir",
    excerpt: "Seek out secluded coves and sandbars far from the crowds for the most unforgettable coastal moments in Costa Rica.",
    excerptEs: "Busque caletas aisladas y playas remotas para vivir los momentos costeros más inolvidables de Costa Rica.",
    content: "Costa Rica’s coastline hides...",
    author: {
      name: "Ari Costa",
      role: "Coastal Editor",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    },
    date: "August 9, 2026",
    readTime: "7 min read",
    category: "Destinations",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "blog-papagayo-guide",
    slug: "luxury-guide-to-peninsula-papagayo",
    title: "A Luxury Guide to Peninsula Papagayo",
    titleEs: "Guía de Lujo de la Península Papagayo",
    excerpt: "Explore golden beaches, private yacht charters, elevated dining, and golf-forward experiences in one of Costa Rica’s most polished enclaves.",
    excerptEs: "Explore playas doradas, paseos privados en yate, gastronomía premium y experiencias golfísticas en uno de los enclaves más elegantes de Costa Rica.",
    content: "Peninsula Papagayo is one of Costa Rica’s most revered coastal...",
    author: {
      name: "Sofia Mendez",
      role: "Destination Specialist",
      avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=200&q=80",
    },
    date: "August 12, 2026",
    readTime: "8 min read",
    category: "Destinations",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "blog-manuel-antonio-style",
    slug: "exploring-manuel-antonio-in-style",
    title: "Exploring Manuel Antonio in Style",
    titleEs: "Explorando Manuel Antonio con Estilo",
    excerpt: "A refined itinerary for jungle villas, protected beaches, wildlife encounters, and sunset dining in one of Costa Rica’s most iconic regions.",
    excerptEs: "Un itinerario refinado para villas en la selva, playas protegidas, encuentros con vida silvestre y cenas al atardecer en una de las regiones más icónicas de Costa Rica.",
    content: "Manuel Antonio offers one of the country’s most cinematic combinations...",
    author: {
      name: "Camila Torres",
      role: "Editorial Travel Writer",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    },
    date: "August 15, 2026",
    readTime: "6 min read",
    category: "Experiences",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "blog-arenal-guide",
    slug: "best-things-to-do-in-arenal-and-la-fortuna",
    title: "The Best Things to Do in Arenal and La Fortuna",
    titleEs: "Lo Mejor que Hacer en Arenal y La Fortuna",
    excerpt: "Soak in volcanic hot springs, visit rainforest trails, and discover a deeper rhythm of wellness in Costa Rica’s adventure heartland.",
    excerptEs: "Relájese en aguas termales volcánicas, recorra senderos de selva y descubra un bienestar más profundo en el corazón aventurero de Costa Rica.",
    content: "Arenal and La Fortuna combine volcanic drama with restorative...",
    author: {
      name: "Lucas Rojas",
      role: "Adventure Guide",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
    },
    date: "August 18, 2026",
    readTime: "7 min read",
    category: "Experiences",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "blog-private-escape",
    slug: "why-costa-rica-is-perfect-for-a-private-escape",
    title: "Why Costa Rica Is Perfect for a Private Escape",
    titleEs: "Por Qué Costa Rica es Perfecto para una Escapada Privada",
    excerpt: "Blending seclusion, wellness, and world-class service, Costa Rica offers a rare proposition for discreet luxury travel.",
    excerptEs: "Combinando aislamiento, bienestar y servicio de primer nivel, Costa Rica ofrece una propuesta rara para viajes de lujo discretos.",
    content: "The most memorable private escapes share a few characteristics...",
    author: {
      name: "Nadia Wells",
      role: "Private Travel Advisor",
      avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80",
    },
    date: "August 22, 2026",
    readTime: "5 min read",
    category: "Luxury Travel",
    image: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "blog-sustainable-luxury",
    slug: "sustainable-luxury-travel-in-costa-rica",
    title: "Sustainable Luxury Travel in Costa Rica",
    titleEs: "Viaje de Lujo Sostenible en Costa Rica",
    excerpt: "Learn how some of the country’s most refined villas are protecting biodiversity while delivering unforgettable guest experiences.",
    excerptEs: "Aprenda cómo algunas de las villas más refinadas del país protegen la biodiversidad mientras ofrecen experiencias inolvidables para sus huéspedes.",
    content: "Luxury and sustainability are becoming...",
    author: {
      name: "Irene Solis",
      role: "Sustainability Consultant",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
    },
    date: "August 24, 2026",
    readTime: "6 min read",
    category: "Sustainability",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "blog-santa-teresa-guide",
    slug: "complete-guide-to-santa-teresa",
    title: "A Complete Guide to Santa Teresa",
    titleEs: "Guía Completa de Santa Teresa",
    excerpt: "From surf breaks and yoga studios to hidden sunset dinners and eco-luxe villas, this is a complete guide to Santa Teresa living.",
    excerptEs: "Desde olas y estudios de yoga hasta cenas ocultas y villas eco-lujo, esta es una guía completa para vivir Santa Teresa.",
    content: "Santa Teresa has become a beloved stop for travelers seeking...",
    author: {
      name: "Dylan Romero",
      role: "Surf & Wellness Editor",
      avatar: "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=200&q=80",
    },
    date: "August 27, 2026",
    readTime: "7 min read",
    category: "Destinations",
    image: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "blog-couples-romantic-escape",
    slug: "costa-rica-for-couples-the-ultimate-romantic-escape",
    title: "Costa Rica for Couples: The Ultimate Romantic Escape",
    titleEs: "Costa Rica para Parejas: La Escapada Romántica Definitiva",
    excerpt: "Create unforgettable romantic moments with candlelit dinners, private plunge pools, and secluded oceanfront villas.",
    excerptEs: "Cree momentos románticos inolvidables con cenas a la luz de las velas, piscinas privadas y villas frente al mar.",
    content: "Costa Rica is naturally suited for romance...",
    author: {
      name: "Leah Britannica",
      role: "Romance Travel Planner",
      avatar: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?auto=format&fit=crop&w=200&q=80",
    },
    date: "August 29, 2026",
    readTime: "5 min read",
    category: "Luxury Travel",
    image: "https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "blog-wildlife-experiences",
    slug: "wildlife-experiences-you-should-not-miss",
    title: "Wildlife Experiences You Should Not Miss",
    titleEs: "Experiencias de Vida Silvestre que No Debe Perderse",
    excerpt: "From scarlet macaws to nesting sea turtles, Costa Rica offers extraordinary wildlife encounters that feel deeply personal.",
    excerptEs: "Desde loros escarlata hasta tortugas marinas, Costa Rica ofrece encuentros con la fauna que se sienten profundamente íntimos.",
    content: "Few travel destinations offer the same...",
    author: {
      name: "Marco Silva",
      role: "Wildlife Guide",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
    },
    date: "September 1, 2026",
    readTime: "6 min read",
    category: "Experiences",
    image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "blog-perfect-villa-vacation",
    slug: "how-to-plan-the-perfect-costa-rica-villa-vacation",
    title: "How to Plan the Perfect Costa Rica Villa Vacation",
    titleEs: "Cómo Planificar las Vacaciones Perfectas en una Villa de Costa Rica",
    excerpt: "A practical, design-conscious blueprint for choosing the right destination, villa flow, and experiences for your ideal trip.",
    excerptEs: "Un plan práctico y estético para elegir el destino, el diseño de la villa y las experiencias perfectas para tu viaje ideal.",
    content: "The secret to a memorable Costa Rica villa vacation...",
    author: {
      name: "Raul Figueroa",
      role: "Villa Concierge",
      avatar: "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=200&q=80",
    },
    date: "September 3, 2026",
    readTime: "5 min read",
    category: "Tips",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "blog-best-sustainable-tips",
    slug: "smart-travel-tips-for-costa-rica",
    title: "Smart Travel Tips for a Seamless Costa Rica Stay",
    titleEs: "Consejos Inteligentes para una Estancia Sin Problemas en Costa Rica",
    excerpt: "From weather planning to villa logistics, these practical insights help you travel beautifully and responsibly.",
    excerptEs: "Desde la planificación climática hasta la logística de la villa, estos consejos te ayudarán a viajar con estilo y responsabilidad.",
    content: "A great Costa Rica itinerary balances spontaneity with planning...",
    author: {
      name: "Helena Cruz",
      role: "Travel Logistics Lead",
      avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80",
    },
    date: "September 6, 2026",
    readTime: "4 min read",
    category: "Tips",
    image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80",
  },
];
