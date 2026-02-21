import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";

export async function POST(req: Request) {
  const { calendarId } = await req.json();
  const userId = "demo-user";
  await prisma.calendar.updateMany({ where: { userId }, data: { isPrimaryScheduling: false } });
  await prisma.calendar.update({ where: { id: calendarId }, data: { isPrimaryScheduling: true } });
  return NextResponse.json({ ok: true });
}
