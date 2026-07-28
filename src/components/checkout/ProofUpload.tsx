"use client";
import * as React from "react";
import { UploadCloud, X, Image as ImageIcon, Check, Loader2 } from "lucide-react";
import * as paymentsApi from "@/lib/api/payments";
import type { PaymentMethod } from "@/lib/types";
import { toast } from "@/components/ui/toaster";
import { ApiError } from "@/lib/api/client";
import { cn } from "@/lib/cn";

type Props = {
  orderId: number;
  paymentMethod?: PaymentMethod;
  onUploaded?: () => void;
};

export function ProofUpload({ orderId, paymentMethod, onUploaded }: Props) {
  const [dragging, setDragging] = React.useState(false);
  const [preview, setPreview] = React.useState<string | null>(null);
  const [fileName, setFileName] = React.useState<string | null>(null);
  const [uploading, setUploading] = React.useState(false);
  const [uploaded, setUploaded] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const revokePreview = () => {
    if (preview) URL.revokeObjectURL(preview);
  };

  React.useEffect(() => {
    return () => {
      revokePreview();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const clear = () => {
    setFileName(null);
    setUploaded(false);
    revokePreview();
    setPreview(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  const handleFile = async (file: File | null) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast({ title: "Please choose an image file.", variant: "error" });
      return;
    }
    revokePreview();
    setPreview(URL.createObjectURL(file));
    setFileName(file.name);
    setUploaded(false);

    setUploading(true);
    try {
      await paymentsApi.uploadProof(orderId, file, paymentMethod);
      setUploaded(true);
      toast({
        title: "Proof uploaded",
        description: "We'll verify your payment within 1 × 24 hours.",
        variant: "success",
      });
      onUploaded?.();
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Upload failed.";
      toast({ title: message, variant: "error" });
      clear();
    } finally {
      setUploading(false);
    }
  };

  if (fileName && preview) {
    return (
      <div className="rounded-[18px] border border-line bg-white p-5 flex items-center gap-4">
        <div className="relative h-20 w-20 rounded-[10px] overflow-hidden bg-plum-50 shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={preview}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm text-ink truncate">{fileName}</div>
          <div
            className={cn(
              "text-xs mt-1 inline-flex items-center gap-1.5",
              uploading
                ? "text-ink-muted"
                : uploaded
                ? "text-success"
                : "text-ink-muted"
            )}
          >
            {uploading ? (
              <>
                <Loader2 className="h-3 w-3 animate-spin" strokeWidth={1.5} />
                Uploading…
              </>
            ) : uploaded ? (
              <>
                <Check className="h-3 w-3" strokeWidth={2} />
                Sent to atelier
              </>
            ) : (
              "Attached"
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={clear}
          disabled={uploading}
          className="text-ink-muted hover:text-error p-1.5 disabled:opacity-50"
          aria-label="Remove"
        >
          <X className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>
    );
  }

  return (
    <label
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        const file = e.dataTransfer.files[0];
        void handleFile(file);
      }}
      className={cn(
        "relative flex flex-col items-center justify-center rounded-[18px] border-2 border-dashed p-10 cursor-pointer transition-all text-center",
        dragging
          ? "border-plum bg-plum-50"
          : "border-line bg-white hover:border-plum-300 hover:bg-plum-50/30"
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={(e) => void handleFile(e.target.files?.[0] ?? null)}
        className="sr-only"
      />
      <div className="h-12 w-12 rounded-full bg-plum-50 text-plum flex items-center justify-center mb-4">
        <UploadCloud className="h-5 w-5" strokeWidth={1.5} />
      </div>
      <div className="font-serif text-lg text-ink">Drop your screenshot here</div>
      <p className="mt-1 text-sm text-ink-muted">
        or click to select — PNG, JPG, HEIC up to 5MB
      </p>
      <div className="mt-4 inline-flex items-center gap-2 text-xs text-plum uppercase tracking-[0.16em]">
        <ImageIcon className="h-3 w-3" strokeWidth={1.5} />
        Choose file
      </div>
    </label>
  );
}
