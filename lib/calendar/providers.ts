import type { Interval } from "@/lib/scheduling/slot-engine";

export async function getGoogleBusyIntervals(): Promise<Interval[]> {
  return [];
}

export async function getMicrosoftBusyIntervals(): Promise<Interval[]> {
  return [];
}

export async function createExternalCalendarEvent(provider: "GOOGLE" | "MICROSOFT", appointmentId: string) {
  return { provider, appointmentId, externalEventId: `evt_${appointmentId}` };
}
