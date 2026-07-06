import { Property, Agent, Testimonial, Blog, FAQ } from './types';

export const AGENTS: Agent[] = [
  {
    id: 'agent-1',
    name: 'Alessandra Moretti',
    title: 'Managing Partner, Global Acquisitions',
    phone: '+1 (310) 902-8800',
    email: 'alessandra@aura.realestate',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80',
    bio: 'With over two decades of experience coordinating ten-figure transaction volumes for ultra-high-net-worth clients, Alessandra has established herself as the premier authority in European and North American coastal estates.',
    specialty: 'Mega Mansions & Private Islands',
    credentials: ['Top 10 Global Brokers 2024', 'Harvard Law School Alumna', 'Certified Wealth Preservation Specialist'],
    listingsCount: 14,
    rating: 4.98,
    instagram: '@alessandra_aura'
  },
  {
    id: 'agent-2',
    name: 'Sterling Vance',
    title: 'Director of Penthouse Portfolios',
    phone: '+1 (212) 555-0199',
    email: 'sterling@aura.realestate',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80',
    bio: 'Sterling specializes exclusively in ultra-luxury high-rises and trophy penthouses in New York, London, and Tokyo. His background in private banking gives clients an elite edge in financing structuring and asset protection.',
    specialty: 'Metropolitan Trophy Penthouses',
    credentials: ['Wall Street Journal Real Estate Elite', 'Stanford MBA', 'Chartered Financial Analyst (CFA)'],
    listingsCount: 9,
    rating: 5.0,
    instagram: '@sterling_aura'
  },
  {
    id: 'agent-3',
    name: 'Elena Rostova',
    title: 'Senior Partner, Alpine & Retreat Portfolios',
    phone: '+1 (970) 315-4422',
    email: 'elena@aura.realestate',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=500&q=80',
    bio: 'Elena represents our distinguished mountain estates, vineyard reserves, and architectural masterworks. Renowned for her absolute discretion, Elena caters to captains of industry and sovereign heads seeking supreme privacy.',
    specialty: 'Super-Luxury Alpine & Vineyard Estates',
    credentials: ['Luxury Real Estate Council Chair', 'Architectural Digest Top Representative', 'Discreet Wealth Advisor'],
    listingsCount: 11,
    rating: 4.96,
    instagram: '@elena_rostova'
  }
];

