"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { heroReveal, fadeUp, stagger } from "@/lib/motion";
import { SafeImage } from "@/components/common/SafeImage";

export function Hero() {
  return (
    <section className="relative -mt-16 md:-mt-20 min-h-[92vh] flex items-end overflow-hidden bg-ivory">
      {/* Backdrop image */}
      <div className="absolute inset-0">
        <SafeImage
          src="https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=2400&q=85"
          alt="A silk scarf draped softly on a plum-lit surface"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-plum-900/50 via-plum-900/25 to-plum-900/70" />
        <div className="absolute inset-0 bg-gradient-to-tr from-plum-800/50 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative container-boutique pb-24 md:pb-32 pt-32 md:pt-40 w-full">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.p
            variants={fadeUp}
            className="eyebrow text-white/80 mb-6"
          >
            Édition Limitée
          </motion.p>
          <motion.h1
            variants={heroReveal}
            className="font-serif text-white leading-[1.02] tracking-[-0.02em] text-[clamp(2.75rem,7vw,5.75rem)]"
          >
            Crafted for every
            <br />
            <span className="italic font-light text-white/90">BTS memory.</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-8 max-w-xl text-base md:text-lg text-white/80 leading-relaxed"
          >
            A quiet boutique of thoughtfully made silk, paper, and small
            objects. Kept in intention of the memories they hold.
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Button size="lg" asChild>
              <Link href="/shop">
                Shop Collection
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="ghost"
              className="text-white hover:bg-white/10 hover:text-white"
              asChild
            >
              <Link href="/about">Explore Story</Link>
            </Button>
          </motion.div>
        </motion.div>

        {/* Bottom-right micro caption */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.2 }}
          className="hidden md:block absolute right-10 bottom-24 text-right text-white/70 text-xs uppercase tracking-[0.24em]"
        >
          Édition Limitée
          <br />
          <span className="text-white/50 normal-case tracking-normal text-[13px] italic font-serif mt-1 inline-block">
            Numbered 001 — 200
          </span>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-white/60">
        <div className="h-8 w-[1px] bg-gradient-to-b from-white/70 to-transparent" />
        <span className="eyebrow text-white/70">Scroll</span>
      </div>
    </section>
  );
}
