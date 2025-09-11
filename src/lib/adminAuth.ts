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
