import { ConferencingProvider } from "@prisma/client";

export async function createConferenceLink(provider: ConferencingProvider, appointmentId: string) {
  switch (provider) {
    case ConferencingProvider.MEET:
      return { joinUrl: `https://meet.google.com/${appointmentId}` };
    case ConferencingProvider.TEAMS:
      return { joinUrl: `https://teams.microsoft.com/l/meetup-join/${appointmentId}` };
    case ConferencingProvider.ZOOM:
      return {
        joinUrl: `https://zoom.us/j/${appointmentId}`,
        hostUrl: `https://zoom.us/s/${appointmentId}`,
        externalMeetingId: appointmentId
      };
    default:
      return { joinUrl: "" };
  }
}
