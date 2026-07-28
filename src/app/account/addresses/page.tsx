"use client";
import * as React from "react";
import { Loader2, Plus, Star, Pencil, Trash2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common/EmptyState";
import { AddressForm } from "@/components/checkout/AddressForm";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAsync } from "@/lib/hooks/useAsync";
import * as addressesApi from "@/lib/api/addresses";
import type { Address, AddressInput } from "@/lib/types";
import { toast } from "@/components/ui/toaster";
import { ApiError } from "@/lib/api/client";

export default function AddressesPage() {
  const query = useAsync(() => addressesApi.list(), []);
  const [editing, setEditing] = React.useState<Address | null>(null);
  const [creating, setCreating] = React.useState(false);
  const [busy, setBusy] = React.useState<number | null>(null);

  const closeAll = () => {
    setCreating(false);
    setEditing(null);
  };

  const create = async (input: AddressInput) => {
    await addressesApi.create(input);
    toast({ title: "Address added", variant: "success" });
    closeAll();
    query.reload();
  };

  const update = async (id: number, input: AddressInput) => {
    await addressesApi.update(id, input);
    toast({ title: "Address updated", variant: "success" });
    closeAll();
    query.reload();
  };

  const setDefault = async (id: number) => {
    setBusy(id);
    try {
      await addressesApi.setDefault(id);
      toast({ title: "Default set", variant: "success" });
      query.reload();
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Couldn't set default.";
      toast({ title: message, variant: "error" });
    } finally {
      setBusy(null);
    }
  };

  const remove = async (id: number) => {
    if (typeof window !== "undefined" && !window.confirm("Delete this address?"))
      return;
    setBusy(id);
    try {
      await addressesApi.remove(id);
      toast({ title: "Address deleted", variant: "success" });
      query.reload();
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Couldn't delete.";
      toast({ title: message, variant: "error" });
    } finally {
      setBusy(null);
    }
  };

  const addresses = query.data ?? [];

  return (
    <div>
      <header className="mb-10 flex items-end justify-between gap-4 flex-wrap">
        <div>
          <p className="eyebrow mb-3">Where we deliver</p>
          <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] text-ink">
            Saved addresses.
          </h1>
        </div>
        <Button onClick={() => setCreating(true)}>
          <Plus className="h-4 w-4" strokeWidth={1.5} />
          Add address
        </Button>
      </header>

      {query.loading && !query.data ? (
        <div className="flex items-center justify-center py-16 text-ink-muted text-sm">
          <Loader2 className="h-4 w-4 mr-2 animate-spin" strokeWidth={1.5} />
          Loading addresses…
        </div>
      ) : query.error ? (
        <div className="py-16 text-center">
          <p className="text-sm text-error mb-4">{query.error}</p>
          <Button variant="secondary" onClick={query.reload}>
            Try again
          </Button>
        </div>
      ) : addresses.length === 0 ? (
        <EmptyState
          title="No addresses saved."
          description="Add an address so checkout is quicker next time."
          variant="wishlist"
          action={<Button onClick={() => setCreating(true)}>Add your first address</Button>}
        />
      ) : (
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {addresses.map((a) => {
            const isBusy = busy === a.id;
            return (
              <li
                key={a.id}
                className="rounded-[18px] border border-line bg-white p-6 flex flex-col"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="font-medium text-ink">{a.fullName}</div>
                  {a.isDefault && (
                    <span className="inline-flex items-center gap-1 text-xs text-plum uppercase tracking-[0.16em]">
                      <Check className="h-3 w-3" strokeWidth={2} />
                      Default
                    </span>
                  )}
                </div>
                <div className="mt-3 text-sm text-ink-muted leading-relaxed">
                  <div>{a.line1}</div>
                  {a.line2 && <div>{a.line2}</div>}
                  <div>
                    {a.district ? `${a.district}, ` : ""}
                    {a.city}, {a.province} {a.postalCode}
                  </div>
                  <div className="mt-1">{a.phone}</div>
                  {a.email && <div>{a.email}</div>}
                </div>
                <div className="mt-6 pt-4 border-t border-line flex items-center justify-end gap-2">
                  {!a.isDefault && (
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setDefault(a.id)}
                      disabled={isBusy}
                    >
                      <Star className="h-3.5 w-3.5" strokeWidth={1.5} />
                      Default
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setEditing(a)}
                    disabled={isBusy}
                  >
                    <Pencil className="h-3.5 w-3.5" strokeWidth={1.5} />
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => remove(a.id)}
                    disabled={isBusy}
                  >
                    <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                    Delete
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <Dialog
        open={creating || editing !== null}
        onOpenChange={(o) => {
          if (!o) closeAll();
        }}
      >
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogTitle className="mb-6">
            {editing ? "Edit address" : "Add address"}
          </DialogTitle>
          <div>

            <AddressForm
              initial={editing ?? undefined}
              submitLabel={editing ? "Save changes" : "Add address"}
              onSubmit={(input) =>
                editing ? update(editing.id, input) : create(input)
              }
              onCancel={closeAll}
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
