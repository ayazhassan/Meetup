export default function ConfirmationPage({ params }: { params: { appointmentId: string } }) {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-3xl font-semibold text-emerald-700">Booking confirmed</h1>
      <p className="mt-3 text-slate-700">Appointment ID: {params.appointmentId}</p>
      <p className="mt-2 text-slate-600">Your calendar invite + conferencing join URL have been emailed.</p>
    </main>
  );
}
