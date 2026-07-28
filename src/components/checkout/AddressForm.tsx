"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCheckoutStore } from "@/lib/stores/useCheckoutStore";
import type { Address } from "@/lib/types";

const schema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  phone: z.string().min(8, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email"),
  line1: z.string().min(5, "Please enter your street address"),
  line2: z.string().optional(),
  city: z.string().min(2, "City is required"),
  province: z.string().min(2, "Province is required"),
  postalCode: z.string().min(4, "Postal code is required"),
  notes: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export function AddressForm() {
  const router = useRouter();
  const address = useCheckoutStore((s) => s.address);
  const setAddress = useCheckoutStore((s) => s.setAddress);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: address ?? undefined,
  });

  const onSubmit = (values: FormValues) => {
    setAddress(values as Address);
    router.push("/checkout/shipping");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field
          label="Full name"
          error={errors.fullName?.message}
        >
          <Input placeholder="Nama lengkap" {...register("fullName")} />
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <Input type="email" placeholder="you@email.com" {...register("email")} />
        </Field>
      </div>

      <Field label="Phone number" error={errors.phone?.message}>
        <Input placeholder="+62 812 3456 7890" {...register("phone")} />
      </Field>

      <Field label="Street address" error={errors.line1?.message}>
        <Input
          placeholder="Jalan, nomor rumah"
          {...register("line1")}
        />
      </Field>

      <Field label="Apartment, RT/RW, or notes (optional)">
        <Input placeholder="Unit 4B, RT 05 / RW 02" {...register("line2")} />
      </Field>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Field label="City" error={errors.city?.message}>
          <Input placeholder="Jakarta" {...register("city")} />
        </Field>
        <Field label="Province" error={errors.province?.message}>
          <Input placeholder="DKI Jakarta" {...register("province")} />
        </Field>
        <Field label="Postal code" error={errors.postalCode?.message}>
          <Input placeholder="12345" {...register("postalCode")} />
        </Field>
      </div>

      <Field label="Delivery notes (optional)">
        <Textarea
          placeholder="Leave with security if we're out, please."
          {...register("notes")}
        />
      </Field>

      <div className="pt-4 flex justify-end">
        <Button size="lg" type="submit" disabled={isSubmitting}>
          Continue to shipping
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label>{label}</Label>
      {children}
      {error && (
        <p className="mt-2 text-xs text-error">{error}</p>
      )}
    </div>
  );
}
