"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import DiscountForm from "@/components/DiscountForm";
import { AlertTriangle } from "lucide-react";

interface DiscountCode {
  _id?: string;
  code: string;
  type: "percentage" | "fixed" | "free_shipping";
  value: number;
  minOrderAmount?: number;
  expirationDate?: string;
  usageLimit?: number;
  usedCount?: number;
  isActive: boolean;
}

export default function EditDiscountPage() {
  const { id } = useParams();
  const [initialData, setInitialData] = useState<DiscountCode | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      const fetchDiscount = async () => {
        try {
          const res = await fetch(`/api/admin/discounts/${id}`);
          if (!res.ok) {
            throw new Error("Failed to fetch discount code");
          }
          const data = await res.json();
          setInitialData(data.data);
        } catch (err: any) {
          setError(err.message || "Failed to fetch discount code");
        } finally {
          setLoading(false);
        }
      };
      fetchDiscount();
    }
  }, [id]);

  if (loading) {
    return <div className="text-center py-8">Loading discount code...</div>;
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-100 p-4 text-red-700 flex items-center gap-2">
        <AlertTriangle className="h-5 w-5" />
        <span className="font-medium">Error: {error}</span>
      </div>
    );
  }

  if (!initialData) {
    return <div className="text-center py-8 text-gray-600">Discount code not found.</div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Edit Discount Code</h1>
      <DiscountForm initialData={initialData} />
    </div>
  );
}
