import { Package } from "lucide-react";
import { FULFILLMENT } from "@/lib/data/fulfillment";

export function AnnouncementBar() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-8 bg-plum text-white">
      <div className="container-boutique h-full flex items-center justify-center gap-2">
        <Package
          className="h-3.5 w-3.5 shrink-0 hidden sm:block"
          strokeWidth={1.5}
        />
        <p className="text-[11px] sm:text-xs tracking-[0.08em] text-white/90 text-center truncate sm:whitespace-normal">
          {FULFILLMENT.banner}
        </p>
      </div>
    </div>
  );
}
