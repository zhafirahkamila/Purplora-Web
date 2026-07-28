"use client";
import * as React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight, Copy, Check, Landmark, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useCheckoutStore } from "@/lib/stores/useCheckoutStore";
import { BCA_ACCOUNT, QRIS } from "@/lib/data/payment";
import type { PaymentMethod } from "@/lib/types";
import { cn } from "@/lib/cn";
import { toast } from "@/components/ui/toaster";

export function PaymentSelector() {
  const router = useRouter();
  const payment = useCheckoutStore((s) => s.payment);
  const setPayment = useCheckoutStore((s) => s.setPayment);
  const note = useCheckoutStore((s) => s.note);
  const setNote = useCheckoutStore((s) => s.setNote);

  const [method, setMethod] = React.useState<PaymentMethod>(payment ?? "qris");
  const [copied, setCopied] = React.useState<string | null>(null);

  const copy = async (v: string, k: string) => {
    try {
      await navigator.clipboard.writeText(v);
      setCopied(k);
      toast({ title: "Copied", description: v, variant: "success" });
      setTimeout(() => setCopied(null), 1600);
    } catch {
      toast({ title: "Copy failed", variant: "error" });
    }
  };

  const onNext = () => {
    setPayment(method);
    router.push("/checkout/review");
  };

  return (
    <div className="space-y-10">
      <RadioGroup
        value={method}
        onValueChange={(v) => setMethod(v as PaymentMethod)}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <MethodCard
          id="qris"
          active={method === "qris"}
          icon={<QrCode className="h-4 w-4" strokeWidth={1.5} />}
          title="QRIS"
          desc="Scan with any wallet or bank app"
        />
        <MethodCard
          id="bca"
          active={method === "bca"}
          icon={<Landmark className="h-4 w-4" strokeWidth={1.5} />}
          title="Bank Transfer · BCA"
          desc="Direct transfer to our account"
        />
      </RadioGroup>

      <div className="rounded-[18px] border border-line bg-white p-6 md:p-10">
        {method === "qris" ? (
          <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-8 items-center">
            <div className="relative aspect-square w-full max-w-[220px] mx-auto md:mx-0 rounded-[14px] bg-white border border-line p-3">
              <Image
                src={QRIS.imageUrl}
                alt="QRIS payment code"
                fill
                sizes="220px"
                className="object-contain p-4"
                unoptimized
              />
            </div>
            <div>
              <h3 className="font-serif text-2xl text-ink">Scan the code</h3>
              <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                {QRIS.note}
              </p>
              <p className="mt-3 text-sm text-ink-muted">
                Place your order first, then upload the payment screenshot on
                the confirmation screen.
              </p>
            </div>
          </div>
        ) : (
          <div>
            <h3 className="font-serif text-2xl text-ink">Transfer to BCA</h3>
            <p className="mt-3 text-sm text-ink-muted">
              Place your order first — you&apos;ll receive an order number to
              include in the transfer note, then upload proof on the
              confirmation screen.
            </p>
            <dl className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <BankRow
                label="Bank"
                value={BCA_ACCOUNT.bank}
                onCopy={() => copy(BCA_ACCOUNT.bank, "bank")}
                copied={copied === "bank"}
              />
              <BankRow
                label="Account number"
                value={BCA_ACCOUNT.accountNumber}
                onCopy={() =>
                  copy(BCA_ACCOUNT.accountNumber.replace(/\s/g, ""), "num")
                }
                copied={copied === "num"}
              />
              <BankRow
                label="Account name"
                value={BCA_ACCOUNT.accountName}
                onCopy={() => copy(BCA_ACCOUNT.accountName, "name")}
                copied={copied === "name"}
              />
              <BankRow
                label="Branch"
                value={BCA_ACCOUNT.branch}
                onCopy={() => copy(BCA_ACCOUNT.branch, "branch")}
                copied={copied === "branch"}
              />
            </dl>
          </div>
        )}
      </div>

      <div>
        <div className="eyebrow mb-3">Note for the atelier (optional)</div>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Anything we should know? Gift wrap, address details, etc."
          rows={3}
          className="w-full rounded-[14px] border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-muted/70 focus:outline-none focus:border-plum resize-y"
        />
      </div>

      <div className="flex justify-end">
        <Button size="lg" onClick={onNext}>
          Review your order
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
        </Button>
      </div>
    </div>
  );
}

function MethodCard({
  id,
  active,
  icon,
  title,
  desc,
}: {
  id: string;
  active: boolean;
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <label
      htmlFor={id}
      className={cn(
        "flex items-start gap-4 rounded-[18px] border p-6 cursor-pointer transition-all",
        active
          ? "border-plum bg-plum-50/40 shadow-[0_8px_24px_rgba(75,53,94,0.08)]"
          : "border-line bg-white hover:border-plum-300"
      )}
    >
      <div className="h-10 w-10 rounded-full bg-white border border-line flex items-center justify-center text-plum shrink-0">
        {icon}
      </div>
      <div className="flex-1">
        <div className="font-serif text-lg text-ink leading-tight">{title}</div>
        <div className="text-xs text-ink-muted mt-1">{desc}</div>
      </div>
      <RadioGroupItem value={id} id={id} className="mt-1.5" />
    </label>
  );
}

function BankRow({
  label,
  value,
  onCopy,
  copied,
}: {
  label: string;
  value: string;
  onCopy: () => void;
  copied: boolean;
}) {
  return (
    <div className="border border-line rounded-[12px] p-4 flex items-start justify-between gap-4">
      <div className="min-w-0">
        <div className="eyebrow mb-1">{label}</div>
        <div className="text-sm text-ink truncate">{value}</div>
      </div>
      <button
        type="button"
        onClick={onCopy}
        className="text-xs uppercase tracking-[0.16em] text-plum hover:text-plum-700 inline-flex items-center gap-1 shrink-0"
      >
        {copied ? (
          <>
            <Check className="h-3 w-3" strokeWidth={2} />
            Copied
          </>
        ) : (
          <>
            <Copy className="h-3 w-3" strokeWidth={1.5} />
            Copy
          </>
        )}
      </button>
    </div>
  );
}
