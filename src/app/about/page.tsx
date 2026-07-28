import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { SafeImage } from "@/components/common/SafeImage";
import { FULFILLMENT } from "@/lib/data/fulfillment";

export const metadata: Metadata = {
  title: "Purplora Studio — About",
  description:
    "Purplora Studio — a small house of thoughtfully made objects, released in careful chapters.",
};

export default function AboutPage() {
  return (
    <>
      <div className="container-boutique py-12 md:py-16">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Purplora.studio" }]}
          className="mb-8"
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <p className="eyebrow mb-4">About Purplora</p>
            <h1 className="font-serif text-5xl md:text-5xl leading-[1.05] text-ink">
              Some memories fade. 
              <br />
              <em className="italic font-light">Others deserve to be carried.</em>
            </h1>
            <p className="mt-6 text-base md:text-lg text-ink-muted max-w-lg leading-relaxed">
              Purplora Studio was created for fans who treasure the little moments — 
              a lyric, a concert, a place, a feeling. We turn those memories into pieces 
              you can wear, collect, and keep, designed with care in every detail.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] rounded-[24px] overflow-hidden bg-plum-50">
              <SafeImage
                src="/logo.png"
                alt="A Logo"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-ink-muted">
              <Section title="Materials">
                We work in silk twill, cotton stock, cast acrylic and solid
                brass. Each material is chosen for how it holds up over years —
                not seasons.
              </Section>
              <Section title="Chapters">
                Collections are released in chapters. Once a chapter closes, it
                is archived; unsold pieces are returned to the studio, not
                discounted.
              </Section>
              <Section title="Fanmade, not affiliated">
                Purplora Studio is a fanmade boutique. We are not affiliated
                with HYBE or BIGHIT MUSIC. Lyric fragments and motifs are used
                as quiet inspiration, with respect to their authors.
              </Section>
              <Section title="Shipping & returns" anchor="shipping">
                {FULFILLMENT.aboutParagraph}
              </Section>
              <Section title="Privacy" anchor="privacy">
                We collect only what an order requires: your name, address,
                phone, and email. We never share or sell your information.
              </Section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function Section({
  title,
  children,
  anchor,
}: {
  title: string;
  children: React.ReactNode;
  anchor?: string;
}) {
  return (
    <section id={anchor}>
      <h3 className="font-serif text-2xl text-ink mb-3 scroll-mt-24">{title}</h3>
      <p>{children}</p>
    </section>
  );
}
