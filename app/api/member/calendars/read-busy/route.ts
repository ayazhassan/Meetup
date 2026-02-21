import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";

export async function POST(req: Request) {
  const { calendarIds } = await req.json();
  const userId = "demo-user";
  await prisma.calendar.updateMany({ where: { userId }, data: { isReadBusy: false } });
  await prisma.calendar.updateMany({ where: { id: { in: calendarIds } }, data: { isReadBusy: true } });
  return NextResponse.json({ ok: true });
}
