"use client";
import * as React from "react";
import * as ToastPrimitive from "@radix-ui/react-toast";
import { X, Check, AlertCircle } from "lucide-react";
import { create } from "zustand";
import { cn } from "@/lib/cn";

type ToastVariant = "default" | "success" | "error";
type ToastPayload = {
  id: number;
  title?: string;
  description?: string;
  variant?: ToastVariant;
};

type ToastStore = {
  toasts: ToastPayload[];
  push: (t: Omit<ToastPayload, "id">) => void;
  remove: (id: number) => void;
};

const useToastStore = create<ToastStore>((set) => ({
  toasts: [],
  push: (t) =>
    set((s) => ({
      toasts: [...s.toasts, { id: Date.now() + Math.random(), ...t }],
    })),
  remove: (id) =>
    set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));

export function toast(t: Omit<ToastPayload, "id">) {
  useToastStore.getState().push(t);
}

export function Toaster() {
  const toasts = useToastStore((s) => s.toasts);
  const remove = useToastStore((s) => s.remove);

  return (
    <ToastPrimitive.Provider swipeDirection="right" duration={3500}>
      {toasts.map((t) => (
        <ToastPrimitive.Root
          key={t.id}
          onOpenChange={(open) => !open && remove(t.id)}
          className={cn(
            "grid grid-cols-[auto_1fr_auto] items-start gap-3 rounded-[14px] bg-white p-4 pr-3 shadow-[0_8px_24px_rgba(46,42,51,0.10)] border border-line data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:slide-in-from-right-full data-[state=closed]:fade-out-0 data-[swipe=end]:animate-out",
            "min-w-[300px] max-w-[380px]"
          )}
        >
          <div
            className={cn(
              "mt-0.5 rounded-full p-1.5",
              t.variant === "success" && "bg-success/10 text-success",
              t.variant === "error" && "bg-error/10 text-error",
              (!t.variant || t.variant === "default") &&
                "bg-plum-50 text-plum"
            )}
          >
            {t.variant === "error" ? (
              <AlertCircle className="h-3.5 w-3.5" strokeWidth={1.75} />
            ) : (
              <Check className="h-3.5 w-3.5" strokeWidth={1.75} />
            )}
          </div>
          <div>
            {t.title && (
              <ToastPrimitive.Title className="text-sm font-medium text-ink">
                {t.title}
              </ToastPrimitive.Title>
            )}
            {t.description && (
              <ToastPrimitive.Description className="text-xs text-ink-muted mt-0.5">
                {t.description}
              </ToastPrimitive.Description>
            )}
          </div>
          <ToastPrimitive.Close className="text-ink-muted hover:text-plum p-1">
            <X className="h-3.5 w-3.5" strokeWidth={1.5} />
          </ToastPrimitive.Close>
        </ToastPrimitive.Root>
      ))}
      <ToastPrimitive.Viewport className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 outline-none" />
    </ToastPrimitive.Provider>
  );
}
