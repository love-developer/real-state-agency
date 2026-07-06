export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  description: string;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  gallery: string[];
  videoUrl: string;
  type: 'Villa' | 'Penthouse' | 'Estate' | 'Mansion';
  features: string[];
  neighborhood: string;
  yearBuilt: number;
  agentId: string;
  mapX: number; // Percent coordinates for the premium custom interactive map (0-100)
  mapY: number; // Percent coordinates for the premium custom interactive map (0-100)
  investmentYield?: string;
  viewsCount?: number;
}

export interface Agent {
  id: string;
  name: string;
  title: string;
  phone: string;
  email: string;
  image: string;
  bio: string;
  specialty: string;
  credentials: string[];
  listingsCount: number;
  rating: number;
  instagram?: string;
}

export interface Blog {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string[];
  image: string;
  author: string;
  featured?: boolean;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'Acquisitions' | 'Financing' | 'Legal' | 'Concierge';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  propertyBought: string;
  rating: number;
}

export interface SearchFilters {
  query: string;
  type: string;
  minPrice: number;
  maxPrice: number;
  beds: string;
  neighborhood: string;
  amenities: string[];
}
