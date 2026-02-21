import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { hashVerificationToken } from "@/lib/crypto/encryption";
import { buildIcs } from "@/lib/email/ics";
import { sendEmail } from "@/lib/email/sender";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const token = url.searchParams.get("token");
  const appointmentId = url.searchParams.get("appointmentId");
  if (!token || !appointmentId) return NextResponse.json({ error: "Invalid link" }, { status: 400 });

  const appointment = await prisma.appointment.findUnique({ where: { id: appointmentId } });
  if (!appointment || appointment.verificationHash !== hashVerificationToken(token)) {
    return NextResponse.json({ error: "Invalid token" }, { status: 400 });
  }

  if (!appointment.verificationExpiry || appointment.verificationExpiry < new Date()) {
    return NextResponse.json({ error: "Expired token" }, { status: 400 });
  }

  await prisma.appointment.update({
    where: { id: appointment.id },
    data: { status: "CONFIRMED", verifiedAt: new Date(), verificationHash: null }
  });

  const ics = buildIcs({
    uid: appointment.id,
    start: appointment.startsAtUtc,
    end: appointment.endsAtUtc,
    summary: "Meeting",
    organizerEmail: "host@meetup.local",
    attendeeEmail: appointment.guestEmail
  });

  await sendEmail({
    to: appointment.guestEmail,
    subject: "Booking confirmed",
    html: "Your appointment is confirmed.",
    attachments: [{ filename: "meeting.ics", content: ics }]
  });

  return NextResponse.redirect(`${process.env.APP_URL}/book/confirmation/${appointment.id}`);
}
