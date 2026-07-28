import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function ProfilePage() {
  return (
    <div>
      <header className="mb-10">
        <p className="eyebrow mb-3">Your profile</p>
        <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] text-ink">
          Quiet details.
        </h1>
      </header>

      <form className="rounded-[18px] border border-line bg-white p-8 md:p-10 max-w-2xl space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <Label>First name</Label>
            <Input placeholder="Kamila" defaultValue="" />
          </div>
          <div>
            <Label>Last name</Label>
            <Input placeholder="Ranjau" defaultValue="" />
          </div>
        </div>
        <div>
          <Label>Email</Label>
          <Input type="email" placeholder="you@email.com" defaultValue="" />
        </div>
        <div>
          <Label>Phone</Label>
          <Input placeholder="+62 812 3456 7890" defaultValue="" />
        </div>
        <div className="pt-4 flex justify-end">
          <Button size="md" type="button" disabled>
            Save · Coming soon
          </Button>
        </div>
      </form>
    </div>
  );
}
