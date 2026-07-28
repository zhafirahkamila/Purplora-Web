"use client";
import * as React from "react";
import { Mail, MessageCircle, MapPin, Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Input, Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toaster";

export default function ContactPage() {
  const [sent, setSent] = React.useState(false);
  return (
    <div className="container-boutique py-12 md:py-16">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        className="mb-8"
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-4">Reach the atelier</p>
          <h1 className="font-serif text-5xl md:text-6xl leading-[1.05] text-ink">
            Say <em className="italic font-light">quietly.</em>
          </h1>
          <p className="mt-5 text-ink-muted max-w-md leading-relaxed">
            We read every message and reply within a business day. For order
            questions, please include your order number.
          </p>

          <ul className="mt-10 space-y-6">
            <ContactRow
              icon={<Mail className="h-4 w-4" strokeWidth={1.5} />}
              label="Email"
              value="hello@purplora.studio"
            />
            <ContactRow
              icon={<MessageCircle className="h-4 w-4" strokeWidth={1.5} />}
              label="WhatsApp"
              value="+62 857 1196 2348"
            />
            <ContactRow
              icon={<MapPin className="h-4 w-4" strokeWidth={1.5} />}
              label="Atelier"
              value={<>Jakarta · Indonesia<br /><span className="text-xs">By appointment only</span></>}
            />
            <ContactRow
              icon={<Clock className="h-4 w-4" strokeWidth={1.5} />}
              label="Hours"
              value="Mon — Fri · 10:00 to 20:00 WIB"
            />
          </ul>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            toast({
              title: "Message received",
              description: "We'll reply within one business day.",
              variant: "success",
            });
          }}
          className="lg:col-span-7 rounded-[18px] border border-line bg-white p-8 md:p-10"
        >
          {sent ? (
            <div className="text-center py-10">
              <div className="h-14 w-14 rounded-full bg-plum-50 text-plum flex items-center justify-center mx-auto mb-6">
                <Mail className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-2xl text-ink">
                Thank you — your note is with us.
              </h3>
              <p className="mt-3 text-sm text-ink-muted max-w-sm mx-auto">
                We`ll reply to the email you provided within one business day.
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <Label>Your name</Label>
                  <Input required placeholder="Nama lengkap" />
                </div>
                <div>
                  <Label>Email</Label>
                  <Input type="email" required placeholder="you@email.com" />
                </div>
              </div>
              <div className="mt-5">
                <Label>Subject</Label>
                <Input placeholder="Order #, question, or a note" />
              </div>
              <div className="mt-5">
                <Label>Message</Label>
                <Textarea required placeholder="What can we help with?" />
              </div>
              <div className="mt-8 flex justify-end">
                <Button size="lg" type="submit">
                  Send message
                </Button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
}

function ContactRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-4">
      <div className="h-9 w-9 rounded-full bg-plum-50 text-plum flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div>
        <div className="eyebrow mb-1">{label}</div>
        <div className="text-sm text-ink">{value}</div>
      </div>
    </li>
  );
}
