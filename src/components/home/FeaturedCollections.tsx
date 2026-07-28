"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { fadeUp, stagger } from "@/lib/motion";
import { SafeImage } from "@/components/common/SafeImage";

// Editorial tiles — labels/hrefs are curated; filtering happens on /shop and
// falls back to "no matches" gracefully if the slug isn't in the DB.
const CATEGORIES = [
  {
    label: "Scarves",
    href: "/shop?categorySlug=scarves",
    image:
      "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=1200&q=80",
    caption: "Silk & serigraphy",
  },
  {
    label: "Freebies",
    href: "/shop?categorySlug=freebies",
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1200&q=80",
    caption: "Concert freebies",
  },
  {
    label: "Accessories",
    href: "/shop?categorySlug=accessories",
    image:
      "https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=1200&q=80",
    caption: "Customizable objects",
  },
  {
    label: "Limited Editions",
    href: "/shop?categorySlug=limited",
    image:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1200&q=80",
    caption: "Archived after release",
  },
];

export function FeaturedCollections() {
  return (
    <section className="py-24 md:py-32 bg-ivory">
      <div className="container-boutique">
        <SectionHeader
          eyebrow="Explore"
          title={<>Chapters in <em className="font-light italic">quiet motion.</em></>}
          intro="Each collection is drawn from a single feeling and made in small, careful runs."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {CATEGORIES.map((c) => (
            <motion.div key={c.label} variants={fadeUp}>
              <Link
                href={c.href}
                className="group block relative overflow-hidden rounded-[18px] bg-plum-50 aspect-[4/5]"
              >
                <SafeImage
                  src={c.image}
                  alt={c.label}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[700ms] ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-plum-900/70 via-plum-900/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-7 text-white">
                  <div className="eyebrow text-white/70 mb-2">
                    {c.caption}
                  </div>
                  <div className="flex items-end justify-between">
                    <h3 className="font-serif text-2xl md:text-[26px]">
                      {c.label}
                    </h3>
                    <span className="h-9 w-9 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
