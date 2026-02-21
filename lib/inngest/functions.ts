import { inngest } from "@/lib/inngest/client";
import { prisma } from "@/lib/db/prisma";
import { createExternalCalendarEvent } from "@/lib/calendar/providers";
import { createConferenceLink } from "@/lib/conferencing/providers";
import { ConferencingProvider } from "@prisma/client";

export const createExternalEvent = inngest.createFunction(
  { id: "create-external-event" },
  { event: "appointment/confirmed" },
  async ({ event }) => {
    const appointmentId = event.data.appointmentId as string;
    const appointment = await prisma.appointment.findUniqueOrThrow({ where: { id: appointmentId } });
    await createExternalCalendarEvent("GOOGLE", appointment.id);
  }
);

export const createConference = inngest.createFunction(
  { id: "create-conference-link" },
  { event: "appointment/confirmed" },
  async ({ event }) => {
    const appointmentId = event.data.appointmentId as string;
    const appointment = await prisma.appointment.findUniqueOrThrow({
      where: { id: appointmentId },
      include: { conferencing: true }
    });
    return createConferenceLink(appointment.conferencing?.provider ?? ConferencingProvider.NONE, appointment.id);
  }
);
