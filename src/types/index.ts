export type Department = 'women' | 'men' | 'boys' | 'girls';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  department: Department;
  category: string;
  categories?: string[];
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  isStartingPrice?: boolean;
  images: string[];
  description: string;
  details: string[];
  sizes: string[];
  colors: ProductColor[];
  inStock: boolean;
  isNewArrival?: boolean;
  isFeatured?: boolean;
  isBestseller?: boolean;
  lookbookCollection?: string;
}

export interface CartItem {
  id: string; // unique cart item id (e.g. productId_size_color)
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface BoutiqueSettings {
  businessName: string;
  tagline: string;
  phone: string;
  whatsappNumber: string; // E.g. "233549247650"
  email: string;
  address: string;
  city: string;
  country: string;
  openingHours: string;
  announcement: string;
  announcementActive: boolean;
  deliveryInfo: string;
  socialLinks: {
    instagram: string;
    facebook: string;
    tiktok: string;
  };
}

export interface LookbookItem {
  id: string;
  title: string;
  collection: string;
  department: Department | 'editorial';
  image: string;
  caption: string;
  tags: string[];
  featuredProductId?: string;
}

export interface CustomerEnquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
  status: 'new' | 'reviewed';
}

export interface NewsletterSubscriber {
  email: string;
  subscribedAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  comment: string;
  rating: number;
  image?: string;
  date: string;
}
