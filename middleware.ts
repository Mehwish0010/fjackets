// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifySession, COOKIE_NAME } from "@/lib/adminAuth"; // adjust path if needed

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Public routes (don’t need authentication)
  if (
    pathname.startsWith("/login") ||
    pathname.startsWith("/api/login") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/public") ||
    pathname === "/"
  ) {
    return NextResponse.next();
  }

  // Get the session cookie
  const session = req.cookies.get(COOKIE_NAME)?.value;

  // If no session → redirect to login
  if (!session) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Verify session
  const decoded = verifySession(session);
  if (!decoded) {
    // invalid/expired token → clear cookie + redirect
    const res = NextResponse.redirect(new URL("/login", req.url));
    res.cookies.set(COOKIE_NAME, "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      expires: new Date(0), // expire immediately
      path: "/",
    });
    return res;
  }

  // Allow request if authenticated
  return NextResponse.next();
}

// ✅ Matcher: apply middleware only to protected routes
export const config = {
  matcher: [
    "/dashboard/:path*", // protect dashboard
    "/companies/:path*", // protect company pages
    "/currencies/:path*", // protect currency pages
  ],
};


