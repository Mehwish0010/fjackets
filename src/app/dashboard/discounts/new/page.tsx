"use client";

import DiscountForm from "@/components/DiscountForm";

export default function NewDiscountPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Create New Discount Code</h1>
      <DiscountForm />
    </div>
  );
}
