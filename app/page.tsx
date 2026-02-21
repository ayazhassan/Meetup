import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl p-8">
      <h1 className="text-4xl font-semibold">Meetup Scheduler</h1>
      <p className="mt-4 max-w-2xl text-slate-600">
        Modern appointment scheduling for individual and group meetings with calendar + conferencing integrations.
      </p>
      <div className="mt-8 flex gap-4">
        <Link className="rounded-md bg-slate-900 px-4 py-2 text-white" href="/dashboard/integrations">
          Member Dashboard
        </Link>
        <Link className="rounded-md border border-slate-300 px-4 py-2" href="/book/demo/intro-30">
          Try Guest Booking
        </Link>
      </div>
    </main>
  );
}
