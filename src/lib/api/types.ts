// Backend DTOs (snake_case) — mirror purplora-backend responses exactly.
// Do not use these outside src/lib/api/**. Use view types from src/lib/types.ts elsewhere.

export type Envelope<T> = {
  success: boolean;
  message: string;
  data: T;
};

export type ValidationField = { field: string; message: string; value?: unknown };

export type Paginated<T> = {
  rows: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type UserDTO = {
  id: number;
  full_name: string;
  email: string;
  phone: string | null;
  role: "customer" | "admin";
  is_active: boolean;
};

export type CategoryDTO = {
  id: number;
  name: string;
  slug: string;
};

export type ProductImageDTO = {
  id: number;
  image_url: string;
  is_thumbnail: boolean;
};

export type ProductOptionDTO = {
  id: number;
  option_name: string;
  values: string[];
};

export type ProductDTO = {
  id: number;
  category_id: number;
  category_name?: string;
  category_slug?: string;
  sku: string;
  name: string;
  slug: string;
  subtitle?: string | null;
  description?: string | null;
  details?: string[] | string | null;
  material?: string | null;
  size?: string | null;
  weight?: number | null;
  price: number;
  compare_at_price?: number | null;
  stock: number;
  is_active?: boolean;
  is_new?: boolean;
  is_best_seller?: boolean;
  is_limited?: boolean;
  tags?: string[] | string | null;
  collection?: string | null;
  collection_slug?: string | null;
  video_url?: string | null;
  released_at?: string | null;
  created_at?: string;
  thumbnail?: string | null;
  images?: ProductImageDTO[] | string[];
  options?: ProductOptionDTO[];
};

export type CartItemOptionDTO = { option_name: string; option_value: string };

export type CartItemDTO = {
  id: number;
  product_id: number;
  product_name: string;
  slug?: string;
  price: number;
  quantity: number;
  thumbnail?: string | null;
  options?: CartItemOptionDTO[];
};

export type CartDTO = {
  items: CartItemDTO[];
  total: number;
};

export type AddressDTO = {
  id: number;
  receiver_name: string;
  phone: string;
  email?: string | null;
  province: string;
  city: string;
  district: string;
  postal_code: string;
  address: string;
  address_line2?: string | null;
  is_default: boolean;
};

export type WishlistItemDTO = {
  id: number;
  product_id: number;
  product_name: string;
  slug?: string;
  price: number;
  thumbnail?: string | null;
};

export type OrderStatusDTO =
  | "waiting_payment"
  | "paid"
  | "packing"
  | "shipped"
  | "completed"
  | "cancelled";

export type PaymentStatusDTO = "waiting_payment" | "paid" | "failed";

export type PaymentMethodDTO = "qris" | "bca";

export type OrderListItemDTO = {
  id: number;
  order_number: string;
  total: number;
  order_status: OrderStatusDTO;
  payment_status: PaymentStatusDTO;
  created_at: string;
};

export type OrderLineItemDTO = {
  id?: number;
  product_id: number;
  product_name: string;
  slug?: string;
  quantity: number;
  price: number;
  subtotal: number;
  thumbnail?: string | null;
  options?: CartItemOptionDTO[];
};

export type ShipmentDTO = {
  id: number;
  order_id: number;
  courier: "jne" | "jnt";
  service: string | null;
  tracking_number: string | null;
  shipped_at: string | null;
};

export type OrderDetailDTO = {
  id: number;
  order_number: string;
  subtotal: number;
  shipping_cost: number;
  total: number;
  payment_method: PaymentMethodDTO;
  payment_status: PaymentStatusDTO;
  order_status: OrderStatusDTO;
  note?: string | null;
  created_at: string;
  items: OrderLineItemDTO[];
  address: AddressDTO;
  shipment?: ShipmentDTO | null;
};

export type CheckoutResultDTO = {
  order_id: number;
  order_number: string;
  total: number;
  payment_method: PaymentMethodDTO;
  payment_status: PaymentStatusDTO;
};

export type PaymentProofDTO = {
  id: number;
  order_id: number;
  image_url: string;
  uploaded_at: string;
  status: "pending" | "approved" | "rejected";
};

export type PaymentDetailDTO = {
  order_id: number;
  payment_method: PaymentMethodDTO;
  payment_status: PaymentStatusDTO;
  proofs: PaymentProofDTO[];
};

export type BestSellerDTO = {
  id: number;
  name: string;
  slug: string;
  sku: string;
  price: number;
  units_sold: number;
  revenue: number;
  thumbnail?: string | null;
};
