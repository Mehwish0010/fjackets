// app/api/admin/login/route.ts
import { NextResponse } from "next/server";
import {
  createSession,
  validateAdminCredentials,
  COOKIE_NAME,
} from "@/lib/adminAuth";

export async function POST(req: Request) {
  const { username, password } = await req.json();

  if (!validateAdminCredentials(username, password)) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  // Create signed session
  const session = createSession(username);

  const res = NextResponse.json({ success: true });
  res.cookies.set(COOKIE_NAME, session, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8, // 8 hours
  });

  return res;
}
