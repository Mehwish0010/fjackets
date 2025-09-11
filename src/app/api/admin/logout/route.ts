import { NextResponse } from "next/server";
import { clearToken } from "@/lib/adminAuth";

export async function POST() {
  const res = NextResponse.json({ success: true, message: "Logged out" });

  const cleared = clearToken();
  res.cookies.set(cleared.name, cleared.value, cleared.options);

  return res;
}
