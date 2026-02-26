// DT Solar & CCTV Cameras - Type Definitions

// Branch Types
export interface Branch {
  id: string;
  name: string;
  location: string;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  hours: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  isMain?: boolean;
}

// Product Types
export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  features: string[];
  inStock: boolean;
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  isFeatured?: boolean;
  branchId?: string;
}

export type ProductCategory = 
  | 'solar-kits'
  | 'batteries-inverters'
  | 'cctv-cameras'
  | 'water-pumps'
  | 'home-electronics';

// Review Types
export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  productId?: string;
  branchId?: string;
  rating: number;
  comment: string;
  createdAt: string;
  likes: number;
}

// Pre-order Types
export interface PreOrder {
  id: string;
  userId?: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  productId: string;
  productName: string;
  quantity: number;
  branchId: string;
  location: string;
  message?: string;
  status: 'pending' | 'confirmed' | 'ready' | 'completed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
}

// User Types
export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: 'user' | 'agent' | 'admin';
  branchId?: string;
  favorites: string[];
  createdAt: string;
}

// Chat Types
export interface ChatMessage {
  id: string;
  chatId: string;
  senderId: string;
  senderName: string;
  senderRole: 'user' | 'agent' | 'admin';
  content: string;
  timestamp: string;
  isRead: boolean;
}

export interface Chat {
  id: string;
  userId: string;
  userName: string;
  branchId: string;
  agentId?: string;
  agentName?: string;
  messages: ChatMessage[];
  status: 'active' | 'closed';
  createdAt: string;
  updatedAt: string;
}

// Promotion Types
export interface Promotion {
  id: string;
  title: string;
  description: string;
  image: string;
  discount?: string;
  validFrom: string;
  validTo: string;
  isActive: boolean;
  productIds?: string[];
}

// FAQ Types
export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

// Service Types
export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
  features: string[];
  price?: string;
}

// Contact Form Types
export interface ContactForm {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

// Notification Types
export interface Notification {
  id: string;
  userId?: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;
  createdAt: string;
}

// Cart Types
export interface CartItem {
  productId: string;
  quantity: number;
}

// Theme Types
export type Theme = 'dark' | 'light' | 'system';

// Navigation Types
export interface NavItem {
  label: string;
  href: string;
  icon?: string;
}
