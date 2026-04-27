import { Product, Inquiry, Category, SiteSettings, HeroSlide, User, Page, FAQ, ActivityLog, MenuLink } from '../types';

const STORAGE_KEY_PRODUCTS = 'leko_products';
const STORAGE_KEY_INQUIRIES = 'leko_inquiries';
const STORAGE_KEY_CATEGORIES = 'leko_categories';
const STORAGE_KEY_SETTINGS = 'leko_settings';
const STORAGE_KEY_SLIDES = 'leko_slides';
const STORAGE_KEY_USERS = 'leko_users';
const STORAGE_KEY_PAGES = 'leko_pages';
const STORAGE_KEY_FAQS = 'leko_faqs';
const STORAGE_KEY_LOGS = 'leko_logs';

const DEFAULT_SETTINGS: SiteSettings = {
  siteName: 'Leko Premium',
  tagline: 'Elite Digital Infrastructure & Subscriptions',
  logo: 'Zap',
  primaryColor: '#3b82f6',
  secondaryColor: '#a855f7',
  whatsappNumber: '1234567890',
  whatsappTemplate: 'Hello! I am interested in buying [PRODUCT_NAME]. Is it available?',
  enableCustomCursor: true,
  enableUrgencyBar: true,
  urgencyText: 'Premium Flash Sale ending soon!',
  urgencyEndDate: new Date(Date.now() + 86400000 * 2).toISOString(),
  enableFaq: true,
  enableTestimonials: true,
  enableNotifications: true,
  notificationMessage: 'Welcome to Leko Premium Infrastructure. High-speed delivery active.',
  seoTitle: 'Leko Premium - Elite Digital Products',
  seoDescription: 'High-end subscriptions and digital assets with instant activation.',
  seoKeywords: 'subscriptions, digital assets, leko, premium services',
  socialLinks: {
    whatsapp: '',
    linkedin: '',
    twitter: '',
    instagram: '',
    github: '',
  },
  navigation: {
    header: [
      { id: 'h1', label: 'Home', href: '/', type: 'internal', order: 1 },
      { id: 'h2', label: 'Products', href: '#products', type: 'internal', order: 2 },
      { id: 'h3', label: 'FAQ', href: '#faq', type: 'internal', order: 3 },
    ],
    footer: [
      { id: 'f1', label: 'Terms', href: '/legal/terms', type: 'internal', order: 1 },
      { id: 'f2', label: 'Privacy', href: '/legal/privacy', type: 'internal', order: 2 },
    ]
  },
  legal: {
    terms: '# Terms of Service\n\nStandard digital license terms apply by using our platform.',
    privacy: '# Privacy Policy\n\nWe prioritize user anonymity and data encryption.',
    license: '# License\n\nAll assets are protected by digital copyright protocols.',
  }
};

const DEFAULT_USERS: User[] = [
  {
    id: 'admin',
    name: 'Master Admin',
    email: 'admin@leko.io',
    password: 'leko2026', // In a real app, this would be hashed
    role: 'super_admin',
    status: 'active',
    createdAt: Date.now()
  }
];

const DEFAULT_SLIDES: HeroSlide[] = [
  {
    id: '1',
    title: 'Enterprise Infrastructure',
    subtitle: 'Deploy elite digital assets instantly.',
    ctaText: 'Explore Inventory',
    bgGradient: 'from-blue-600/20 to-purple-600/20'
  },
  {
    id: '2',
    title: 'Global Connectivity',
    subtitle: 'Sync with official providers worldwide.',
    ctaText: 'Learn More',
    bgGradient: 'from-emerald-600/20 to-blue-600/20'
  }
];

const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Azure Quantum Access',
    description: 'Bypass standard limits with enterprise-grade quantum computing modules.',
    price: 49.99,
    discountPrice: 29.99,
    features: ['High-speed delivery', 'Official warranty', '24/7 Intel support'],
    icon: 'Zap',
    category: 'Subscriptions',
    status: 'active',
    isFeatured: true,
    badge: 'HOT',
    clicks: 120,
    whatsappClicks: 45,
    createdAt: Date.now()
  }
];

export const getSettings = (): SiteSettings => {
  const stored = localStorage.getItem(STORAGE_KEY_SETTINGS);
  return stored ? { ...DEFAULT_SETTINGS, ...JSON.parse(stored) } : DEFAULT_SETTINGS;
};

export const saveSettings = (settings: SiteSettings) => {
  localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(settings));
};

export const getUsers = (): User[] => {
  const stored = localStorage.getItem(STORAGE_KEY_USERS);
  return stored ? JSON.parse(stored) : DEFAULT_USERS;
};

export const saveUsers = (users: User[]) => {
  localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
};

export const getPages = (): Page[] => {
  const stored = localStorage.getItem(STORAGE_KEY_PAGES);
  return stored ? JSON.parse(stored) : [];
};

export const savePages = (pages: Page[]) => {
  localStorage.setItem(STORAGE_KEY_PAGES, JSON.stringify(pages));
};

export const getFAQs = (): FAQ[] => {
  const stored = localStorage.getItem(STORAGE_KEY_FAQS);
  return stored ? JSON.parse(stored) : [];
};

export const saveFAQs = (faqs: FAQ[]) => {
  localStorage.setItem(STORAGE_KEY_FAQS, JSON.stringify(faqs));
};

export const getLogs = (): ActivityLog[] => {
  const stored = localStorage.getItem(STORAGE_KEY_LOGS);
  return stored ? JSON.parse(stored) : [];
};

export const addLog = (log: Omit<ActivityLog, 'id' | 'timestamp'>) => {
  const logs = getLogs();
  const newLog: ActivityLog = {
    ...log,
    id: Math.random().toString(36).substr(2, 9),
    timestamp: Date.now()
  };
  localStorage.setItem(STORAGE_KEY_LOGS, JSON.stringify([newLog, ...logs].slice(0, 100)));
};

export const getSlides = (): HeroSlide[] => {
  const stored = localStorage.getItem(STORAGE_KEY_SLIDES);
  return stored ? JSON.parse(stored) : DEFAULT_SLIDES;
};

export const saveSlides = (slides: HeroSlide[]) => {
  localStorage.setItem(STORAGE_KEY_SLIDES, JSON.stringify(slides));
};

export const getProducts = (): Product[] => {
  const stored = localStorage.getItem(STORAGE_KEY_PRODUCTS);
  return stored ? JSON.parse(stored) : INITIAL_PRODUCTS;
};

export const saveProducts = (products: Product[]) => {
  localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(products));
};

export const getInquiries = (): Inquiry[] => {
  const stored = localStorage.getItem(STORAGE_KEY_INQUIRIES);
  return stored ? JSON.parse(stored) : [];
};

export const clearInquiries = () => {
  localStorage.setItem(STORAGE_KEY_INQUIRIES, JSON.stringify([]));
};

export const addInquiry = (inquiry: Inquiry) => {
  const inquiries = getInquiries();
  localStorage.setItem(STORAGE_KEY_INQUIRIES, JSON.stringify([inquiry, ...inquiries]));
};

export const getCategories = (): Category[] => {
  const stored = localStorage.getItem(STORAGE_KEY_CATEGORIES);
  return stored ? JSON.parse(stored) : [
    { id: '1', name: 'Subscriptions' },
    { id: '2', name: 'Services' },
    { id: '3', name: 'Assets' },
  ];
};

export const saveCategories = (categories: Category[]) => {
  localStorage.setItem(STORAGE_KEY_CATEGORIES, JSON.stringify(categories));
};

