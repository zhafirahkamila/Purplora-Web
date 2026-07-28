"use client";
import * as React from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { fadeUp, stagger } from "@/lib/motion";
import { toast } from "@/components/ui/toaster";

export function NewsletterBlock() {
  const [email, setEmail] = React.useState("");
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container-boutique">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-3xl mx-auto text-center"
        >
          <motion.p variants={fadeUp} className="eyebrow mb-5">
            Letters from the Atelier
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-serif text-4xl md:text-5xl leading-[1.08] text-ink"
          >
            One quiet letter,
            <br />
            <em className="italic font-light">once a month.</em>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-5 text-ink-muted max-w-lg mx-auto leading-relaxed"
          >
            Notes from the studio, chapter openings and the occasional early
            look. We keep it slow, and we never share your address.
          </motion.p>
          <motion.form
            variants={fadeUp}
            onSubmit={(e) => {
              e.preventDefault();
              if (email.trim()) {
                toast({
                  title: "Welcome to the atelier",
                  description: "We'll send our next letter to your inbox.",
                  variant: "success",
                });
                setEmail("");
              }
            }}
            className="mt-10 max-w-md mx-auto flex flex-col sm:flex-row gap-2"
          >
            <Input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 text-center sm:text-left"
              aria-label="Email address"
            />
            <Button type="submit" size="md">
              Subscribe
            </Button>
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
}
