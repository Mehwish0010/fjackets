import jwt from "jsonwebtoken";

export const COOKIE_NAME = "admin_session";
const SECRET = process.env.ADMIN_SECRET || "supersecret"; // must be set in .env

// Simple validation (replace with DB later if needed)
export function validateAdminCredentials(username: string, password: string) {
  return (
    username === process.env.ADMIN_USERNAME &&
    password === process.env.ADMIN_PASSWORD
  );
}

// Create signed session
export function createSession(username: string) {
  return jwt.sign({ username }, SECRET, { expiresIn: "8h" });
}

// Verify session
export function verifySession(token: string) {
  try {
    return jwt.verify(token, SECRET);
  } catch {
    return null;
  }
}

// Auth middleware for API routes
import { headers } from 'next/headers';
import { NextResponse } from 'next/server';

export async function auth() {
  const cookieStore = await headers();
  const tokenCookie = cookieStore.get(COOKIE_NAME);

  if (!tokenCookie) {
    return null;
  }

  const token = tokenCookie;
  const session = verifySession(token);

  if (!session) {
    return null;
  }

  return session;
}

// ✅ Clear token (for logout)
export function clearToken() {
  return {
    name: COOKIE_NAME,
    value: "",
    options: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      expires: new Date(0), // expired immediately
      path: "/",
    },
  };
}
