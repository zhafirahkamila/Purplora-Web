import { MapPin } from "lucide-react";
import { EmptyState } from "@/components/common/EmptyState";
import { Button } from "@/components/ui/button";

export default function AddressesPage() {
  return (
    <div>
      <header className="mb-10">
        <p className="eyebrow mb-3">Where we deliver</p>
        <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] text-ink">
          Saved addresses.
        </h1>
      </header>

      <EmptyState
        title="No addresses saved."
        description="Once we open account accounts, you'll be able to keep multiple delivery addresses here."
        variant="wishlist"
        action={<Button variant="secondary">Add address (coming soon)</Button>}
      />
    </div>
  );
}
