import Link from "next/link";
import Image from "next/image";
import { Mail, Lock, UserRound } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { SafeImage } from "@/components/common/SafeImage";

export default function RegisterPage() {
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
            "Kept in soft company."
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

          <form className="mt-8 space-y-5">
            <div>
              <Label>Full name</Label>
              <div className="relative">
                <UserRound
                  className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted"
                  strokeWidth={1.5}
                />
                <Input placeholder="Nama lengkap" className="pl-11" />
              </div>
            </div>
            <div>
              <Label>Email</Label>
              <div className="relative">
                <Mail
                  className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted"
                  strokeWidth={1.5}
                />
                <Input type="email" placeholder="you@email.com" className="pl-11" />
              </div>
            </div>
            <div>
              <Label>Password</Label>
              <div className="relative">
                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted"
                  strokeWidth={1.5}
                />
                <Input type="password" placeholder="At least 8 characters" className="pl-11" />
              </div>
            </div>
            <Button size="lg" className="w-full">
              Create account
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
