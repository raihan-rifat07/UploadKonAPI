import { NextResponse } from "next/server";
export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json({ ok: true, service: "uploadkon-api", provider: "https://uploadkon.ir", timestamp: new Date().toISOString() });
}
