import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ ok: true, provider: "ZOOM", next: "/api/auth/signin/zoom" });
}
