// app/api/admin/metrics/route.ts
import { NextResponse } from "next/server";
import { verifySession, COOKIE_NAME } from "@/lib/adminAuth";
import { client } from "@/sanity/lib/client"; // Import Sanity client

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

  // Fetch actual KPI data from Sanity
  const totalProducts = await client.fetch(`count(*[_type == "product"])`);
  const lowStockThreshold = 5;
  const lowStockProducts = await client.fetch(`count(*[_type == "product" && stock <= $threshold])`, { threshold: lowStockThreshold });

  // Placeholder data for other KPIs until implemented
  const totalOrders = 0;
  const totalCustomers = 0;
  const totalSales = 0;

  return NextResponse.json({
    totalProducts,
    totalOrders,
    totalCustomers,
    lowStock: lowStockProducts,
    totalSales,
  });
}
