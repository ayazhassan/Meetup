import { NextResponse } from "next/server";
import { z } from "zod";
import crypto from "crypto";
import { prisma } from "@/lib/db/prisma";
import { hashVerificationToken } from "@/lib/crypto/encryption";
import { sendEmail } from "@/lib/email/sender";
import { rateLimit } from "@/lib/auth/rate-limit";

const schema = z.object({
  meetingTypeId: z.string(),
  hostUserId: z.string(),
  guestName: z.string().min(2),
  guestEmail: z.string().email(),
  startsAtUtc: z.string().datetime(),
  endsAtUtc: z.string().datetime(),
  timezone: z.string(),
  guestNotes: z.string().optional()
});

export async function POST(req: Request) {
  const data = schema.parse(await req.json());
  if (!rateLimit(`booking:${data.guestEmail}`, 5, 15 * 60_000)) {
    return NextResponse.json({ error: "Too many attempts" }, { status: 429 });
  }
  const token = crypto.randomBytes(24).toString("hex");
  const verificationHash = hashVerificationToken(token);
  const appointment = await prisma.appointment.create({
    data: {
      meetingTypeId: data.meetingTypeId,
      hostUserId: data.hostUserId,
      guestName: data.guestName,
      guestEmail: data.guestEmail,
      guestNotes: data.guestNotes,
      startsAtUtc: new Date(data.startsAtUtc),
      endsAtUtc: new Date(data.endsAtUtc),
      timezone: data.timezone,
      verificationHash,
      verificationExpiry: new Date(Date.now() + 1000 * 60 * 30)
    }
  });

  await sendEmail({
    to: data.guestEmail,
    subject: "Verify your booking",
    html: `Click to verify: ${process.env.APP_URL}/api/guest/verify?token=${token}&appointmentId=${appointment.id}`
  });

  return NextResponse.json({ status: "PENDING_VERIFICATION", appointmentId: appointment.id });
}
