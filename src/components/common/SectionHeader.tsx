"use client";
import * as React from "react";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import { cn } from "@/lib/cn";

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  action?: React.ReactNode;
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  intro,
  align = "left",
  action,
  className,
}: Props) {
  return (
    <div
      className={cn(
        "flex flex-col md:flex-row md:items-end gap-6 mb-12 md:mb-16",
        align === "center" && "text-center items-center md:flex-col md:items-center md:justify-center",
        className
      )}
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className={cn("flex-1", align === "center" && "max-w-2xl mx-auto")}
      >
        {eyebrow && <div className="eyebrow mb-3">{eyebrow}</div>}
        <h2 className="font-serif text-4xl md:text-5xl leading-[1.1] text-ink">
          {title}
        </h2>
        {intro && (
          <p className="mt-4 text-base md:text-[17px] text-ink-muted max-w-xl leading-relaxed">
            {intro}
          </p>
        )}
      </motion.div>
      {action && (
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="shrink-0"
        >
          {action}
        </motion.div>
      )}
    </div>
  );
}
