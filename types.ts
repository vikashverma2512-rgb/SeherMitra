export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  vendorId: string;
  category: 'food' | 'grocery' | 'kirana_bulk' | 'kirana_sachet';
  inStock: boolean;
  unit?: 'kg' | 'L' | 'pc' | 'packet' | 'dozen';
}

export interface Job {
  id: string;
  title: string;
  description: string;
  wage: string;
  type: 'Urgent Hire' | 'Daily Wage' | 'Part-time';
  vendorName: string;
  postedAt: string;
  applicants: number;
}

export interface Vendor {
  id: string;
  name: string;
  rating: number;
  distance: string; // Pre-calculated for mock
}

export interface CartItem extends Product {
  quantity: number;
}

export type ViewState = 'landing' | 'marketplace' | 'hiring' | 'vendor' | 'kirana' | 'profile';

export type UserRole = 'grahak' | 'dukandaar' | 'karigar';

export interface Location {
  latitude: number;
  longitude: number;
  address?: string;
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email?: string;
  phone?: string;
  photo?: string;
  location?: Location;
}