"use client";
import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Mail, Lock, UserRound, Phone, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { SafeImage } from "@/components/common/SafeImage";
import { toast } from "@/components/ui/toaster";
import * as authApi from "@/lib/api/auth";
import { ApiError } from "@/lib/api/client";
import { useAuthStore } from "@/lib/stores/useAuthStore";
import { useCartStore } from "@/lib/stores/useCartStore";
import { useWishlistStore } from "@/lib/stores/useWishlistStore";

const schema = z.object({
  full_name: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().optional().or(z.literal("")),
  password: z.string().min(6, "At least 6 characters"),
});
type FormValues = z.infer<typeof schema>;

export default function RegisterPage() {
  return (
    <React.Suspense fallback={null}>
      <RegisterInner />
    </React.Suspense>
  );
}

function RegisterInner() {
  const router = useRouter();
  const search = useSearchParams();
  const next = search.get("next") || "/account";
  const setSession = useAuthStore((s) => s.setSession);
  const refreshCart = useCartStore((s) => s.refresh);
  const refreshWishlist = useWishlistStore((s) => s.refresh);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { full_name: "", email: "", phone: "", password: "" },
  });

  const onSubmit = async (values: FormValues) => {
    try {
      const res = await authApi.register({
        full_name: values.full_name,
        email: values.email,
        password: values.password,
        phone: values.phone || undefined,
      });
      const me = await authApi.me().catch(() => null);
      setSession(res.token, {
        id: res.id,
        full_name: res.full_name,
        email: res.email,
        phone: me?.phone ?? values.phone ?? null,
        role: me?.role ?? "customer",
        is_active: me?.is_active ?? true,
      });
      await Promise.all([refreshCart(), refreshWishlist()]);
      toast({ title: "Welcome to Purplora", variant: "success" });
      router.push(next);
    } catch (err) {
      if (err instanceof ApiError) {
        for (const f of err.fields) {
          if (["full_name", "email", "phone", "password"].includes(f.field)) {
            setError(f.field as keyof FormValues, { message: f.message });
          }
        }
        if (!err.fields.length) setError("root", { message: err.message });
        toast({ title: err.message, variant: "error" });
      } else {
        toast({ title: "Something went wrong", variant: "error" });
      }
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] bg-white">
      <div className="hidden lg:block relative">
        <SafeImage
          src="https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?auto=format&fit=crop&w=1400&q=85"
          alt=""
          fill
          sizes="50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-plum-900/30 to-plum-900/60" />
        <div className="absolute bottom-12 left-12 right-12 text-white max-w-md">
          <p className="eyebrow text-white/70 mb-4">Join the atelier</p>
          <p className="font-serif text-3xl leading-snug italic font-light">
            Kept in soft company.
          </p>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center px-6 py-12 md:px-16">
        <div className="w-full max-w-sm">
          <Link href="/" className="inline-flex items-center gap-3 mb-10">
            <div className="relative h-8 w-8">
              <Image src="/logo.png" alt="" fill sizes="32px" className="object-contain" />
            </div>
            <span className="font-serif text-lg text-ink">Purplora <em className="italic font-light opacity-70">Studio</em></span>
          </Link>

          <p className="eyebrow mb-3">Welcome in</p>
          <h1 className="font-serif text-4xl leading-[1.05] text-ink">
            Create an account.
          </h1>
          <p className="mt-3 text-sm text-ink-muted">
            Save addresses, keep pieces on your wishlist, and follow your
            orders quietly.
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
            <div>
              <Label>Full name</Label>
              <div className="relative">
                <UserRound
                  className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted"
                  strokeWidth={1.5}
                />
                <Input placeholder="Nama lengkap" className="pl-11" autoComplete="name" {...register("full_name")} />
              </div>
              {errors.full_name && (
                <p className="mt-1.5 text-xs text-error">{errors.full_name.message}</p>
              )}
            </div>
            <div>
              <Label>Email</Label>
              <div className="relative">
                <Mail
                  className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted"
                  strokeWidth={1.5}
                />
                <Input type="email" placeholder="you@email.com" className="pl-11" autoComplete="email" {...register("email")} />
              </div>
              {errors.email && (
                <p className="mt-1.5 text-xs text-error">{errors.email.message}</p>
              )}
            </div>
            <div>
              <Label>Phone <span className="text-ink-muted font-normal">(optional)</span></Label>
              <div className="relative">
                <Phone
                  className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted"
                  strokeWidth={1.5}
                />
                <Input type="tel" placeholder="0812…" className="pl-11" autoComplete="tel" {...register("phone")} />
              </div>
              {errors.phone && (
                <p className="mt-1.5 text-xs text-error">{errors.phone.message}</p>
              )}
            </div>
            <div>
              <Label>Password</Label>
              <div className="relative">
                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted"
                  strokeWidth={1.5}
                />
                <Input type="password" placeholder="At least 6 characters" className="pl-11" autoComplete="new-password" {...register("password")} />
              </div>
              {errors.password && (
                <p className="mt-1.5 text-xs text-error">{errors.password.message}</p>
              )}
            </div>
            {errors.root && (
              <p className="text-xs text-error">{errors.root.message}</p>
            )}
            <Button size="lg" className="w-full" type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" strokeWidth={1.75} />
                  Creating account…
                </>
              ) : (
                "Create account"
              )}
            </Button>
          </form>

          <p className="mt-10 text-sm text-ink-muted text-center">
            Have an account?{" "}
            <Link href="/login" className="text-plum hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
