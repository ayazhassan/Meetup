import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";

export async function GET() {
  const userId = "demo-user";
  const integrations = await prisma.integration.findMany({ where: { userId } });
  return NextResponse.json({ integrations });
}
