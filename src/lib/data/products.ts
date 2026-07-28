import type { Product } from "@/lib/types";

const U = (id: string) => `/assets/images/${id}`;
const V = (id: string) => `/assets/videos/${id}`;

const IMG = {
  silkA: "scarves/scarf-white.jpg",
  silkB: "scarves/scarf-white-2.jpg",
  silkC: "scarves/scarf-red.jpg",
  silkD: "scarves/scarf-red-2.jpeg",
  freebiesA: "freebies/freebies-all.jpeg",
  freebiesB: "freebies/freebies-all-2.PNG",
  freebiesC: "freebies/freebies-boarding.jpg",
  freebiesD: "freebies/freebies-boarding-2.PNG",
  freebiesE: "freebies/freebies-fanchant.jpg",
  freebiesF: "freebies/freebies-fanchant-2.PNG",
  stickerA: "scarves/scarf-red-2.jpeg",
  stickerB: "scarves/scarf-red-2.jpeg",
  stickerC: "scarves/scarf-red-2.jpeg",
  stickerD: "scarves/scarf-red-2.jpeg",
  limitedA: "scarves/scarf-red-2.jpeg",
  limitedB: "scarves/scarf-red-2.jpeg",
};

export const PRODUCTS: Product[] = [
  // ── Scarves ──────────────────────────────────────────────────────────────
{
  id: "sc-01",
  slug: "arirang-world-tour-scarf-white",
  name: "Arirang World Tour Scarf",
  subtitle: "White",
  category: "scarves",
  collection: "arirang-edition",
  price: 65000,
  images: [U(IMG.silkA), U(IMG.silkB)],
  description:
    "A collectible silk scarf inspired by the Arirang World Tour. Designed to be worn at concerts, styled every day, or kept as a timeless keepsake.",
  details: [
    "Premium Armani Silk",
    "One-sided full-color print",
    "Soft, lightweight, and smooth finish",
    "Designed for styling, collecting, and gifting",
  ],
  material: "Premium Armani Silk",
  size: "60 × 60 cm",
  weight: "42 g",
  stock: 10,
  tags: ["concert", "collectible", "gift"],
  releasedAt: "2026-07-04",
},
{
  id: "sc-02",
  slug: "arirang-world-tour-scarf-red",
  name: "Arirang World Tour Scarf",
  subtitle: "Red",
  category: "scarves",
  collection: "arirang-edition",
  price: 65000,
  images: [U(IMG.silkC), U(IMG.silkD)],
  description:
    "A collectible silk scarf celebrating the Arirang World Tour, thoughtfully designed for fans who love to wear, collect, and keep meaningful memories.",
  details: [
    "Premium Armani Silk",
    "One-sided full-color print",
    "Soft, lightweight, and smooth finish",
    "Designed for styling, collecting, and gifting",
  ],
  material: "Premium Armani Silk",
  size: "60 × 60 cm",
  weight: "42 g",
  stock: 10,
  isBestSeller: true,
  tags: ["concert", "collectible", "best seller"],
  releasedAt: "2026-07-04",
},

  // ── Freebies (Arirang Concert Edition) ───────────────────────────────────
  {
  id: "fb-01",
  slug: "all-around-package",
  name: "All Around Package",
  subtitle: "Price for 5 packs",
  category: "freebies",
  collection: "arirang-edition",
  price: 82500,
  images: [U(IMG.freebiesA), U(IMG.freebiesB)],
  description:
    "A thoughtfully curated package of fanmade collectibles inspired by the Arirang World Tour. Designed to celebrate every concert moment and made to keep long after the show.",
  details: [
    "Complete fanmade freebies set",
    "Includes a curated selection of paper collectibles",
    "Designed for collecting, gifting, and concert memories",
  ],
  material: "Mixed paper materials",
  size: "Varies by item",
  stock: 10,
  isNew: true,
  tags: ["freebies", "collectible", "gift"],
  releasedAt: "2026-07-16",
},
{
  id: "fb-02",
  slug: "boarding-package",
  name: "Boarding Package",
  subtitle: "Price for 10 packs",
  category: "freebies",
  collection: "arirang-edition",
  price: 100000,
  images: [U(IMG.freebiesC), U(IMG.freebiesD)],
  description:
    "A curated collection of fanmade paper goods inspired by the Arirang World Tour, created for fans who love to collect and keep meaningful memories.",
  details: [
    "Curated fanmade paper collection",
    "Perfect for collecting or gifting",
    "Limited release",
  ],
  material: "Mixed paper materials",
  size: "Varies by item",
  stock: 10,
  isNew: true,
  tags: ["freebies", "paper"],
  releasedAt: "2026-07-16",
},
{
  id: "fb-03",
  slug: "fanchant-package",
  name: "Fanchant Package",
  subtitle: "Price for 10 packs",
  category: "freebies",
  collection: "arirang-edition",
  price: 100000,
  images: [U(IMG.freebiesE), U(IMG.freebiesF)],
  description:
    "A compact package of fanmade collectibles inspired by the Arirang World Tour, perfect for gifting or adding to your collection.",
  details: [
    "Fanmade collectible package",
    "Compact and easy to carry",
    "Designed for concert memories",
  ],
  material: "Mixed paper materials",
  size: "Varies by item",
  stock: 10,
  isNew: true,
  tags: ["freebies", "collectible"],
  releasedAt: "2026-07-16",
},

  // ── Mirror ─────────────────────────────────────────────────────────────
{
  id: "ac-01",
  slug: "custom-folding-mirror",
  name: "Custom Folding Mirror",
  subtitle: "Personalized",
  category: "accessories",
  collection: "customizable",
  price: 59000,
  images: [U(IMG.stickerA), U(IMG.stickerB)],
  description:
    "A personalized folding mirror designed with your favorite photo, artwork, or name. Made to carry a little piece of what you love, wherever you go.",
  details: [
    "Custom photo, artwork, or name",
    "Compact folding design",
    "Perfect for everyday use or gifting",
  ],
  material: "PU Leather & Glass Mirror",
  size: "7 × 7 cm",
  stock: 80,
  isBestSeller: true,
  tags: ["mirror", "personalized", "gift"],
  releasedAt: "2026-07-16",
},

  // ── Limited ──────────────────────────────────────────────────────────────
  {
    id: "lm-01",
    slug: "moon-heir-archival-box",
    name: "Moon Heir Archival Box",
    subtitle: "Boxed edition",
    category: "limited",
    collection: "customizable",
    price: 1290000,
    images: [U(IMG.limitedA), U(IMG.limitedB)],
    description:
      "A collector's box holding the full Moon Heir chapter — a silk scarf, four photocards, an acrylic charm, and an archival print.",
    details: [
      "Numbered edition of 100",
      "Signed archival print inside the lid",
      "Not restocked",
    ],
    material: "Lined presentation box",
    size: "32 × 24 × 6 cm",
    weight: "620 g",
    stock: 3,
    isLimited: true,
    isNew: true,
    tags: ["limited", "collector"],
    releasedAt: "2025-06-01",
  },
  {
    id: "lm-02",
    slug: "amber-hour-full-set",
    name: "Amber Hour Full Set",
    subtitle: "All five objects",
    category: "limited",
    collection: "customizable",
    price: 549000,
    compareAtPrice: 620000,
    images: [U(IMG.limitedB), U(IMG.limitedA)],
    description:
      "The complete Amber Hour set: two charms, a standee, a keyring, and a printed insert.",
    material: "Cast acrylic · brass · paper",
    stock: 8,
    isLimited: true,
    tags: ["limited", "set"],
    releasedAt: "2025-04-18",
  },
];

// ── Helpers ────────────────────────────────────────────────────────────────

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function listProducts(): Product[] {
  return PRODUCTS;
}

export function getNewArrivals(limit?: number): Product[] {
  const list = [...PRODUCTS]
    .filter((p) => p.isNew)
    .sort((a, b) => (a.releasedAt < b.releasedAt ? 1 : -1));
  return limit ? list.slice(0, limit) : list;
}

export function getBestSellers(limit?: number): Product[] {
  const list = PRODUCTS.filter((p) => p.isBestSeller);
  return limit ? list.slice(0, limit) : list;
}

export function getRelated(product: Product, limit = 4): Product[] {
  return PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      (p.collection === product.collection || p.category === product.category)
  ).slice(0, limit);
}

export function priceRange(): { min: number; max: number } {
  const prices = PRODUCTS.map((p) => p.price);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}
