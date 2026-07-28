export type Category =
  | "scarves"
  | "photocards"
  | "stickers"
  | "acrylic"
  | "keyrings"
  | "limited";

export type CollectionSlug =
  | "seoul-atelier"
  | "moon-heir"
  | "muted-bloom"
  | "amber-hour"
  | "signature";

export type Product = {
  id: string;
  slug: string;
  name: string;
  subtitle?: string;
  category: Category;
  collection?: CollectionSlug;
  price: number;
  compareAtPrice?: number;
  images: string[];
  description: string;
  details?: string[];
  material?: string;
  size?: string;
  weight?: string;
  stock: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  isLimited?: boolean;
  tags: string[];
  releasedAt: string;
};

export type Collection = {
  slug: CollectionSlug;
  name: string;
  tagline: string;
  cover: string;
  description: string;
};

export type CartItem = {
  productId: string;
  qty: number;
};

export type Address = {
  fullName: string;
  phone: string;
  email: string;
  line1: string;
  line2?: string;
  city: string;
  province: string;
  postalCode: string;
  notes?: string;
};

export type ShippingOption = {
  id: string;
  courier: "JNE" | "J&T";
  service: string;
  etd: string;
  cost: number;
};

export type PaymentMethod = "qris" | "bca";

export type OrderStatus =
  | "awaiting_verification"
  | "verified"
  | "shipped"
  | "delivered";

export type Order = {
  id: string;
  items: CartItem[];
  address: Address;
  shipping: ShippingOption;
  payment: PaymentMethod;
  proofFileName?: string;
  status: OrderStatus;
  subtotal: number;
  total: number;
  createdAt: string;
};
