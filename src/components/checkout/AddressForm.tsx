"use client";
import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import type { Address, AddressInput } from "@/lib/types";
import { ApiError } from "@/lib/api/client";
import { toast } from "@/components/ui/toaster";

const schema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  phone: z.string().min(8, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email").or(z.literal("")),
  line1: z.string().min(5, "Please enter your street address"),
  line2: z.string().optional(),
  district: z.string().min(2, "District is required"),
  city: z.string().min(2, "City is required"),
  province: z.string().min(2, "Province is required"),
  postalCode: z.string().min(4, "Postal code is required"),
  isDefault: z.boolean().optional(),
});

type FormValues = z.infer<typeof schema>;

// Backend field names → frontend form fields (used to surface server-side
// validation errors on the right input).
const FIELD_MAP: Record<string, keyof FormValues> = {
  receiver_name: "fullName",
  phone: "phone",
  email: "email",
  address: "line1",
  address_line2: "line2",
  district: "district",
  city: "city",
  province: "province",
  postal_code: "postalCode",
  is_default: "isDefault",
};

type Props = {
  initial?: Address;
  submitLabel?: string;
  onSubmit: (input: AddressInput) => Promise<void>;
  onCancel?: () => void;
};

export function AddressForm({
  initial,
  submitLabel = "Save address",
  onSubmit,
  onCancel,
}: Props) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: initial
      ? {
          fullName: initial.fullName,
          phone: initial.phone,
          email: initial.email,
          line1: initial.line1,
          line2: initial.line2 ?? "",
          district: initial.district ?? "",
          city: initial.city,
          province: initial.province,
          postalCode: initial.postalCode,
          isDefault: initial.isDefault,
        }
      : {
          fullName: "",
          phone: "",
          email: "",
          line1: "",
          line2: "",
          district: "",
          city: "",
          province: "",
          postalCode: "",
          isDefault: false,
        },
  });

  const submit = async (values: FormValues) => {
    const input: AddressInput = {
      fullName: values.fullName,
      phone: values.phone,
      email: values.email,
      line1: values.line1,
      line2: values.line2 || undefined,
      district: values.district,
      city: values.city,
      province: values.province,
      postalCode: values.postalCode,
      isDefault: values.isDefault,
    };
    try {
      await onSubmit(input);
    } catch (err) {
      if (err instanceof ApiError) {
        let handled = false;
        for (const f of err.fields) {
          const key = FIELD_MAP[f.field];
          if (key) {
            setError(key, { message: f.message });
            handled = true;
          }
        }
        if (!handled) toast({ title: err.message, variant: "error" });
      } else {
        toast({ title: "Couldn't save address.", variant: "error" });
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field label="Receiver name" error={errors.fullName?.message}>
          <Input placeholder="Nama lengkap" {...register("fullName")} />
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <Input
            type="email"
            placeholder="you@email.com"
            {...register("email")}
          />
        </Field>
      </div>

      <Field label="Phone number" error={errors.phone?.message}>
        <Input placeholder="+62 812 3456 7890" {...register("phone")} />
      </Field>

      <Field label="Street address" error={errors.line1?.message}>
        <Input placeholder="Jalan, nomor rumah" {...register("line1")} />
      </Field>

      <Field label="Apartment, RT/RW (optional)">
        <Input placeholder="Unit 4B, RT 05 / RW 02" {...register("line2")} />
      </Field>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field label="District" error={errors.district?.message}>
          <Input placeholder="Tebet" {...register("district")} />
        </Field>
        <Field label="City" error={errors.city?.message}>
          <Input placeholder="Jakarta Selatan" {...register("city")} />
        </Field>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field label="Province" error={errors.province?.message}>
          <Input placeholder="DKI Jakarta" {...register("province")} />
        </Field>
        <Field label="Postal code" error={errors.postalCode?.message}>
          <Input placeholder="12820" {...register("postalCode")} />
        </Field>
      </div>

      <div className="flex items-center gap-3">
        <Checkbox id="is-default" {...register("isDefault")} />
        <Label
          htmlFor="is-default"
          className="!m-0 !normal-case !tracking-normal !text-sm !text-ink !font-normal cursor-pointer"
        >
          Set as default address
        </Label>
      </div>

      <div className="pt-4 flex justify-end gap-3">
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button size="lg" type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" strokeWidth={1.5} />
              Saving…
            </>
          ) : (
            <>
              {submitLabel}
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </>
          )}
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
      {error && <p className="mt-2 text-xs text-error">{error}</p>}
    </div>
  );
}
