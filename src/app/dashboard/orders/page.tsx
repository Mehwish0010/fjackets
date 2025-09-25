"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Eye, Edit, Truck, Package, AlertTriangle } from "lucide-react";

interface Order {
  _id: string;
  customerName: string;
  customerEmail: string;
  totalAmount: number;
  orderDate: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  paymentStatus: "pending" | "paid" | "refunded";
  shippingAddress: {
    address: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  items: Array<{
    productId: string;
    name: string;
    quantity: number;
    price: number;
    size?: string;
  }>;
  trackingNumber?: string; // Optional: Can be null if not shipped yet
  carrier?: string; // Optional
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    setError(null);
    try {
      // This will be replaced with an actual API call to /api/admin/orders
      // For now, using placeholder data
      await new Promise(resolve => setTimeout(resolve, 500));
      setOrders([
        {
          _id: "order_1",
          customerName: "John Doe",
          customerEmail: "john.doe@example.com",
          totalAmount: 120.00,
          orderDate: new Date().toISOString(),
          status: "processing",
          paymentStatus: "paid",
          shippingAddress: {
            address: "123 Main St",
            city: "Anytown",
            state: "CA",
            zip: "90210",
            country: "USA",
          },
          items: [{ productId: "prod_1", name: "Leather Jacket", quantity: 1, price: 120, size: "M" }],
          trackingNumber: "TRK123456789",
          carrier: "FedEx",
        },
        {
          _id: "order_2",
          customerName: "Jane Smith",
          customerEmail: "jane.smith@example.com",
          totalAmount: 250.50,
          orderDate: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
          status: "shipped",
          paymentStatus: "paid",
          shippingAddress: {
            address: "456 Oak Ave",
            city: "Otherville",
            state: "NY",
            zip: "10001",
            country: "USA",
          },
          items: [
            { productId: "prod_2", name: "Biker Jacket", quantity: 1, price: 150, size: "L" },
            { productId: "prod_3", name: "Winter Coat", quantity: 1, price: 100.50, size: "S" },
          ],
          trackingNumber: "TRK987654321",
          carrier: "UPS",
        },
        {
          _id: "order_3",
          customerName: "Alice Johnson",
          customerEmail: "alice.j@example.com",
          totalAmount: 75.00,
          orderDate: new Date(Date.now() - (2 * 86400000)).toISOString(), // 2 days ago
          status: "pending",
          paymentStatus: "pending",
          shippingAddress: {
            address: "789 Pine Ln",
            city: "Smalltown",
            state: "TX",
            zip: "73301",
            country: "USA",
          },
          items: [{ productId: "prod_4", name: "Denim Jacket", quantity: 1, price: 75, size: "M" }],
          // No tracking number yet
        },
      ]);
      setLoading(false);
    };
    fetchOrders();
  }, []);

  if (loading) {
    return <div className="text-center py-8">Loading orders...</div>;
  }

  if (error) {
    return <div className="text-center py-8 text-red-500">Error: {error}</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Order Tracking</h1>

      {orders.length === 0 ? (
        <div className="text-center py-8 text-gray-600">
          <p className="mb-2">No orders found.</p>
          <p>Customer orders will appear here once placed.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payment</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tracking</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {orders.map((order) => (
                <tr key={order._id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order._id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.customerName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${order.totalAmount.toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.status}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.paymentStatus}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {order.trackingNumber ? (
                      <span className="flex items-center">
                        <Truck className="w-4 h-4 mr-1 text-gray-400" /> {order.trackingNumber} ({order.carrier})
                      </span>
                    ) : (
                      "N/A"
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <Link href={`/dashboard/orders/${order._id}`}
                      className="text-indigo-600 hover:text-indigo-900 mr-4">
                      <Eye className="w-5 h-5 inline" /> View
                    </Link>
                    {/* Add more actions like Edit status, etc. */}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