export const PROPERTIES: Property[] = [
  {
    id: 'prop-1',
    title: 'The Obsidian Pavilion',
    price: 32500000,
    location: 'Beverly Hills, California',
    description: 'Carved seamlessly into the hills of Bel Air, The Obsidian Pavilion is an architectural tour de force. Designed by legendary modernist Stefan de Ville, this residence features sweeping 270-degree vistas of the Los Angeles basin, wrapped in matte black steel, gold-veined marble, and high-clarity structural glass.',
    beds: 6,
    baths: 9,
    sqft: 18200,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80'
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', // Premium mock loop
    type: 'Mansion',
    features: ['200-bottle Champagne Vault', 'Helipad Access', 'Infinity Pool Edge', '18-seat Dolby Atmos Theater', 'Curated Art Gallery Gallery', 'Tesla Megawall Grid', 'Bespoke Wellness Spa'],
    neighborhood: 'Bel Air',
    yearBuilt: 2025,
    agentId: 'agent-1',
    mapX: 25,
    mapY: 45,
    investmentYield: '4.8% Projected',
    viewsCount: 1845
  },
  {
    id: 'prop-2',
    title: 'Aetheria Trophy Penthouse',
    price: 48000000,
    location: 'Billionaires’ Row, New York',
    description: 'Suspended 1,200 feet above Manhattan, the Aetheria Penthouse commands a complete duplex atop the city’s most iconic tower. Framed by double-height 24-foot ceilings, the residence offers unprecedented views spanning from the Statue of Liberty to Central Park. Complete with hand-buffed gold leaf trim and imperial marble finishes.',
    beds: 4,
    baths: 6,
    sqft: 9400,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1200&q=80'
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    type: 'Penthouse',
    features: ['360-degree Skyline Vistas', 'Private High-Speed Elevator', 'Sky Terrace with Heated Plunge Pool', 'Personal Sommelier Kitchen', '24/7 Elite White-glove Concierge', 'Italian Calacatta Gold Marble Baths'],
    neighborhood: 'Manhattan',
    yearBuilt: 2024,
    agentId: 'agent-2',
    mapX: 75,
    mapY: 30,
    investmentYield: '5.2% Projected',
    viewsCount: 2930
  },
  {
    id: 'prop-3',
    title: 'Villa Sol d’Or',
    price: 75000000,
    location: 'Cap d’Ail, Monaco',
    description: 'Overlooking the glittering azure of the Mediterranean, Villa Sol d’Or represents the pinnacle of European aristocracy reimagined for contemporary billionaires. Incorporating direct, gated beach access, a monumental 3-tier infinity garden, and Romanesque columns paired with a state-of-the-art superyacht dock alignment.',
    beds: 8,
    baths: 12,
    sqft: 22000,
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80'
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    type: 'Villa',
    features: ['Superyacht Dock Accommodation', 'Roman Bathhouse and Hammam', 'Gated High-Security Compound', 'Caviar Tasting Lounge', 'Separate Staff Quarters (5 Suites)', 'Full-body Cryotherapy Suite'],
    neighborhood: 'Monaco Coast',
    yearBuilt: 2023,
    agentId: 'agent-1',
    mapX: 45,
    mapY: 20,
    investmentYield: '3.9% Projected',
    viewsCount: 4120
  },
  {
    id: 'prop-4',
    title: 'The Sanctuary Lodge',
    price: 19800000,
    location: 'Red Mountain, Aspen, Colorado',
    description: 'Crafted from rare fossilized redwood, black slate, and raw copper, The Sanctuary is Aspen’s ultimate private winter compound. Set on 14 pristine acres, the estate is engineered with dynamic floor-to-ceiling glass retractors that blur the boundary between fireside luxury and dramatic snowy peaks.',
    beds: 5,
    baths: 7,
    sqft: 11200,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1200&q=80'
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    type: 'Estate',
    features: ['Direct Ski-in, Ski-out Private Trail', '12-car Underground Gallery', 'Outdoor Heated Geothermal Onsen', 'Double-sided 20ft Onyx Fireplace', 'Pro-Grade Ski Tuning Room', 'Whisky & Cigar Cellar Room'],
    neighborhood: 'Aspen',
    yearBuilt: 2024,
    agentId: 'agent-3',
    mapX: 62,
    mapY: 65,
    investmentYield: '6.1% Projected',
    viewsCount: 1530
  },
  {
    id: 'prop-5',
    title: 'L’Horizon Clifftop Estate',
    price: 28000000,
    location: 'Malibu Clifftops, California',
    description: 'Positioned dramatically over the waves of the Pacific, L’Horizon is an organic masterpiece. It integrates solar glass domes, architectural curves, and a bespoke cantilevered deck structure that floats a 100-foot infinity pool directly over the rocky surf below. Pure quiet luxury.',
    beds: 5,
    baths: 6,
    sqft: 12500,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80'
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    type: 'Estate',
    features: ['Cantilevered Hanging Infinity Pool', 'Sub-aquatic Viewing Window', 'Private Funicular to Beach', 'Savant Smart-Home Architecture', 'Zen Meditation Water Courtyard', 'Custom Gold Finishes Chef Kitchen'],
    neighborhood: 'Malibu',
    yearBuilt: 2025,
    agentId: 'agent-3',
    mapX: 18,
    mapY: 78,
    investmentYield: '4.2% Projected',
    viewsCount: 2240
  },
  {
    id: 'prop-6',
    title: 'La Maison d’Or',
    price: 110000000,
    location: 'Bel Air, Los Angeles, CA',
    description: 'Quite simply the finest residential asset ever brought to market in Southern California. La Maison d’Or spans across a dual-lot crest with complete sovereign security. Features a master suite occupying 4,000 square feet alone, a hand-applied 24-karat gold-veined entryway dome, and a fully private world-class spa facility.',
    beds: 10,
    baths: 16,
    sqft: 38000,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80'
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    type: 'Mansion',
    features: ['Gold Leaf Architectural Accents', 'Dual Helipads', 'Gated Sovereign Borders', 'Private Commercial Grade Spa', '3-Story Glass Wine Tower', '50-Seat Private Amphitheater', 'Indoor Olympic Lap Pool'],
    neighborhood: 'Bel Air',
    yearBuilt: 2026,
    agentId: 'agent-1',
    mapX: 30,
    mapY: 38,
    investmentYield: '5.5% Projected',
    viewsCount: 5410
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Sir Charles Sinclair',
    role: 'Chairman, Sinclair Capital',
    quote: 'AURA excels at a level of discretion and financial structural understanding that I have never encountered in other luxury brokerages. Alessandra Moretti managed our European estate trade with absolute, pristine excellence.',
    propertyBought: 'Villa Sol d’Or, Monaco',
    rating: 5
  },
  {
    id: 'test-2',
    name: 'Vanessa Vance-Rojas',
    role: 'Creative Director & Tech Founder',
    quote: 'The architectural curation of AURA is second to none. They understand that million-dollar acquisitions are not just about square footage, but about the unique pedigree of design, art, and light alignment.',
    propertyBought: 'Aetheria Penthouse, NY',
    rating: 5
  },
  {
    id: 'test-3',
    name: 'Dr. Kenji Watanabe',
    role: 'Philanthropist & Biotech Pioneer',
    quote: 'From private jet alignment for site tours to custom offshore structuring, Elena and the AURA team provided a seamless concierge acquisition flow. Truly the sovereign gold standard of real estate.',
    propertyBought: 'The Sanctuary Lodge, Aspen',
    rating: 5
  }
];

