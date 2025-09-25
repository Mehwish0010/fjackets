"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Edit, Trash2, PlusCircle, AlertTriangle } from "lucide-react";

interface DiscountCode {
  _id: string;
  code: string;
  type: "percentage" | "fixed" | "free_shipping";
  value: number;
  minOrderAmount?: number;
  expirationDate?: string;
  usageLimit?: number;
  usedCount: number;
  isActive: boolean;
}

export default function AdminDiscountCodesPage() {
  const [discountCodes, setDiscountCodes] = useState<DiscountCode[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDiscountCodes();
  }, []);

  const fetchDiscountCodes = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/discounts");
      if (!res.ok) {
        throw new Error("Failed to fetch discount codes");
      }
      const data = await res.json();
      setDiscountCodes(data.data);
    } catch (err: any) {
      setError(err.message || "Failed to fetch discount codes");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteDiscount = async (id: string) => {
    if (confirm("Are you sure you want to delete this discount code?")) {
      try {
        const res = await fetch(`/api/admin/discounts/${id}`, { method: "DELETE" });
        if (!res.ok) {
          throw new Error("Failed to delete discount code");
        }
        setDiscountCodes((prev) => prev.filter((d) => d._id !== id));
      } catch (err: any) {
        setError(err.message || "Failed to delete discount code");
      }
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading discount codes...</div>;
  }

  if (error) {
    return <div className="text-center py-8 text-red-500">Error: {error}</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Discount Codes Management</h1>
      <Link href="/dashboard/discounts/new" className="bg-indigo-600 text-white px-4 py-2 rounded-md mb-4 inline-block">
        <PlusCircle className="w-5 h-5 inline mr-2" /> Add New Discount
      </Link>

      {discountCodes.length === 0 ? (
        <div className="text-center py-8 text-gray-600">
          <p className="mb-2">No discount codes found.</p>
          <p>Click "Add New Discount" to create your first discount code.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Code</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Value</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Min. Order</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Expires</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Usage Limit</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Used</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Active</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {discountCodes.map((discount) => (
                <tr key={discount._id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{discount.code}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{discount.type}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {discount.type === "percentage" ? `${discount.value}%` : `$${discount.value.toFixed(2)}`}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{discount.minOrderAmount ? `$${discount.minOrderAmount.toFixed(2)}` : "—"}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {discount.expirationDate ? new Date(discount.expirationDate).toLocaleDateString() : "Never"}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{discount.usageLimit || "Unlimited"}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{discount.usedCount}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{discount.isActive ? "Yes" : "No"}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <Link href={`/dashboard/discounts/${discount._id}`}
                      className="text-indigo-600 hover:text-indigo-900 mr-4">
                      <Edit className="w-5 h-5 inline" />
                    </Link>
                    <button
                      onClick={() => handleDeleteDiscount(discount._id)}
                      className="text-red-600 hover:text-red-900">
                      <Trash2 className="w-5 h-5 inline" />
                    </button>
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
