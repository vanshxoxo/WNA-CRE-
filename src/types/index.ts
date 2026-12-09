export type CollectionName =
  | "Personalized Gifts"
  | "Engraved Glassware & Drinkware"
  | "Hand-Painted Collection"
  | "Mirrors & Accessories"
  | "Wedding & Celebration Gifts"
  | "Gift Sets & Hampers";

export type OccasionName =
  | "Birthday"
  | "Wedding"
  | "Engagement"
  | "Anniversary"
  | "Bridesmaid"
  | "Friendship"
  | "Christmas"
  | "Just Because";

export interface Product {
  id: number;
  name: string;
  tagline: string;
  category: CollectionName;
  priceEstimate: string;
  image: string;
  secondaryImage: string;
  description: string;
  craftDetails: string[];
  personalizationType: "engraved" | "hand-painted" | "calligraphy" | "foil" | "custom";
  personalizationPlaceholder: string;
  occasions: OccasionName[];
  badge?: string;
  isFeatured?: boolean;
  material: string;
}

export interface CollectionItem {
  id: string;
  title: CollectionName;
  subtitle: string;
  tag: string;
  image: string;
  aspectRatio: "portrait" | "landscape" | "tall" | "square";
  description: string;
  featuredCount: number;
}

export interface BagItem {
  id: string;
  product: Product;
  quantity: number;
  personalization: string;
  fontPreference: string;
  packagingNote: string;
}

export interface GiftFinderAnswer {
  recipient?: string;
  occasion?: OccasionName | string;
  aesthetic?: string;
  budget?: string;
}

export interface CustomOrderForm {
  name: string;
  email: string;
  occasion: string;
  giftIdea: string;
  quantity: number;
  requiredDate: string;
  personalizationText: string;
  budgetRange: string;
  referenceFileName?: string;
  specialInstructions?: string;
}

export type AccountTab = "overview" | "profile" | "addresses" | "orders" | "wishlist" | "security";

export interface CustomerProfile {
  id: string;
  first_name: string;
  last_name: string;
  phone: string;
  birthday: string | null;
  deletion_requested_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface CustomerAddress {
  id: string;
  user_id: string;
  full_name: string;
  phone: string;
  address_line_1: string;
  address_line_2?: string;
  city: string;
  province: string;
  postal_code: string;
  country: string;
  is_default_shipping: boolean;
  is_default_billing: boolean;
}

export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Cancelled"
  | "Refunded";

export interface CustomerOrderItem {
  id: string;
  order_id: string;
  product_id: number;
  product_name: string;
  product_image: string;
  price_estimate: string;
  quantity: number;
  personalization: string;
  font_preference: string;
  packaging_note: string;
}

export interface CustomerOrder {
  id: string;
  order_number: string;
  user_id: string | null;
  guest_email: string | null;
  customer_name: string;
  customer_phone: string;
  shipping_address: {
    address?: string;
    city?: string;
    province?: string;
    postalCode?: string;
    country?: string;
  };
  subtotal_cad: number;
  status: OrderStatus;
  payment_status: string;
  tracking_url?: string | null;
  needed_by_date?: string | null;
  special_instructions?: string | null;
  created_at: string;
  order_items?: CustomerOrderItem[];
}
