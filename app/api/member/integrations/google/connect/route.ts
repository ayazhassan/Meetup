import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ ok: true, provider: "GOOGLE", next: "/api/auth/signin/google" });
}