export const BLOGS: Blog[] = [
  {
    id: 'blog-1',
    title: 'The Flight of Capital: Emerging Sovereign Havens',
    category: 'Market Intelligence',
    date: 'June 28, 2026',
    readTime: '6 min read',
    excerpt: 'An inside look at how global multi-millionaires are restructuring their physical real estate assets in 2026, shifting heavily into high-security coastal compounds.',
    content: [
      'The modern global ultra-high-net-worth (UHNW) individual no longer seeks real estate simply as a lifestyle accent. It has transitioned into a sovereign defensive asset class. High taxation adjustments, metropolitan shifts, and geopolitical variables have triggered a significant movement of liquid capital into premium tangible estates.',
      'Historically, urban centers held the monopoly on prestige. Today, security, independent energy grids, and deep architectural isolation are the dominant drivers. Coastal enclaves like Monaco, Malibu, and ultra-high-altitude retreats in Aspen are seeing record premium gains.',
      'At AURA, we have noticed an 18% year-over-year increase in off-market transaction requests where self-sustainability, advanced thermal/acoustic insulation, and bespoke security borders are specified as absolute baseline requisites.'
    ],
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
    author: 'Alessandra Moretti',
    featured: true
  },
  {
    id: 'blog-2',
    title: 'Designing Quiet Luxury: Minimalist Architectural Pedigrees',
    category: 'Architecture & Design',
    date: 'May 12, 2026',
    readTime: '4 min read',
    excerpt: 'Exploring the material palette of 2026 ultra-luxury estates—why raw carbon, gold leaf accents, and unhoned travertine are dominating design boards.',
    content: [
      'In the realm of high-ticket real estate, flashy, over-decorated environments have lost their currency. In their place is "Quiet Luxury"—a design paradigm defined by absolute material honesty, extreme negative space, and meticulous scale ratios.',
      'Architects are trading synthetic products for materials that weather beautifully over centuries. Raw basalt, dark structural steels, massive slabs of hand-cut quartzite, and carefully integrated gold-leaf detailing represent the modern palette.',
      'When you walk into a residence styled with material purity, the soul registers it immediately. The acoustic silence, the tactile warmth of the floor slabs, and the seamless integration of natural solar tracking are the new measures of premium comfort.'
    ],
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80',
    author: 'Elena Rostova'
  },
  {
    id: 'blog-3',
    title: 'Private Jet Havens: Real Estate Configured for Flight',
    category: 'Lifestyle',
    date: 'April 05, 2026',
    readTime: '5 min read',
    excerpt: 'Why direct private runway access, helipads, and custom hangar properties are experiencing the highest bidding premium in the market today.',
    content: [
      'For billionaires, time is the single unpurchasable commodity. Real estate that reduces travel friction is commanding staggering premiums. Properties located in residential airparks or offering private deeded helipads are seeing unprecedented auction volumes.',
      'These airpark properties are no longer just utilitarian sheds. They are state-of-the-art residential hubs where aircraft are displayed behind glass panels alongside supercar galleries, allowing the owner to step directly from flight to fireside lounge.',
      'We review three premier estates configured with custom high-grade concrete taxiways and automated hangar facilities that redefine global fluidity.'
    ],
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=600&q=80',
    author: 'Sterling Vance'
  }
];

export const FAQS: FAQ[] = [
  {
    id: 'faq-1',
    question: 'How does AURA manage discretion for global public figures and sovereign clients?',
    answer: 'We operate with absolute client anonymity. Over 70% of our ultra-luxury transactions occur entirely off-market through trust structuring, corporate entities, and private capital representation. All site tours, private flights, and escrow filings are structured to protect your sovereign identity.',
    category: 'Acquisitions'
  },
  {
    id: 'faq-2',
    question: 'Can international investors secure financing for nine-figure trophy properties?',
    answer: 'Yes. Through our network of premier international private banks, we structure bespoke cross-border credit facilities, asset-backed loans, and sovereign leverage configurations designed to maximize capital efficiency while minimizing global estate tax exposures.',
    category: 'Financing'
  },
  {
    id: 'faq-3',
    question: 'What is the standard procedure for requesting a private site tour?',
    answer: 'Tours are reserved exclusively for vetted qualified purchasers. Proof of liquid assets or banking credentials must be validated prior to booking. For our highest-tier estates, AURA arranges private helicopter or jet transport to the location, complete with custom culinary and architectural hosting.',
    category: 'Concierge'
  },
  {
    id: 'faq-4',
    question: 'How do you handle complex escrow and international regulatory approvals?',
    answer: 'Our dedicated in-house legal team coordinates with the world’s elite corporate law firms to expedite international anti-money laundering (AML) compliance, bespoke title searches, and multi-state tax declarations smoothly and securely.',
    category: 'Legal'
  }
];

export const LUXURY_STATS = {
  totalSalesVolume: '$1.45B+',
  averageListingPrice: '$42.8M',
  offMarketPercentage: '74%',
  globalOffices: ['Bel Air', 'New York', 'Monaco', 'London', 'Tokyo']
};
