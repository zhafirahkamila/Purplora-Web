import Link from "next/link";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common/EmptyState";

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-160px)] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="eyebrow mb-6">404</div>
        <EmptyState
          variant="notFound"
          action={
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Button size="lg" asChild>
                <Link href="/shop">Browse the shop</Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/">Return home</Link>
              </Button>
            </div>
          }
        />
      </div>
    </div>
  );
}
