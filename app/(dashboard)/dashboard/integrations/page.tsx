import { Calendar, Link2, Video } from "lucide-react";
import { Card } from "@/ui/card";
import { Button } from "@/ui/button";

const integrations = [
  { name: "Google Calendar", icon: Calendar, desc: "Sync busy/free, create events, generate Google Meet links." },
  { name: "Microsoft Outlook", icon: Calendar, desc: "Sync with Graph Calendar + Teams online meetings." },
  { name: "Zoom", icon: Video, desc: "Auto-create Zoom meetings for configured meeting types." }
];

export default function IntegrationsPage() {
  return (
    <main className="mx-auto max-w-5xl p-8">
      <h1 className="text-3xl font-semibold">Integrations</h1>
      <p className="mt-2 text-slate-600">Connect providers, select scheduling calendars, and test token health.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {integrations.map((item) => (
          <Card key={item.name}>
            <item.icon className="h-6 w-6" />
            <h2 className="mt-3 font-medium">{item.name}</h2>
            <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
            <div className="mt-4 flex gap-2">
              <Button>Connect</Button>
              <Button className="bg-white text-slate-900 border border-slate-300 hover:bg-slate-100">
                <Link2 className="mr-2 h-4 w-4" /> Test
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </main>
  );
}
