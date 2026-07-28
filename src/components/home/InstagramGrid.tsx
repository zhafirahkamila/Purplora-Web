"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { SectionHeader } from "@/components/common/SectionHeader";
import { fadeUp, stagger } from "@/lib/motion";
import { SafeImage } from "@/components/common/SafeImage";

const POSTS = [
  "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80",
];

export function InstagramGrid() {
  return (
    <section className="py-24 md:py-32 bg-ivory">
      <div className="container-boutique">
        <SectionHeader
          eyebrow="@purplora.studio"
          title={<>Kept in <em className="font-light italic">soft company.</em></>}
          intro="Fragments from the atelier and the pieces our readers live with."
          align="center"
        />
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4"
        >
          {POSTS.map((src, i) => (
            <motion.a
              key={i}
              variants={fadeUp}
              href="https://instagram.com/purplora.studio"
              target="_blank"
              rel="noopener noreferrer"
              className="relative aspect-square rounded-[14px] overflow-hidden bg-plum-50 group"
            >
              <SafeImage
                src={src}
                alt={`Instagram post ${i + 1}`}
                fill
                sizes="(min-width: 1024px) 16vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-plum-900/0 group-hover:bg-plum-900/25 transition-colors" />
            </motion.a>
          ))}
        </motion.div>
        <div className="mt-10 text-center">
          <Link
            href="https://instagram.com/purplora.studio"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs uppercase tracking-[0.24em] text-plum hover:text-plum-700 transition-colors"
          >
            Follow the studio →
          </Link>
        </div>
      </div>
    </section>
  );
}
