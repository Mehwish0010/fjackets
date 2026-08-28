"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle } from "lucide-react";

interface DiscountFormProps {
  initialData?: DiscountCode; // For editing existing discount codes
}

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

export default function DiscountForm({ initialData }: DiscountFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState<Partial<DiscountCode>>(
    initialData || {
      code: "",
      type: "percentage",
      value: 0,
      minOrderAmount: undefined,
      expirationDate: undefined,
      usageLimit: undefined,
      isActive: true,
    }
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const payload = {
        ...formData,
        value: Number(formData.value),
        minOrderAmount: formData.minOrderAmount ? Number(formData.minOrderAmount) : undefined,
        usageLimit: formData.usageLimit ? Number(formData.usageLimit) : undefined,
        // Sanity requires specific date format for datetime type
        expirationDate: formData.expirationDate ? new Date(formData.expirationDate).toISOString() : undefined,
      };

      let res;
      if (initialData?._id) {
        // Update existing discount
        res = await fetch(`/api/admin/discounts/${initialData._id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        // Create new discount
        res = await fetch("/api/admin/discounts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to save discount code");
      }

      router.push("/dashboard/discounts");
    } catch (err: any) {
      console.error("Error saving discount code:", err);
      setError(err.message || "Failed to save discount code");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow-md">
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-100 p-4 text-red-700 flex items-center gap-2">
          <AlertTriangle className="h-5 w-5" />
          <span className="font-medium">Error: {error}</span>
        </div>
      )}

      <div>
        <label htmlFor="code" className="block text-sm font-medium text-gray-700">Discount Code</label>
        <input
          type="text"
          id="code"
          name="code"
          value={formData.code || ""}
          onChange={handleChange}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 uppercase focus:ring-[#001B52] focus:border-[#001B52]"
          required
        />
      </div>

      <div>
        <label htmlFor="type" className="block text-sm font-medium text-gray-700">Discount Type</label>
        <select
          id="type"
          name="type"
          value={formData.type || "percentage"}
          onChange={handleChange}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#001B52] focus:border-[#001B52]"
          required
        >
          <option value="percentage">Percentage</option>
          <option value="fixed">Fixed Amount</option>
          <option value="free_shipping">Free Shipping</option>
        </select>
      </div>

      <div>
        <label htmlFor="value" className="block text-sm font-medium text-gray-700">Discount Value</label>
        <input
          type="number"
          id="value"
          name="value"
          value={formData.value || 0}
          onChange={handleChange}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#001B52] focus:border-[#001B52]"
          required
          min="0"
          step="0.01"
        />
      </div>

      <div>
        <label htmlFor="minOrderAmount" className="block text-sm font-medium text-gray-700">Minimum Order Amount (optional)</label>
        <input
          type="number"
          id="minOrderAmount"
          name="minOrderAmount"
          value={formData.minOrderAmount || ""}
          onChange={handleChange}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#001B52] focus:border-[#001B52]"
          min="0"
          step="0.01"
        />
      </div>

      <div>
        <label htmlFor="expirationDate" className="block text-sm font-medium text-gray-700">Expiration Date (optional)</label>
        <input
          type="datetime-local"
          id="expirationDate"
          name="expirationDate"
          value={formData.expirationDate ? formData.expirationDate.substring(0, 16) : ""} // Format for datetime-local input
          onChange={handleChange}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#001B52] focus:border-[#001B52]"
        />
      </div>

      <div>
        <label htmlFor="usageLimit" className="block text-sm font-medium text-gray-700">Usage Limit (optional)</label>
        <input
          type="number"
          id="usageLimit"
          name="usageLimit"
          value={formData.usageLimit || ""}
          onChange={handleChange}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#001B52] focus:border-[#001B52]"
          min="0"
          step="1"
        />
      </div>

      <div className="flex items-center">
        <input
          type="checkbox"
          id="isActive"
          name="isActive"
          checked={formData.isActive || false}
          onChange={(e) => setFormData((prev) => ({ ...prev, isActive: e.target.checked }))}
          className="h-4 w-4 text-[#001B52] border-gray-300 rounded focus:ring-[#001B52]"
        />
        <label htmlFor="isActive" className="ml-2 block text-sm text-gray-900">Is Active</label>
      </div>

      <div>
        <button
          type="submit"
          disabled={loading}
          className="w-full inline-flex justify-center py-3 px-4 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-[#001B52] hover:bg-[#D31E37] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#001B52] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Saving..." : (initialData ? "Save Changes" : "Create Discount")}
        </button>
      </div>
    </form>
  );
}
