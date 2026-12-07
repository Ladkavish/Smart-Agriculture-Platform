export type Language = 'en' | 'hi' | 'gu';

export interface WeatherData {
  city: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  rainProbability: number;
  forecast: Array<{
    day: string;
    temp: number;
    condition: string;
    rainProbability: number;
  }>;
}

export interface CropSuggestion {
  soilType: string;
  season: 'kharif' | 'rabi' | 'zaid';
  waterAvailability: 'low' | 'medium' | 'high';
  crop: string;
  fertilizer: string;
  sowingPeriod: string;
  expectedYield: string;
  marketDemand: string;
}

export interface DiseaseAnalysis {
  diseaseName: string;
  confidence: number;
  causes: string[];
  treatments: string[];
  organicRemedies: string[];
  prevention: string[];
}

export interface Product {
  id: string;
  title: string;
  category: 'crops' | 'seeds' | 'fertilizer' | 'machinery';
  price: number;
  unit: string;
  sellerName: string;
  sellerPhone: string;
  location: string;
  description: string;
  image?: string;
  createdAt: string;
}

export interface Scheme {
  id: string;
  name: string;
  authority: string;
  benefits: string;
  eligibility: string;
  howToApply: string;
  officialLink: string;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  category: 'mandi' | 'news' | 'technology';
  date: string;
  source: string;
}

export interface IoTData {
  soilMoisture: number;
  soilTemperature: number;
  waterLevel: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  isPumpOn: boolean;
}

export interface User {
  isLoggedIn: boolean;
  username: string;
  name: string;
  agriId: string;
  role: 'farmer' | 'buyer';
  phone: string;
  location: string;
  avatar?: string;
  balance?: number;
}

export interface SupportTicket {
  id: string;
  subject: string;
  category: 'payment' | 'mandi' | 'iot' | 'general' | 'advisory';
  description: string;
  status: 'pending' | 'resolved';
  createdAt: string;
  replies: Array<{
    sender: 'user' | 'agent';
    text: string;
    createdAt: string;
  }>;
}

export interface DirectOffer {
  id: string;
  productId: string;
  productTitle: string;
  sellerName: string;
  buyerName: string;
  sellerPhone: string;
  offerPrice: number;
  qtyRequested: number;
  message: string;
  status: 'pending' | 'accepted' | 'declined';
  createdAt: string;
}
