"use client"

import { useEffect, useState } from "react";
import { Package, ShoppingCart, Users, AlertTriangle, TrendingUp, BarChart3, DollarSign } from "lucide-react";

interface KPIData {
  totalProducts: number;
  totalOrders: number;
  totalCustomers: number;
  lowStock: number;
  totalSales: number;
}

interface Order {
  _id: string;
  customerName?: string;
  customerEmail?: string;
  totalAmount?: number;
  status?: string;
  _createdAt?: string;
}

export default function DashboardPage() {
  const [kpi, setKpi] = useState<KPIData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);

  useEffect(() => {
    async function fetchKpi() {
      try {
        const res = await fetch("/api/admin/metrics", {
          method: "GET",
          credentials: "include",
        });

        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData.error || "Failed to fetch KPIs");
        }

        const data = await res.json();
        setKpi(data);
      } catch (err: any) {
        setError(err.message || "Something went wrong");
      }
    }

    async function fetchOrders() {
      try {
        const res = await fetch("/api/admin/orders?limit=5", {
          method: "GET",
          credentials: "include",
        });

        if (!res.ok) {
          return;
        }

        const data = await res.json();
        setOrders(data.orders || data.data || []);
      } catch {
        // Silently fail for orders
      } finally {
        setOrdersLoading(false);
      }
    }

    fetchKpi();
    fetchOrders();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900">Dashboard Overview</h1>
            <p className="text-lg text-gray-600">
              Welcome back! Here&apos;s what&apos;s happening with your jackets store today.
            </p>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-100 p-4 text-red-700 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            <span className="font-medium">Error: {error}</span>
          </div>
        )}

        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {[
            {
              label: "Products",
              value: kpi?.totalProducts ?? "—",
              icon: Package,
              gradient: "from-blue-100 to-blue-50",
              iconColor: "text-blue-600",
            },
            {
              label: "Orders",
              value: kpi?.totalOrders ?? "—",
              icon: ShoppingCart,
              gradient: "from-green-100 to-green-50",
              iconColor: "text-green-600",
            },
            {
              label: "Customers",
              value: kpi?.totalCustomers ?? "—",
              icon: Users,
              gradient: "from-purple-100 to-purple-50",
              iconColor: "text-purple-600",
            },
            {
              label: "Low Stock",
              value: kpi?.lowStock ?? "—",
              icon: AlertTriangle,
              gradient: "from-orange-100 to-orange-50",
              iconColor: "text-orange-600",
            },
            {
              label: "Total Sales",
              value: kpi?.totalSales ? `$${kpi.totalSales.toFixed(2)}` : "—",
              icon: DollarSign,
              gradient: "from-yellow-100 to-yellow-50",
              iconColor: "text-yellow-600",
            },
          ].map((card) => {
            const IconComponent = card.icon;
            return (
              <div
                key={card.label}
                className={`group relative overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-br ${card.gradient} p-6 shadow-sm transition-all hover:shadow-lg hover:shadow-blue-500/5`}
              >
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-600">{card.label}</p>
                    <p className="text-3xl font-bold tracking-tight text-gray-900">{card.value}</p>
                  </div>
                  <div className={`rounded-xl bg-white/80 p-3 ${card.iconColor}`}>
                    <IconComponent className="h-6 w-6" />
                  </div>
                </div>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-blue-500/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            );
          })}
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="group rounded-2xl border border-gray-200 bg-white/50 p-8 shadow-sm transition-all hover:shadow-lg hover:shadow-blue-500/5">
            <div className="flex items-center gap-3 mb-6">
              <div className="rounded-xl bg-blue-100 p-3">
                <TrendingUp className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Sales Analytics</h2>
                <p className="text-sm text-gray-600">Last 30 days performance</p>
              </div>
            </div>
            <div className="flex items-center justify-center h-32 rounded-xl bg-gray-50/50 border border-dashed border-gray-300">
              <div className="text-center space-y-2">
                <BarChart3 className="h-8 w-8 text-gray-600 mx-auto" />
                <p className="text-sm text-gray-600">Chart coming soon!</p>
              </div>
            </div>
          </div>

          <div className="group rounded-2xl border border-gray-200 bg-white/50 p-8 shadow-sm transition-all hover:shadow-lg hover:shadow-blue-500/5">
            <div className="flex items-center gap-3 mb-6">
              <div className="rounded-xl bg-green-100 p-3">
                <ShoppingCart className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Recent Orders</h2>
                <p className="text-sm text-gray-600">Latest 5 orders</p>
              </div>
            </div>
            {ordersLoading ? (
              <div className="flex items-center justify-center h-32 rounded-xl bg-gray-50/50 border border-dashed border-gray-300">
                <p className="text-sm text-gray-600">Loading orders...</p>
              </div>
            ) : orders.length === 0 ? (
              <div className="flex items-center justify-center h-32 rounded-xl bg-gray-50/50 border border-dashed border-gray-300">
                <p className="text-sm text-gray-600">No orders yet</p>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-gray-200">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left px-4 py-2 font-medium text-gray-600">Order ID</th>
                      <th className="text-left px-4 py-2 font-medium text-gray-600">Customer</th>
                      <th className="text-left px-4 py-2 font-medium text-gray-600">Amount</th>
                      <th className="text-left px-4 py-2 font-medium text-gray-600">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {orders.map((order) => (
                      <tr key={order._id} className="hover:bg-gray-50">
                        <td className="px-4 py-2 text-gray-900 font-mono text-xs">
                          {order._id.slice(-8)}
                        </td>
                        <td className="px-4 py-2 text-gray-700">
                          {order.customerName || order.customerEmail || "—"}
                        </td>
                        <td className="px-4 py-2 text-gray-900 font-medium">
                          {order.totalAmount != null ? `$${order.totalAmount.toFixed(2)}` : "—"}
                        </td>
                        <td className="px-4 py-2">
                          <span
                            className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                              order.status === "completed" || order.status === "delivered"
                                ? "bg-green-100 text-green-700"
                                : order.status === "cancelled"
                                ? "bg-red-100 text-red-700"
                                : order.status === "processing"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {order.status || "pending"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
