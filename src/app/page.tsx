import { Suspense } from "react";
import { Hero } from "@/components/home/Hero";
import { FeaturedCollections } from "@/components/home/FeaturedCollections";
import { NewArrivals } from "@/components/home/NewArrivals";
import { BestSellers } from "@/components/home/BestSellers";
import { BrandStory } from "@/components/home/BrandStory";
import { InstagramGrid } from "@/components/home/InstagramGrid";
import { NewsletterBlock } from "@/components/home/NewsletterBlock";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCollections />
      <Suspense fallback={null}>
        <NewArrivals />
      </Suspense>
      <Suspense fallback={null}>
        <BestSellers />
      </Suspense>
      <BrandStory />
      <InstagramGrid />
      <NewsletterBlock />
    </>
  );
}
