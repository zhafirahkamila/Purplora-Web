"use client";
import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/lib/stores/useAuthStore";
import * as authApi from "@/lib/api/auth";
import { ApiError } from "@/lib/api/client";
import { toast } from "@/components/ui/toaster";

const profileSchema = z.object({
  full_name: z.string().min(2, "Enter your full name"),
  phone: z.string().optional().or(z.literal("")),
});
type ProfileValues = z.infer<typeof profileSchema>;

const passwordSchema = z
  .object({
    current_password: z.string().min(1, "Current password is required"),
    new_password: z.string().min(6, "At least 6 characters"),
    confirm: z.string(),
  })
  .refine((v) => v.new_password === v.confirm, {
    message: "Passwords don't match",
    path: ["confirm"],
  });
type PasswordValues = z.infer<typeof passwordSchema>;

export default function ProfilePage() {
  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);

  const profileForm = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      full_name: user?.full_name ?? "",
      phone: user?.phone ?? "",
    },
    values: {
      full_name: user?.full_name ?? "",
      phone: user?.phone ?? "",
    },
  });

  const passwordForm = useForm<PasswordValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { current_password: "", new_password: "", confirm: "" },
  });

  const saveProfile = async (values: ProfileValues) => {
    try {
      const updated = await authApi.updateProfile({
        full_name: values.full_name,
        phone: values.phone || undefined,
      });
      setUser({
        id: updated.id,
        full_name: updated.full_name,
        email: updated.email,
        phone: updated.phone,
        role: updated.role,
        is_active: updated.is_active,
      });
      toast({ title: "Profile updated", variant: "success" });
    } catch (err) {
      if (err instanceof ApiError) {
        for (const f of err.fields) {
          if (f.field === "full_name" || f.field === "phone") {
            profileForm.setError(f.field as keyof ProfileValues, {
              message: f.message,
            });
          }
        }
        if (!err.fields.length) toast({ title: err.message, variant: "error" });
      } else {
        toast({ title: "Couldn't save profile.", variant: "error" });
      }
    }
  };

  const savePassword = async (values: PasswordValues) => {
    try {
      await authApi.changePassword({
        current_password: values.current_password,
        new_password: values.new_password,
      });
      passwordForm.reset();
      toast({ title: "Password changed", variant: "success" });
    } catch (err) {
      if (err instanceof ApiError) {
        for (const f of err.fields) {
          if (f.field === "current_password" || f.field === "new_password") {
            passwordForm.setError(f.field as keyof PasswordValues, {
              message: f.message,
            });
          }
        }
        if (!err.fields.length) toast({ title: err.message, variant: "error" });
      } else {
        toast({ title: "Couldn't change password.", variant: "error" });
      }
    }
  };

  return (
    <div>
      <header className="mb-10">
        <p className="eyebrow mb-3">Your profile</p>
        <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] text-ink">
          Quiet details.
        </h1>
      </header>

      <form
        onSubmit={profileForm.handleSubmit(saveProfile)}
        className="rounded-[18px] border border-line bg-white p-8 md:p-10 max-w-2xl space-y-5"
        noValidate
      >
        <div>
          <Label>Full name</Label>
          <Input placeholder="Park Jimin" {...profileForm.register("full_name")} />
          {profileForm.formState.errors.full_name && (
            <p className="mt-1.5 text-xs text-error">
              {profileForm.formState.errors.full_name.message}
            </p>
          )}
        </div>
        <div>
          <Label>Email</Label>
          <Input type="email" value={user?.email ?? ""} disabled readOnly />
          <p className="mt-1.5 text-xs text-ink-muted">
            Email cannot be changed here.
          </p>
        </div>
        <div>
          <Label>Phone</Label>
          <Input placeholder="+62 812 xxxx xxxx" {...profileForm.register("phone")} />
          {profileForm.formState.errors.phone && (
            <p className="mt-1.5 text-xs text-error">
              {profileForm.formState.errors.phone.message}
            </p>
          )}
        </div>
        <div className="pt-4 flex justify-end">
          <Button
            size="md"
            type="submit"
            disabled={profileForm.formState.isSubmitting}
          >
            {profileForm.formState.isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" strokeWidth={1.5} />
                Saving…
              </>
            ) : (
              "Save"
            )}
          </Button>
        </div>
      </form>

      <form
        onSubmit={passwordForm.handleSubmit(savePassword)}
        className="mt-8 rounded-[18px] border border-line bg-white p-8 md:p-10 max-w-2xl space-y-5"
        noValidate
      >
        <div>
          <p className="eyebrow mb-1">Change password</p>
          <h2 className="font-serif text-2xl text-ink">Rotate quietly.</h2>
        </div>
        <div>
          <Label>Current password</Label>
          <Input
            type="password"
            autoComplete="current-password"
            {...passwordForm.register("current_password")}
          />
          {passwordForm.formState.errors.current_password && (
            <p className="mt-1.5 text-xs text-error">
              {passwordForm.formState.errors.current_password.message}
            </p>
          )}
        </div>
        <div>
          <Label>New password</Label>
          <Input
            type="password"
            autoComplete="new-password"
            {...passwordForm.register("new_password")}
          />
          {passwordForm.formState.errors.new_password && (
            <p className="mt-1.5 text-xs text-error">
              {passwordForm.formState.errors.new_password.message}
            </p>
          )}
        </div>
        <div>
          <Label>Confirm new password</Label>
          <Input
            type="password"
            autoComplete="new-password"
            {...passwordForm.register("confirm")}
          />
          {passwordForm.formState.errors.confirm && (
            <p className="mt-1.5 text-xs text-error">
              {passwordForm.formState.errors.confirm.message}
            </p>
          )}
        </div>
        <div className="pt-4 flex justify-end">
          <Button
            size="md"
            type="submit"
            variant="secondary"
            disabled={passwordForm.formState.isSubmitting}
          >
            {passwordForm.formState.isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" strokeWidth={1.5} />
                Saving…
              </>
            ) : (
              "Change password"
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
