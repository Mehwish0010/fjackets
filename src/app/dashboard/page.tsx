"use client";

import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const salesData = [
  { month: "Jan", sales: 120 },
  { month: "Feb", sales: 200 },
  { month: "Mar", sales: 150 },
  { month: "Apr", sales: 250 },
];

export default function DashboardPage() {
  const [admin, setAdmin] = useState<string | null>(null);

  useEffect(() => {
    // Later: fetch real admin info from session or API
    setAdmin("Admin");
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-5xl space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2">Jackets Dashboard</h1>
          <p className="text-lg text-gray-600">
            Welcome{admin ? `, ${admin}` : ""}! Manage your jackets business with ease.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-gray-50 rounded-lg shadow p-4 text-center">
            <p className="text-gray-600">Total Jackets</p>
            <h2 className="text-2xl font-bold">150</h2>
          </div>
          <div className="bg-gray-50 rounded-lg shadow p-4 text-center">
            <p className="text-gray-600">Orders</p>
            <h2 className="text-2xl font-bold">320</h2>
          </div>
          <div className="bg-gray-50 rounded-lg shadow p-4 text-center">
            <p className="text-gray-600">Customers</p>
            <h2 className="text-2xl font-bold">85</h2>
          </div>
          <div className="bg-gray-50 rounded-lg shadow p-4 text-center">
            <p className="text-gray-600">Revenue</p>
            <h2 className="text-2xl font-bold">$12,400</h2>
          </div>
        </div>

        {/* Sales Chart */}
        <div className="bg-gray-50 rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Monthly Sales</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="sales" fill="#2563eb" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <a
            href="/companies"
            className="block bg-blue-600 text-white rounded-lg p-6 text-center hover:bg-blue-700 transition"
          >
            Manage Companies
          </a>
          <a
            href="/currencies"
            className="block bg-green-600 text-white rounded-lg p-6 text-center hover:bg-green-700 transition"
          >
            Manage Currencies
          </a>
        </div>

        {/* Logout */}
        <div className="flex justify-center">
          <form
            action="/api/admin/logout"
            method="POST"
            onSubmit={() => {
              document.cookie =
                "admin_session=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
            }}
          >
            <button
              type="submit"
              className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600 transition"
            >
              Logout
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
