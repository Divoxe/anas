export type ProductStatus = 'active' | 'inactive';

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  discountPrice?: number;
  features: string[];
  icon: string;
  category: string;
  status: ProductStatus;
  isFeatured: boolean;
  badge?: string; // e.g. "Best Seller"
  clicks: number;
  whatsappClicks: number;
  createdAt: number;
}

export type UserRole = 'super_admin' | 'manager';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  status: 'active' | 'disabled';
  createdAt: number;
  lastLogin?: number;
}

export interface Page {
  id: string;
  title: string;
  slug: string;
  content: string;
  status: 'published' | 'draft';
  location: 'header' | 'footer' | 'both' | 'none';
  order: number;
  updatedAt: number;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  status: 'active' | 'inactive';
  order: number;
}

export interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  timestamp: number;
  details?: string;
}

export interface MenuLink {
  id: string;
  label: string;
  href: string;
  type: 'internal' | 'external';
  order: number;
}

export interface Inquiry {
  id: string;
  productId: string;
  productName: string;
  timestamp: number;
  userEmail?: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  ctaText: string;
  bgGradient: string;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  logo: string;
  primaryColor: string;
  secondaryColor: string;
  whatsappNumber: string;
  whatsappTemplate: string;
  enableCustomCursor: boolean;
  enableUrgencyBar: boolean;
  urgencyText: string;
  urgencyEndDate: string;
  enableFaq: boolean;
  enableTestimonials: boolean;
  enableNotifications: boolean;
  notificationMessage: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  socialLinks: {
    whatsapp: string;
    linkedin: string;
    twitter: string;
    instagram: string;
    github?: string;
  };
  navigation?: {
    header: MenuLink[];
    footer: MenuLink[];
  };
  legal: {
    terms: string;
    privacy: string;
    license: string;
  };
}
