"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fadeUp, stagger } from "@/lib/motion";
import { SafeImage } from "@/components/common/SafeImage";

export function BrandStory() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container-boutique">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-6 order-2 lg:order-1"
          >
            <motion.p variants={fadeUp} className="eyebrow mb-5">
              Our House
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-serif text-4xl md:text-[52px] leading-[1.08] text-ink"
            >
              For the memories
              <br />
              that <em className="italic font-light">worth keeping.</em>
            </motion.h2>
            <motion.div
              variants={fadeUp}
              className="mt-8 space-y-5 text-[15px] leading-relaxed text-ink-muted max-w-lg"
            >
              <p>
                Purplora Studio is a home for thoughtfully designed collectibles 
                and personalized goods — silk scarves, paper goods, acrylic keepsakes, 
                and custom pieces — released in carefully curated collections and 
                produced in limited quantities whenever possible.
              </p>
              <p>
                Every release begins with a story. Some are ours to tell; 
                others become yours through personalization. 
                Each piece is created to be worn, gifted, displayed, and cherished.
              </p>
              <h2 className="eyebrow mb-5 font-bold">
              What is not sold is archived. What is chosen is meant to be kept.
            </h2>
            </motion.div>
            <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-6 items-center">
              <Button asChild variant="outline">
                <Link href="/about">
                  Read our story
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </Button>
              <div className="text-xs uppercase tracking-[0.18em] text-ink-muted">
                Est. 2026 · Jakarta - Indonesia
              </div>
            </motion.div>

            <motion.dl
              variants={fadeUp}
              className="mt-14 grid grid-cols-3 gap-6 border-t border-line pt-8"
            >
              <Stat n="6+" label="Pieces released" />
              <Stat n="03" label="Chapters archived" />
              <Stat n="100%" label="Made with intention" />
            </motion.dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 1.03 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-6 order-1 lg:order-2"
          >
            <div className="relative aspect-[4/5] rounded-[24px] overflow-hidden bg-plum-50">
              <SafeImage
                src="https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?auto=format&fit=crop&w=1400&q=85"
                alt="An atelier detail — silk folded on a plum surface"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white/85 backdrop-blur-md rounded-2xl p-5">
                <div className="eyebrow mb-2 text-plum">In the purplora.studio</div>
                <p className="text-sm text-ink italic font-serif leading-snug">
                  “A quiet object is the one you keep looking at, years later, for the same soft reason.”
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div className="font-serif text-3xl md:text-4xl text-plum">{n}</div>
      <div className="mt-1 text-xs uppercase tracking-[0.16em] text-ink-muted">
        {label}
      </div>
    </div>
  );
}
