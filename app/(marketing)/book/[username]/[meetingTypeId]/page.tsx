import { Card } from "@/ui/card";
import { Button } from "@/ui/button";
import { Input } from "@/ui/input";

export default function BookingPage() {
  return (
    <main className="mx-auto max-w-4xl p-8">
      <h1 className="text-3xl font-semibold">Book your meeting</h1>
      <p className="mt-2 text-slate-600">No login required. Verify your email to confirm instantly.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <Card>
          <h2 className="font-medium">Available slots</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li className="rounded-md border p-2">Tue, 10:00 AM</li>
            <li className="rounded-md border p-2">Tue, 10:30 AM</li>
            <li className="rounded-md border p-2">Tue, 11:00 AM</li>
          </ul>
        </Card>
        <Card>
          <h2 className="font-medium">Your details</h2>
          <div className="mt-4 space-y-3">
            <Input placeholder="Name" />
            <Input placeholder="Email" type="email" />
            <Input placeholder="Notes" />
            <p className="text-xs text-slate-500">Conferencing: Google Meet (join link sent after verification)</p>
            <Button>Request verification link</Button>
          </div>
        </Card>
      </div>
    </main>
  );
}
