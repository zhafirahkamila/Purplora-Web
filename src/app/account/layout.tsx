import { AccountNav } from "@/components/account/AccountNav";
import { AccountGuard } from "@/components/account/AccountGuard";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="container-boutique py-12 md:py-16">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Account" }]}
        className="mb-8"
      />
      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10 lg:gap-16">
        <AccountNav />
        <div>
          <AccountGuard>{children}</AccountGuard>
        </div>
      </div>
    </div>
  );
}
