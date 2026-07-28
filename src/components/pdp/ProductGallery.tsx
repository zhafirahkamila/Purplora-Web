"use client";
import * as React from "react";
import { cn } from "@/lib/cn";
import { SafeImage } from "@/components/common/SafeImage";

type Props = {
  images: string[];
  alt: string;
};

export function ProductGallery({ images, alt }: Props) {
  const [active, setActive] = React.useState(0);
  const [zoom, setZoom] = React.useState({ x: 50, y: 50, on: false });

  const src = images[active] ?? images[0];

  return (
    <div className="grid grid-cols-[64px_1fr] md:grid-cols-[80px_1fr] gap-4 md:gap-6">
      <div className="flex flex-col gap-3 no-scrollbar overflow-y-auto max-h-[560px]">
        {images.map((img, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActive(i)}
            className={cn(
              "relative aspect-square rounded-[12px] overflow-hidden bg-plum-50 transition-all",
              active === i
                ? "ring-2 ring-plum ring-offset-2"
                : "opacity-70 hover:opacity-100"
            )}
            aria-label={`View image ${i + 1}`}
          >
            <SafeImage
              src={img}
              alt=""
              fill
              sizes="80px"
              className="object-cover"
            />
          </button>
        ))}
      </div>

      <div
        className="relative aspect-[4/5] rounded-[24px] overflow-hidden bg-plum-50 cursor-zoom-in"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          setZoom({ x, y, on: true });
        }}
        onMouseLeave={() => setZoom({ x: 50, y: 50, on: false })}
      >
        <SafeImage
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 45vw, 100vw"
          priority
          className={cn(
            "object-cover transition-transform duration-500 ease-out",
            zoom.on && "scale-[1.5]"
          )}
          style={
            zoom.on
              ? { transformOrigin: `${zoom.x}% ${zoom.y}%` }
              : undefined
          }
        />
      </div>
    </div>
  );
}
