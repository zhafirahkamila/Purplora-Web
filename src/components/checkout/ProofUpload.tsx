"use client";
import * as React from "react";
import { UploadCloud, X, Image as ImageIcon } from "lucide-react";
import { useCheckoutStore } from "@/lib/stores/useCheckoutStore";
import { cn } from "@/lib/cn";

export function ProofUpload() {
  const [dragging, setDragging] = React.useState(false);
  const [preview, setPreview] = React.useState<string | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const setProof = useCheckoutStore((s) => s.setProof);
  const proofFileName = useCheckoutStore((s) => s.proofFileName);

  const handleFile = (file: File | null) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    setProof(file.name);
    const url = URL.createObjectURL(file);
    setPreview(url);
  };

  const clear = () => {
    setProof(null);
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  if (proofFileName && preview) {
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
          <div className="text-sm text-ink truncate">{proofFileName}</div>
          <div className="text-xs text-ink-muted mt-1">
            Attached · will be sent with your order
          </div>
        </div>
        <button
          type="button"
          onClick={clear}
          className="text-ink-muted hover:text-error p-1.5"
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
        handleFile(file);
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
        onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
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
