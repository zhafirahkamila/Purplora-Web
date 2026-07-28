import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { SafeImage } from "@/components/common/SafeImage";

export const metadata: Metadata = {
  title: "The Studio",
  description:
    "Purplora Studio — a small house of thoughtfully made objects, released in careful chapters.",
};

export default function AboutPage() {
  return (
    <>
      <div className="container-boutique py-12 md:py-16">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "The Studio" }]}
          className="mb-8"
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <p className="eyebrow mb-4">Our House</p>
            <h1 className="font-serif text-5xl md:text-6xl leading-[1.05] text-ink">
              A quiet house of
              <br />
              <em className="italic font-light">small, kept things.</em>
            </h1>
            <p className="mt-6 text-base md:text-lg text-ink-muted max-w-lg leading-relaxed">
              Purplora Studio began in a small apartment in Jakarta, with an
              interest in objects that carry memories quietly. We make silk
              scarves, printed paper, and cast pieces — in small numbers,
              finished by hand where we can.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] rounded-[24px] overflow-hidden bg-plum-50">
              <SafeImage
                src="https://images.unsplash.com/photo-1615529162924-f8605388461d?auto=format&fit=crop&w=1400&q=85"
                alt="An atelier detail"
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
                Orders ship from Jakarta via JNE and J&T. Standard delivery is
                2–5 business days. Returns accepted on unworn pieces within 7
                days of delivery. Limited editions are final sale.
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
