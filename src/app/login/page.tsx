"use client";
import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Mail, Lock, Loader2 } from "lucide-react";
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
  email: z.string().email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});
type FormValues = z.infer<typeof schema>;

export default function LoginPage() {
  return (
    <React.Suspense fallback={null}>
      <LoginInner />
    </React.Suspense>
  );
}

function LoginInner() {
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
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: FormValues) => {
    try {
      const res = await authApi.login(values.email, values.password);
      setSession(res.token, {
        id: res.user.id,
        full_name: res.user.full_name,
        email: res.user.email,
        phone: res.user.phone,
        role: res.user.role,
        is_active: res.user.is_active,
      });
      await Promise.all([refreshCart(), refreshWishlist()]);
      toast({ title: "Welcome back", variant: "success" });
      router.push(next);
    } catch (err) {
      if (err instanceof ApiError) {
        for (const f of err.fields) {
          if (f.field === "email" || f.field === "password") {
            setError(f.field as keyof FormValues, { message: f.message });
          }
        }
        if (!err.fields.length) {
          setError("root", { message: err.message });
        }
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
          src="https://images.unsplash.com/photo-1615529162924-f8605388461d?auto=format&fit=crop&w=1400&q=85"
          alt=""
          fill
          sizes="50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-plum-900/30 to-plum-900/60" />
        <div className="absolute bottom-12 left-12 right-12 text-white max-w-md">
          <p className="eyebrow text-white/70 mb-4">Members</p>
          <p className="font-serif text-3xl leading-snug italic font-light">
            The keeping of customizable things is a quiet, careful practice.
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

          <p className="eyebrow mb-3">Welcome back</p>
          <h1 className="font-serif text-4xl leading-[1.05] text-ink">
            Sign in.
          </h1>
          <p className="mt-3 text-sm text-ink-muted">
            To your saved pieces, addresses, and order history.
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
            <div>
              <Label>Email</Label>
              <div className="relative">
                <Mail
                  className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted"
                  strokeWidth={1.5}
                />
                <Input
                  type="email"
                  placeholder="you@email.com"
                  className="pl-11"
                  autoComplete="email"
                  {...register("email")}
                />
              </div>
              {errors.email && (
                <p className="mt-1.5 text-xs text-error">{errors.email.message}</p>
              )}
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label className="mb-0">Password</Label>
                <Link href="#" className="text-xs text-plum hover:text-plum-700">
                  Forgot?
                </Link>
              </div>
              <div className="relative">
                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted"
                  strokeWidth={1.5}
                />
                <Input
                  type="password"
                  placeholder="••••••••"
                  className="pl-11"
                  autoComplete="current-password"
                  {...register("password")}
                />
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
                  Signing in…
                </>
              ) : (
                "Sign in"
              )}
            </Button>
          </form>

          <div className="mt-8 flex items-center gap-4">
            <div className="h-px bg-line flex-1" />
            <span className="text-xs uppercase tracking-[0.16em] text-ink-muted">Or</span>
            <div className="h-px bg-line flex-1" />
          </div>

          <Button variant="secondary" size="lg" className="w-full mt-6" disabled>
            Continue with Google · Coming soon
          </Button>

          <p className="mt-10 text-sm text-ink-muted text-center">
            New here?{" "}
            <Link href="/register" className="text-plum hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
