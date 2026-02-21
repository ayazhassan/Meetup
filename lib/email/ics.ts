import { format } from "date-fns";

export function buildIcs(params: {
  uid: string;
  start: Date;
  end: Date;
  summary: string;
  description?: string;
  location?: string;
  organizerEmail: string;
  attendeeEmail: string;
}) {
  const dt = (v: Date) => format(v, "yyyyMMdd'T'HHmmss'Z'");
  return `BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Meetup Scheduler//EN\nBEGIN:VEVENT\nUID:${params.uid}\nDTSTAMP:${dt(new Date())}\nDTSTART:${dt(params.start)}\nDTEND:${dt(params.end)}\nSUMMARY:${params.summary}\nDESCRIPTION:${params.description ?? ""}\nLOCATION:${params.location ?? ""}\nORGANIZER:MAILTO:${params.organizerEmail}\nATTENDEE:MAILTO:${params.attendeeEmail}\nEND:VEVENT\nEND:VCALENDAR`;
}
