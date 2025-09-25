"use client";

import Link from "next/link";
import { Package, ShoppingCart, Users, Settings, LogOut, LayoutDashboard, DollarSign, BarChart2, Tag, Truck } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
// import { clearToken } from "@/lib/adminAuth"; // Remove direct import
import Image from "next/image";

export default function AdminSidebar() {
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    try {
      const res = await fetch("/api/admin/logout", { method: "POST" });
      if (res.ok) {
        router.replace("/login");
      } else {
        console.error("Logout failed");
      }
    } catch (error) {
      console.error("Error during logout:", error);
    }
  };

  const navItems = [
    { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/dashboard/users", icon: Users, label: "Users" },
    { href: "/dashboard/products", icon: Package, label: "Inventory Management" },
    { href: "/dashboard/orders", icon: ShoppingCart, label: "Order Tracking" },
    { href: "/dashboard/sales", icon: DollarSign, label: "Sales" },
    { href: "/dashboard/reports", icon: BarChart2, label: "Reports" },
    { href: "/dashboard/discounts", icon: Tag, label: "Discount Codes" },
    { href: "/dashboard/settings", icon: Settings, label: "Settings" },
  ];

  return (
    <aside className="w-64 bg-[#001B52] text-white flex flex-col p-4 shadow-lg">
      <div className="flex items-center justify-center mb-8 h-16">
        <Image src="/leftover_link.jpg" alt="Admin Logo" width={120} height={20} />
      </div>
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center space-x-3 p-3 rounded-lg transition-colors
                ${isActive ? "bg-[#D31E37] text-white shadow-md" : "hover:bg-gray-700"}`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium text-sm">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto pt-4 border-t border-gray-700">
        <button
          onClick={handleLogout}
          className="flex items-center space-x-3 p-3 w-full rounded-lg text-red-300 hover:bg-red-700 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium text-sm">Logout</span>
        </button>
      </div>
    </aside>
  );
}
