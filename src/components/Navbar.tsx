"use client";
import {
  ShoppingCart,
  Heart,
  Search,
  ChevronDown,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function FJacketsWebsite() {
  const { totalItems } = useCart();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchTerm)}`);
    }
  };

  // ✅ Each sub–category now has a numeric ID
  const subLinks = {
    men: [
      { id: 101, name: "Mens Black Leather Jackets", slug: "mens-black-leather-jackets" },
      { id: 102, name: "Mens Brown Leather Jackets" },
      { id: 103, name: "Mens Hooded Leather Jackets" },
      { id: 104, name: "Mens Biker Style Leather Jackets" },
      { id: 105, name: "Mens Bomber Leather Jackets" },
      { id: 106, name: "Mens Leather Blazers" },
      { id: 107, name: "Mens Leather Coat" },
      { id: 108, name: "Mens Shearling Leather Coat" },
      { id: 109, name: "Mens Suede Jackets" },
      { id: 110, name: "Mens Tall Leather Jackets" },
    ],
    women: [
      { id: 201, name: "Womens Black Leather Jackets" },
      { id: 202, name: "Womens Brown Leather Jackets" },
      { id: 203, name: "Womens Hooded Leather Jackets" },
      { id: 204, name: "Womens Biker Style Leather Jackets" },
      { id: 205, name: "Womens Leather Coats" },
      { id: 206, name: "Women Leather Blazers" },
      { id: 207, name: "Womens Petite Jackets" },
      { id: 208, name: "Womens Shearling Jackets" },
      { id: 209, name: "Womens Suede Jackets" },
      { id: 210, name: "Women Tall Jackets" },
    ],
  };

  return (
    <div className="bg-gray-200">
      {/* Top Banner */}
      <div className="bg-gray-100 text-center py-2 font-semibold text-sm">
        Free Shipping + Free Return & Exchange
      </div>

      {/* Promotional Banner */}
      <div className="bg-red-700 text-white text-center py-1 text-md font-medium">
        <span className="font-bold">Prime Sale!</span> $30 OFF + Free Shipping,
        code: <span className="font-bold">PRIME30</span>
      </div>

      {/* Header */}
      <header className="bg-gray-100 border-b border-gray-200 px-4 py-5 relative z-50">
        <div className="max-w-8xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Image
              src="/leftover_link.jpg"
              alt=" Logo"
              width={130}
              height={20}
            />
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8 text-md ml-10 text-black font-semibold">
            <Link href="/sale" className="text-black hover:text-gray-900">
              Sale
            </Link>

            {/* MEN with dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("men")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button className="flex items-center text-black hover:text-gray-900">
                Men <ChevronDown className="w-4 h-4 ml-1" />
              </button>
              {openMenu === "men" && (
                <ul className="absolute left-0 mt-4 w-58 bg-white border shadow-lg rounded-md z-50">
              
              {subLinks.men.map((sub) => (
  <li key={sub.id}>
    <Link
      href={`/men/${encodeURIComponent(
        sub.name.toLowerCase().replace(/\s+/g, "-")
      )}`}
      className="block px-4 py-2 text-sm text-black hover:bg-gray-100"
    >
      {sub.name}
    </Link>
  </li>
))}


                </ul>
              )}
            </div>

            {/* WOMEN with dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("women")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button className="flex items-center text-black hover:text-gray-900">
                Women <ChevronDown className="w-4 h-4 ml-1" />
              </button>
              {openMenu === "women" && (
                <ul className="absolute left-0 mt-2 w-58 bg-white border shadow-lg rounded-md z-50">
                  {subLinks.women.map((sub) => (
                    <li key={sub.id}>
                      <Link
                        href={`/women/${sub.id}`} // ✅ use numeric id
                        className="block px-4 py-2 text-sm text-black hover:bg-gray-100"
                      >
                        {sub.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <Link href="/new_arrivals" className="text-black hover:text-gray-900">
              New Arrivals
            </Link>
            <Link href="/best-seller" className="text-black hover:text-gray-900">
              Best Seller
            </Link>
            <Link href="/sale" className="text-black hover:text-gray-900">
          Sale
            </Link>
            <Link href="/care_and_tips" className="text-black hover:text-gray-900">
              Care & Tips
            </Link>
            
          </nav>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            <form onSubmit={handleSearch} className="relative border border-gray-300 p-2 rounded-lg">
              <input
                type="text"
                placeholder="Search Products"
                className="w-70 pr-10 text-sm font-medium outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button type="submit" className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <Search className="w-4 h-4 text-gray-400" />
              </button>
            </form>

            <Heart className="w-6 h-6 text-gray-600 cursor-pointer" />
            <Link href="/cart" className="relative">
              <ShoppingCart className="w-6 h-6 text-gray-600 cursor-pointer" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full min-w-5 h-5 px-1 flex items-center justify-center">
                {totalItems}
              </span>
            </Link>
          </div>
        </div>
      </header>
    </div>
  );
}
