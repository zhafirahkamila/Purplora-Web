import type { Product } from "@/lib/types";

const U = (id: string, w = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

// Curated Unsplash photo IDs used across the catalog.
const IMG = {
  silkA: "photo-1601925260368-ae2f83cf8b7f",
  silkB: "photo-1620799140408-edc6dcb6d633",
  silkC: "photo-1590874103328-eac38a683ce7",
  silkD: "photo-1490474418585-ba9bad8fd0ea",
  silkE: "photo-1615529162924-f8605388461d",
  silkF: "photo-1611085583191-a3b181a88401",
  paperA: "photo-1531123897727-8f129e1688ce",
  paperB: "photo-1611516491426-03025e6043c8",
  paperC: "photo-1616486338812-3dadae4b4ace",
  paperD: "photo-1568702846914-96b305d2aaeb",
  paperE: "photo-1585255318859-f5c15f4cffe9",
  paperF: "photo-1509266272358-7701da638078",
  stickerA: "photo-1611348586840-ea9872d33411",
  stickerB: "photo-1620428268482-cf1851a36764",
  stickerC: "photo-1591370874773-6702e8f12fd8",
  stickerD: "photo-1596178065887-1198b6148b2b",
  acrylicA: "photo-1611085583191-a3b181a88401",
  acrylicB: "photo-1602173574767-37ac01994b2a",
  acrylicC: "photo-1533228876829-65c94e7b5025",
  acrylicD: "photo-1587560699334-cc4ff634909a",
  keyA: "photo-1606760227091-3dd870d97f1d",
  keyB: "photo-1583744946564-b52ac1c389c8",
  limitedA: "photo-1524805444758-089113d48a6d",
  limitedB: "photo-1490312278390-ab64016e0aa9",
};

export const PRODUCTS: Product[] = [
  // ── Scarves ──────────────────────────────────────────────────────────────
  {
    id: "sc-01",
    slug: "moonlit-silk-scarf-plum",
    name: "Moonlit Silk Scarf",
    subtitle: "Deep Plum",
    category: "scarves",
    collection: "seoul-atelier",
    price: 489000,
    images: [U(IMG.silkA), U(IMG.silkB)],
    description:
      "A hand-hemmed silk twill scarf printed with a quiet lyric fragment along the selvage. Finished in our atelier and pressed to hold its fold.",
    details: [
      "Screen-printed on 16 momme silk twill",
      "Hand-rolled hem, 90 × 90 cm",
      "Presented in a signature dust bag",
    ],
    material: "100% silk twill",
    size: "90 × 90 cm",
    weight: "42 g",
    stock: 12,
    isNew: true,
    isBestSeller: true,
    tags: ["silk", "signature", "gift"],
    releasedAt: "2025-05-18",
  },
  {
    id: "sc-02",
    slug: "amethyst-hour-scarf",
    name: "Amethyst Hour Scarf",
    subtitle: "Ivory · Lilac",
    category: "scarves",
    collection: "seoul-atelier",
    price: 489000,
    images: [U(IMG.silkC), U(IMG.silkD)],
    description:
      "Soft ivory ground with a wash of lilac at the corners — inspired by twilight over the Han river.",
    material: "100% silk twill",
    size: "90 × 90 cm",
    weight: "42 g",
    stock: 8,
    isNew: true,
    tags: ["silk", "spring"],
    releasedAt: "2025-04-02",
  },
  {
    id: "sc-03",
    slug: "seven-verses-scarf",
    name: "Seven Verses Scarf",
    subtitle: "Ink on cream",
    category: "scarves",
    collection: "signature",
    price: 549000,
    images: [U(IMG.silkE), U(IMG.silkF)],
    description:
      "A serif calligraphy print — seven quiet lyrics repeated as a border motif. A house classic.",
    material: "100% silk twill",
    size: "90 × 90 cm",
    stock: 20,
    isBestSeller: true,
    tags: ["silk", "classic"],
    releasedAt: "2024-11-11",
  },
  {
    id: "sc-04",
    slug: "petit-carre-lavender",
    name: "Petit Carré",
    subtitle: "Lavender",
    category: "scarves",
    collection: "signature",
    price: 329000,
    images: [U(IMG.silkB), U(IMG.silkA)],
    description:
      "Our smaller silk square — tied to a bag, worn at the wrist, or folded into a jacket pocket.",
    material: "100% silk twill",
    size: "55 × 55 cm",
    stock: 15,
    tags: ["silk", "petite"],
    releasedAt: "2025-02-14",
  },
  {
    id: "sc-05",
    slug: "atelier-scarf-cream",
    name: "Atelier Scarf",
    subtitle: "Cream",
    category: "scarves",
    collection: "signature",
    price: 489000,
    images: [U(IMG.silkD), U(IMG.silkC)],
    description:
      "A gentle cream tone, printed with a house motif drawn from the door of our first studio.",
    material: "100% silk twill",
    size: "90 × 90 cm",
    stock: 10,
    tags: ["silk", "everyday"],
    releasedAt: "2024-08-30",
  },
  {
    id: "sc-06",
    slug: "moon-heir-silk-limited",
    name: "Moon Heir Silk",
    subtitle: "Ink violet · Edition of 200",
    category: "scarves",
    collection: "moon-heir",
    price: 749000,
    compareAtPrice: 849000,
    images: [U(IMG.silkA), U(IMG.silkE)],
    description:
      "The centerpiece of the Moon Heir chapter — a numbered edition of 200, signed on the label.",
    details: [
      "Numbered 1 through 200",
      "Presented in an archival sleeve",
      "Not restocked",
    ],
    material: "100% silk twill",
    size: "90 × 90 cm",
    stock: 4,
    isLimited: true,
    tags: ["silk", "limited"],
    releasedAt: "2025-06-01",
  },

  // ── Photocards ───────────────────────────────────────────────────────────
  {
    id: "pc-01",
    slug: "photocard-set-quiet-portraits",
    name: "Quiet Portraits — Photocard Set",
    subtitle: "Set of 7",
    category: "photocards",
    collection: "muted-bloom",
    price: 149000,
    images: [U(IMG.paperA), U(IMG.paperB)],
    description:
      "Seven photocards printed on soft matte stock, each finished with a serif index at the base.",
    details: [
      "Set of 7 · 5.5 × 8.5 cm",
      "Printed on 340gsm matte cotton stock",
      "Tied with a lavender ribbon",
    ],
    material: "340gsm matte cotton stock",
    size: "5.5 × 8.5 cm",
    stock: 40,
    isNew: true,
    isBestSeller: true,
    tags: ["paper", "gift"],
    releasedAt: "2025-05-10",
  },
  {
    id: "pc-02",
    slug: "photocard-set-golden-hour",
    name: "Golden Hour — Photocard Set",
    subtitle: "Set of 7",
    category: "photocards",
    collection: "muted-bloom",
    price: 149000,
    images: [U(IMG.paperC), U(IMG.paperD)],
    description:
      "Warm-toned photocards, printed with a soft grain. Sold as a set of seven.",
    material: "340gsm matte cotton stock",
    size: "5.5 × 8.5 cm",
    stock: 32,
    isNew: true,
    tags: ["paper", "warm"],
    releasedAt: "2025-04-22",
  },
  {
    id: "pc-03",
    slug: "photocard-single-ink",
    name: "Ink Portrait — Single",
    category: "photocards",
    collection: "muted-bloom",
    price: 39000,
    images: [U(IMG.paperE), U(IMG.paperF)],
    description:
      "A single photocard printed in deep ink on a cream ground.",
    material: "340gsm matte cotton stock",
    size: "5.5 × 8.5 cm",
    stock: 60,
    tags: ["paper", "single"],
    releasedAt: "2025-01-12",
  },
  {
    id: "pc-04",
    slug: "photocard-single-lilac",
    name: "Lilac Study — Single",
    category: "photocards",
    price: 39000,
    images: [U(IMG.paperB), U(IMG.paperA)],
    description: "A single photocard, softly toned, ready for a frame or a book.",
    material: "340gsm matte cotton stock",
    size: "5.5 × 8.5 cm",
    stock: 55,
    isBestSeller: true,
    tags: ["paper"],
    releasedAt: "2024-12-01",
  },
  {
    id: "pc-05",
    slug: "photocard-mini-album",
    name: "Mini Photo Album",
    subtitle: "Holds 20 cards",
    category: "photocards",
    collection: "muted-bloom",
    price: 189000,
    images: [U(IMG.paperD), U(IMG.paperC)],
    description:
      "A linen-bound mini album, cloth cover, designed to hold twenty of our photocards.",
    material: "Linen-bound board · lavender endpapers",
    size: "10 × 13 cm",
    stock: 18,
    tags: ["paper", "album"],
    releasedAt: "2025-03-05",
  },
  {
    id: "pc-06",
    slug: "postcard-set-lyric",
    name: "Lyric Postcard Set",
    subtitle: "Set of 5",
    category: "photocards",
    collection: "muted-bloom",
    price: 89000,
    images: [U(IMG.paperF), U(IMG.paperE)],
    description:
      "Five postcards, each printed with a single lyric fragment in Playfair italic.",
    material: "300gsm textured stock",
    size: "10 × 15 cm",
    stock: 28,
    tags: ["paper", "gift"],
    releasedAt: "2024-10-18",
  },

  // ── Stickers ─────────────────────────────────────────────────────────────
  {
    id: "st-01",
    slug: "sticker-sheet-signature",
    name: "Signature Sticker Sheet",
    subtitle: "12 pieces",
    category: "stickers",
    collection: "signature",
    price: 59000,
    images: [U(IMG.stickerA), U(IMG.stickerB)],
    description:
      "Twelve die-cut stickers on a single sheet — the everyday set.",
    material: "Matte vinyl",
    size: "A5 sheet",
    stock: 80,
    isBestSeller: true,
    tags: ["stationery"],
    releasedAt: "2024-09-01",
  },
  {
    id: "st-02",
    slug: "sticker-sheet-moon",
    name: "Moon Chapter Stickers",
    subtitle: "9 pieces",
    category: "stickers",
    collection: "moon-heir",
    price: 69000,
    images: [U(IMG.stickerC), U(IMG.stickerD)],
    description:
      "A quiet capsule of stickers drawn from the Moon Heir chapter.",
    material: "Matte vinyl · foil detail",
    size: "A5 sheet",
    stock: 42,
    isNew: true,
    tags: ["stationery", "foil"],
    releasedAt: "2025-06-10",
  },
  {
    id: "st-03",
    slug: "sticker-clear-set",
    name: "Clear Vinyl Set",
    subtitle: "6 pieces",
    category: "stickers",
    price: 49000,
    images: [U(IMG.stickerB), U(IMG.stickerA)],
    description:
      "Six large-format clear stickers with printed line-art motifs.",
    material: "Clear vinyl",
    size: "6 × 8 cm each",
    stock: 65,
    tags: ["stationery", "clear"],
    releasedAt: "2024-11-20",
  },
  {
    id: "st-04",
    slug: "sticker-mini-set",
    name: "Mini Sticker Set",
    subtitle: "24 pieces",
    category: "stickers",
    price: 45000,
    images: [U(IMG.stickerD), U(IMG.stickerC)],
    description:
      "Twenty-four small die-cuts — perfect for the corner of a page.",
    material: "Matte vinyl",
    size: "≤ 3 cm each",
    stock: 90,
    tags: ["stationery", "mini"],
    releasedAt: "2025-02-25",
  },

  // ── Acrylic ──────────────────────────────────────────────────────────────
  {
    id: "ac-01",
    slug: "acrylic-charm-moon",
    name: "Moon Acrylic Charm",
    category: "acrylic",
    collection: "amber-hour",
    price: 129000,
    images: [U(IMG.acrylicA), U(IMG.acrylicB)],
    description:
      "A double-sided acrylic charm cast from original artwork, finished with a lavender cord.",
    material: "Cast acrylic · brass hardware",
    size: "6 × 4 cm",
    stock: 25,
    isNew: true,
    isBestSeller: true,
    tags: ["acrylic", "gift"],
    releasedAt: "2025-05-01",
  },
  {
    id: "ac-02",
    slug: "acrylic-standee-portrait",
    name: "Portrait Acrylic Standee",
    category: "acrylic",
    collection: "signature",
    price: 189000,
    images: [U(IMG.acrylicC), U(IMG.acrylicD)],
    description:
      "A quiet acrylic standee for a desk or a shelf. Sits on a small ivory base.",
    material: "Cast acrylic · ivory base",
    size: "12 × 8 cm",
    stock: 18,
    tags: ["acrylic", "desk"],
    releasedAt: "2024-10-05",
  },
  {
    id: "ac-03",
    slug: "acrylic-charm-amber",
    name: "Amber Acrylic Charm",
    category: "acrylic",
    collection: "amber-hour",
    price: 129000,
    images: [U(IMG.acrylicB), U(IMG.acrylicA)],
    description:
      "Warm-toned acrylic charm with a printed monogram on the reverse.",
    material: "Cast acrylic",
    size: "5.5 × 4 cm",
    stock: 30,
    tags: ["acrylic"],
    releasedAt: "2024-12-14",
  },
  {
    id: "ac-04",
    slug: "acrylic-standee-mini",
    name: "Mini Standee",
    category: "acrylic",
    price: 149000,
    images: [U(IMG.acrylicD), U(IMG.acrylicC)],
    description:
      "A palm-sized acrylic piece — for a nightstand or the corner of a bookshelf.",
    material: "Cast acrylic",
    size: "8 × 6 cm",
    stock: 22,
    isNew: true,
    tags: ["acrylic", "mini"],
    releasedAt: "2025-03-30",
  },

  // ── Keyrings ─────────────────────────────────────────────────────────────
  {
    id: "kr-01",
    slug: "keyring-atelier-brass",
    name: "Atelier Brass Keyring",
    category: "keyrings",
    collection: "signature",
    price: 99000,
    images: [U(IMG.keyA), U(IMG.keyB)],
    description:
      "A small brass fob engraved with our house monogram. Heavy in the palm.",
    material: "Solid brass · leather loop",
    size: "3 × 3 cm",
    stock: 45,
    isBestSeller: true,
    tags: ["brass", "gift"],
    releasedAt: "2024-07-19",
  },
  {
    id: "kr-02",
    slug: "keyring-lavender-tassel",
    name: "Lavender Tassel Keyring",
    category: "keyrings",
    price: 89000,
    images: [U(IMG.keyB), U(IMG.keyA)],
    description:
      "A silk tassel in lavender, finished with a brass ring and a small engraved charm.",
    material: "Silk tassel · brass ring",
    size: "10 cm tassel",
    stock: 38,
    tags: ["gift", "silk"],
    releasedAt: "2025-01-24",
  },

  // ── Limited ──────────────────────────────────────────────────────────────
  {
    id: "lm-01",
    slug: "moon-heir-archival-box",
    name: "Moon Heir Archival Box",
    subtitle: "Boxed edition",
    category: "limited",
    collection: "moon-heir",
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
    collection: "amber-hour",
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
