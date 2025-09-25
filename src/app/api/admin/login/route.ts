// app/api/admin/login/route.ts
import { NextResponse } from "next/server";
import {
  createSession,
  validateAdminCredentials,
  COOKIE_NAME,
} from "@/lib/adminAuth";
import { cookies } from 'next/headers';

export async function POST(req: Request) {
  const { username, password } = await req.json();

  if (!validateAdminCredentials(username, password)) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  // Create signed session
  const sessionToken = createSession(username);

  const response = NextResponse.json({ success: true });
  (await cookies()).set(COOKIE_NAME, sessionToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8, // 8 hours
  });

  return response;
}
