// View types consumed by React components. Backend DTOs live in src/lib/api/types.ts
// and are mapped into these shapes by src/lib/api/mappers.ts.

// Collection slugs are backend-defined strings (e.g. "arirang-edition").
// Kept loose because the backend does not enforce a fixed enum.
export type CollectionSlug = string;

export type Category = {
  id: number;
  name: string;
  slug: string;
};

export type Product = {
  id: number;
  slug: string;
  sku: string;
  name: string;
  subtitle?: string;
  categoryId: number;
  categoryName?: string;
  categorySlug?: string;
  collection?: CollectionSlug;
  price: number;
  compareAtPrice?: number;
  images: string[];
  thumbnail?: string;
  video?: string;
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

export type CartLineOption = { name: string; value: string };

export type CartLine = {
  id: number;
  productId: number;
  productName: string;
  slug?: string;
  price: number;
  quantity: number;
  thumbnail: string;
  options: CartLineOption[];
};

export type WishlistItem = {
  id: number;
  productId: number;
  productName: string;
  slug?: string;
  price: number;
  thumbnail: string;
};

export type Address = {
  id: number;
  fullName: string;
  phone: string;
  email: string;
  line1: string;
  line2?: string;
  district?: string;
  city: string;
  province: string;
  postalCode: string;
  isDefault: boolean;
};

export type AddressInput = Omit<Address, "id" | "isDefault"> & { isDefault?: boolean };

export type PaymentMethod = "qris" | "bca";

export type PaymentStatus = "waiting_payment" | "paid" | "failed";

export type OrderStatus =
  | "waiting_payment"
  | "paid"
  | "packing"
  | "shipped"
  | "completed"
  | "cancelled";

export type OrderListItem = {
  id: number;
  orderNumber: string;
  total: number;
  orderStatus: OrderStatus;
  paymentStatus: PaymentStatus;
  createdAt: string;
};

export type OrderLine = {
  productId: number;
  productName: string;
  slug?: string;
  quantity: number;
  price: number;
  subtotal: number;
  thumbnail: string;
  options: CartLineOption[];
};

export type OrderShipment = {
  courier: "jne" | "jnt";
  service?: string;
  trackingNumber?: string;
  shippedAt?: string;
};

export type Order = {
  id: number;
  orderNumber: string;
  subtotal: number;
  shippingCost: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  note?: string;
  createdAt: string;
  items: OrderLine[];
  address: Address;
  shipment?: OrderShipment;
};

export function orderStatusLabel(status: OrderStatus): string {
  switch (status) {
    case "waiting_payment":
      return "Awaiting verification";
    case "paid":
      return "Verified";
    case "packing":
      return "Packing";
    case "shipped":
      return "Shipped";
    case "completed":
      return "Delivered";
    case "cancelled":
      return "Cancelled";
  }
}

export function paymentStatusLabel(status: PaymentStatus): string {
  switch (status) {
    case "waiting_payment":
      return "Awaiting proof";
    case "paid":
      return "Paid";
    case "failed":
      return "Rejected";
  }
}
