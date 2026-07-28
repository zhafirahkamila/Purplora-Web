"use client";
import { motion } from "framer-motion";
import type { Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";
import { stagger } from "@/lib/motion";
import { cn } from "@/lib/cn";

type Props = {
  products: Product[];
  columns?: 2 | 3 | 4;
  className?: string;
};

const GRIDS: Record<number, string> = {
  2: "grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8",
};

export function ProductGrid({ products, columns = 4, className }: Props) {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className={cn("grid", GRIDS[columns], className)}
    >
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} index={i} />
      ))}
    </motion.div>
  );
}
