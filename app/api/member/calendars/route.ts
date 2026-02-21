import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";

export async function GET() {
  const userId = "demo-user";
  const calendars = await prisma.calendar.findMany({ where: { userId } });
  return NextResponse.json({ calendars });
}
