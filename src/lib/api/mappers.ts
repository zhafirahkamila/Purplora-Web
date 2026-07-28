import type {
  AddressDTO,
  CartDTO,
  CartItemDTO,
  CategoryDTO,
  OrderDetailDTO,
  OrderLineItemDTO,
  OrderListItemDTO,
  ProductDTO,
  WishlistItemDTO,
} from "./types";
import { resolveImage } from "./client";
import type {
  Address,
  AddressInput,
  CartLine,
  Category,
  CollectionSlug,
  Order,
  OrderLine,
  OrderListItem,
  Product,
  WishlistItem,
} from "@/lib/types";

function coerceDetails(raw: ProductDTO["details"]): string[] | undefined {
  if (raw == null) return undefined;
  if (Array.isArray(raw)) return raw.filter(Boolean);
  if (typeof raw === "string") {
    return raw
      .split(/\r?\n|•|;|\|/g)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return undefined;
}

function coerceTags(raw: ProductDTO["tags"]): string[] {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw.filter(Boolean);
  if (typeof raw === "string") {
    return raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

function extractImages(p: ProductDTO): string[] {
  const raw = p.images;
  if (!raw) return p.thumbnail ? [resolveImage(p.thumbnail)] : [];
  if (Array.isArray(raw)) {
    return raw.map((img) =>
      typeof img === "string" ? resolveImage(img) : resolveImage(img.image_url)
    );
  }
  return [];
}

export function mapProduct(p: ProductDTO): Product {
  const images = extractImages(p);
  const collectionRaw =
    (p as { collection_slug?: string | null; collection?: string | null }).collection_slug ??
    (p as { collection?: string | null }).collection ??
    null;
  return {
    id: p.id,
    slug: p.slug,
    sku: p.sku,
    name: p.name,
    subtitle: p.subtitle ?? undefined,
    categoryId: p.category_id,
    categoryName: p.category_name,
    categorySlug: p.category_slug,
    collection: (collectionRaw as CollectionSlug | null) ?? undefined,
    price: Number(p.price),
    compareAtPrice:
      p.compare_at_price != null ? Number(p.compare_at_price) : undefined,
    images,
    thumbnail: images[0],
    video: p.video_url ?? undefined,
    description: p.description ?? "",
    details: coerceDetails(p.details),
    material: p.material ?? undefined,
    size: p.size ?? undefined,
    weight: p.weight != null ? String(p.weight) : undefined,
    stock: Number(p.stock ?? 0),
    isNew: p.is_new ?? undefined,
    isBestSeller: p.is_best_seller ?? undefined,
    isLimited: p.is_limited ?? undefined,
    tags: coerceTags(p.tags),
    releasedAt: p.released_at ?? p.created_at ?? "",
  };
}

export function mapCategory(c: CategoryDTO): Category {
  return { id: c.id, name: c.name, slug: c.slug };
}

export function mapAddress(a: AddressDTO): Address {
  return {
    id: a.id,
    fullName: a.receiver_name,
    phone: a.phone,
    email: a.email ?? "",
    line1: a.address,
    line2: a.address_line2 ?? undefined,
    district: a.district,
    city: a.city,
    province: a.province,
    postalCode: a.postal_code,
    isDefault: a.is_default,
  };
}

export function addressToDTO(a: AddressInput): Partial<AddressDTO> {
  return {
    receiver_name: a.fullName,
    phone: a.phone,
    email: a.email || null,
    province: a.province,
    city: a.city,
    district: a.district ?? "",
    postal_code: a.postalCode,
    address: a.line1,
    address_line2: a.line2 || null,
  };
}

export function mapCartItem(i: CartItemDTO): CartLine {
  return {
    id: i.id,
    productId: i.product_id,
    productName: i.product_name,
    slug: i.slug,
    price: Number(i.price),
    quantity: i.quantity,
    thumbnail: resolveImage(i.thumbnail),
    options:
      i.options?.map((o) => ({ name: o.option_name, value: o.option_value })) ?? [],
  };
}

export function mapCart(c: CartDTO): { items: CartLine[]; total: number } {
  return {
    items: c.items.map(mapCartItem),
    total: Number(c.total ?? 0),
  };
}

export function mapWishlistItem(i: WishlistItemDTO): WishlistItem {
  return {
    id: i.id,
    productId: i.product_id,
    productName: i.product_name,
    slug: i.slug,
    price: Number(i.price),
    thumbnail: resolveImage(i.thumbnail),
  };
}

export function mapOrderListItem(o: OrderListItemDTO): OrderListItem {
  return {
    id: o.id,
    orderNumber: o.order_number,
    total: Number(o.total),
    orderStatus: o.order_status,
    paymentStatus: o.payment_status,
    createdAt: o.created_at,
  };
}

export function mapOrderLine(l: OrderLineItemDTO): OrderLine {
  return {
    productId: l.product_id,
    productName: l.product_name,
    slug: l.slug,
    quantity: l.quantity,
    price: Number(l.price),
    subtotal: Number(l.subtotal),
    thumbnail: resolveImage(l.thumbnail),
    options:
      l.options?.map((o) => ({ name: o.option_name, value: o.option_value })) ?? [],
  };
}

export function mapOrder(o: OrderDetailDTO): Order {
  return {
    id: o.id,
    orderNumber: o.order_number,
    subtotal: Number(o.subtotal),
    shippingCost: Number(o.shipping_cost),
    total: Number(o.total),
    paymentMethod: o.payment_method,
    paymentStatus: o.payment_status,
    orderStatus: o.order_status,
    note: o.note ?? undefined,
    createdAt: o.created_at,
    items: o.items.map(mapOrderLine),
    address: mapAddress(o.address),
    shipment: o.shipment
      ? {
          courier: o.shipment.courier,
          service: o.shipment.service ?? undefined,
          trackingNumber: o.shipment.tracking_number ?? undefined,
          shippedAt: o.shipment.shipped_at ?? undefined,
        }
      : undefined,
  };
}
