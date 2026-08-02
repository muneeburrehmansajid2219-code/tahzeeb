export type CategoryId = string;

export interface Category {
  id: string;
  name: string;
  count?: number;
}

export interface MenuItemOption {
  label: string;
  priceModifier: number; // e.g. +300 PKR for 2 Pound cake or Large Pizza
}

export interface MenuItem {
  id: string;
  name: string;
  category: CategoryId;
  categoryLabel: string;
  description: string;
  price: number; // in PKR
  image: string;
  available: boolean;
  featured: boolean;
  isPopular?: boolean;
  isBestseller?: boolean;
  isNew?: boolean;
  rating: number;
  reviewCount: number;
  prepTime?: string;
  options?: MenuItemOption[];
  weightOrSize?: string;
  tags?: string[];
}

export interface CartItem {
  id: string; // unique identifier (item.id + selected option)
  item: MenuItem;
  quantity: number;
  selectedOption?: MenuItemOption;
  customNotes?: string;
  unitPrice: number;
}

export interface SpecialOffer {
  id: string;
  title: string;
  badge: string;
  code: string;
  description: string;
  originalPrice: number;
  offerPrice: number;
  image: string;
  category: CategoryId;
}

export interface Review {
  id: string;
  customerName: string;
  location: string;
  avatar: string;
  rating: number;
  review: string;
  date: string;
  verifiedBuyer: boolean;
  dishName?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Bakery' | 'Savories' | 'Interior' | 'Events';
  image: string;
  aspect?: string;
}

export interface OrderFormData {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  deliveryTime: 'As soon as possible' | 'Today Evening' | 'Tomorrow Morning' | 'Specific Time';
  orderNotes: string;
  paymentMethod: 'Cash on Delivery' | 'Card on Delivery' | 'Online Card Payment' | 'Bank Transfer';
}

export interface BannerItem {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  active: boolean;
  tagline?: string;
}

export interface ReviewItem {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
  approved: boolean;
  dishName?: string;
}

export interface SiteSettings {
  restaurantName: string;
  logoUrl?: string;
  phonePrimary: string;
  phoneSecondary?: string;
  email?: string;
  address?: string;
  openingHours?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  whatsappNumber?: string;
  youtubeUrl?: string;
  googleMapsLink?: string;
  currencySymbol: string;
  deliveryFee: number;
  freeDeliveryLimit?: number;
  estimatedDeliveryTime?: string;
  deliveryAreas?: string[];
  taxPercent: number;
  homepageBannerTitle?: string;
  homepageBannerSubtitle?: string;
  homepageBannerImage?: string;
  adminName?: string;
  adminUsername?: string;
  adminEmail?: string;
  adminPassword?: string;
  twoFactorEnabled?: boolean;
  banners?: BannerItem[];
  reviews?: ReviewItem[];
}

export interface PlacedOrder extends OrderFormData {
  orderId: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  totalPrice: number;
  createdAt: string;
  status: 'Received' | 'Preparing' | 'Out for Delivery' | 'Delivered' | 'Cancelled';
}
