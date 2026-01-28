export interface User {
  id: string;
  name: string;
  email: string;
  role: 'lawyer' | 'client';
  avatar?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  price: number;
  deliveryTime: string; // e.g., "3 days"
}

export interface Review {
  id: string;
  authorName: string;
  authorAvatar?: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Lawyer {
  id: string;
  name: string;
  avatar: string;
  specialty: string; // e.g., "Corporate Law", "Family Law"
  bio: string;
  location: string;
  yearsExperience: number;
  rating: number;
  reviewCount: number;
  hourlyRate: number;
  services: Service[];
  reviews: Review[];
  languages: string[];
  education: string[];
  verified: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string; // Lucide icon name
  description: string;
}