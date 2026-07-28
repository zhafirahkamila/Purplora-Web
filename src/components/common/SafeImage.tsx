"use client";
import * as React from "react";
import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/cn";

const FALLBACK_GRADIENTS = [
  "linear-gradient(135deg, #E8DDF3 0%, #FAF8FC 100%)",
  "linear-gradient(135deg, #F4EEFA 0%, #D2BBE6 100%)",
  "linear-gradient(135deg, #FAF8FC 0%, #EAE5F2 100%)",
  "linear-gradient(135deg, #E8DDF3 0%, #B892E6 100%)",
];

function hashKey(src: string) {
  let h = 0;
  for (let i = 0; i < src.length; i++) h = (h * 31 + src.charCodeAt(i)) | 0;
  return Math.abs(h) % FALLBACK_GRADIENTS.length;
}

type Props = Omit<ImageProps, "onError"> & {
  fallbackClassName?: string;
};

export function SafeImage({ src, alt, className, fallbackClassName, ...rest }: Props) {
  const [errored, setErrored] = React.useState(false);
  const key = typeof src === "string" ? hashKey(src) : 0;
  const missing = typeof src === "string" && !src.trim();

  if (errored || missing) {
    return (
      <div
        aria-label={alt}
        className={cn("relative overflow-hidden", className, fallbackClassName)}
        style={{ background: FALLBACK_GRADIENTS[key] }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-serif italic text-plum/40 text-2xl md:text-4xl select-none px-6 text-center">
            Purplora
          </span>
        </div>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      onError={() => setErrored(true)}
      {...rest}
    />
  );
}
