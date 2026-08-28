import { NextResponse } from "next/server";
import { verifySession, COOKIE_NAME } from "@/lib/adminAuth";
import { client } from "@/sanity/lib/client";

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

  try {
    // Fetch all KPI data from Sanity
    const totalProducts = await client.fetch(`count(*[_type == "product"])`);

    const lowStockThreshold = 5;
    const lowStockProducts = await client.fetch(
      `count(*[_type == "product" && stock <= $threshold])`,
      { threshold: lowStockThreshold }
    );

    const totalOrders = await client.fetch(`count(*[_type == "order"])`);

    // Count unique customer emails
    const customerEmails = await client.fetch(
      `*[_type == "order"].customerEmail`
    );
    const uniqueEmails = new Set(customerEmails.filter(Boolean));
    const totalCustomers = uniqueEmails.size;

    // Sum total sales from paid orders
    const paidOrders = await client.fetch(
      `*[_type == "order" && paymentStatus == "paid"].totalAmount`
    );
    const totalSales = paidOrders.reduce(
      (sum: number, amount: number) => sum + (amount || 0),
      0
    );

    return NextResponse.json({
      totalProducts,
      totalOrders,
      totalCustomers,
      lowStock: lowStockProducts,
      totalSales,
    });
  } catch (error) {
    console.error("Error fetching metrics:", error);
    return NextResponse.json(
      { error: "Failed to fetch metrics" },
      { status: 500 }
    );
  }
}
