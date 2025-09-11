// app/api/admin/metrics/route.ts
import { NextResponse } from "next/server";
import { verifySession, COOKIE_NAME } from "@/lib/adminAuth";

export async function GET(req: Request) {
  const cookieHeader = req.headers.get("cookie") || "";
  const cookieMatch = cookieHeader.match(
    new RegExp(`${COOKIE_NAME}=([^;]+)`)
  );

  if (!cookieMatch) {
    return NextResponse.json({ error: "No session found" }, { status: 401 });
  }

  const token = cookieMatch[1];
  const session = verifySession(token);

  if (!session) {
    return NextResponse.json({ error: "Invalid session" }, { status: 401 });
  }

  // ✅ Example KPIs
  return NextResponse.json({
    totalUsers: 1200,
    activeCompanies: 45,
    revenue: 85000,
  });
}
