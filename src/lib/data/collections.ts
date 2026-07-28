import type { Collection } from "@/lib/types";

export const COLLECTIONS: Collection[] = [
  {
    slug: "arirang-edition",
    name: "Arirang Edition",
    tagline: "Concert · 2026",
    cover:
      "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1600&q=80",
    description:
      "A themed drop tied to the Arirang concert stage — freebies, prints, and paper objects released once, kept as a memory of the night.",
  },
  {
    slug: "customizable",
    name: "Customizable",
    tagline: "Your way, your style",
    cover:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1600&q=80",
    description:
      "Objects that can be personalized to suit your unique taste and preferences.",
  }
];

export function getCollection(slug: string) {
  return COLLECTIONS.find((c) => c.slug === slug);
}
