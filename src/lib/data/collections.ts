import type { Collection } from "@/lib/types";

export const COLLECTIONS: Collection[] = [
  {
    slug: "signature",
    name: "The Signature",
    tagline: "Everyday keepsakes",
    cover:
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1600&q=80",
    description:
      "Our year-round essentials — quietly considered pieces that carry a memory without ever announcing it.",
  },
  {
    slug: "seoul-atelier",
    name: "Seoul Atelier",
    tagline: "Silk & serigraphy",
    cover:
      "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?auto=format&fit=crop&w=1600&q=80",
    description:
      "A limited series of hand-finished silk scarves, printed with motifs drawn from lyric fragments and stage lights.",
  },
  {
    slug: "moon-heir",
    name: "Moon Heir",
    tagline: "Chapter · 2025",
    cover:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1600&q=80",
    description:
      "A capsule study in violets and inks — released in a single edition, then archived.",
  },
  {
    slug: "muted-bloom",
    name: "Muted Bloom",
    tagline: "Paper & press",
    cover:
      "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1600&q=80",
    description:
      "Photocards, prints, and stationery objects — each finished with care and stamped by hand.",
  },
  {
    slug: "amber-hour",
    name: "Amber Hour",
    tagline: "Small objects",
    cover:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1600&q=80",
    description:
      "Acrylic charms and keyrings cast from original artwork — small, weightful, and quietly held.",
  },
];

export function getCollection(slug: string) {
  return COLLECTIONS.find((c) => c.slug === slug);
}
