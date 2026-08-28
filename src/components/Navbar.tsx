"use client";
import {
  ShoppingCart,
  Heart,
  Search,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface Subcategory {
  _id: string;
  title: string;
  slug: { current: string };
}

interface Category {
  _id: string;
  title: string;
  slug: { current: string };
  subcategories: Subcategory[];
}

export default function FJacketsWebsite() {
  const { totalItems } = useCart();
  const { totalItems: wishlistCount } = useWishlist();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const [mobileSearchTerm, setMobileSearchTerm] = useState<string>("");
  const router = useRouter();

  useEffect(() => {
    fetch("/api/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data.data || []))
      .catch(() => {});
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchTerm)}`);
    }
  };

  const handleMobileSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (mobileSearchTerm.trim()) {
      router.push(`/shop?search=${encodeURIComponent(mobileSearchTerm)}`);
      setMobileMenuOpen(false);
      setMobileSearchTerm("");
    }
  };

  const toggleMobileAccordion = (key: string) => {
    setMobileAccordion(mobileAccordion === key ? null : key);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobileAccordion(null);
  };

  // Find men and women categories from API data
  const menCategory = categories.find(
    (c) => c.slug?.current?.toLowerCase() === "men"
  );
  const womenCategory = categories.find(
    (c) => c.slug?.current?.toLowerCase() === "women"
  );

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
          {/* Hamburger button - mobile only */}
          <button
            className="md:hidden p-2 -ml-2"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6 text-gray-800" />
          </button>

          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="/leftover_link.jpg"
              alt="Logo"
              width={130}
              height={20}
            />
          </Link>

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
              <Link href="/shop?categorySlug=men" className="flex items-center text-black hover:text-gray-900">
                Men <ChevronDown className="w-4 h-4 ml-1" />
              </Link>
              {openMenu === "men" && menCategory && menCategory.subcategories.length > 0 && (
                <ul className="absolute left-0 mt-4 w-64 bg-white border shadow-lg rounded-md z-50">
                  {menCategory.subcategories.map((sub) => (
                    <li key={sub._id}>
                      <Link
                        href={`/shop?subcategorySlug=${sub.slug.current}`}
                        className="block px-4 py-2 text-sm text-black hover:bg-gray-100"
                      >
                        {sub.title}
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
              <Link href="/shop?categorySlug=women" className="flex items-center text-black hover:text-gray-900">
                Women <ChevronDown className="w-4 h-4 ml-1" />
              </Link>
              {openMenu === "women" && womenCategory && womenCategory.subcategories.length > 0 && (
                <ul className="absolute left-0 mt-2 w-64 bg-white border shadow-lg rounded-md z-50">
                  {womenCategory.subcategories.map((sub) => (
                    <li key={sub._id}>
                      <Link
                        href={`/shop?subcategorySlug=${sub.slug.current}`}
                        className="block px-4 py-2 text-sm text-black hover:bg-gray-100"
                      >
                        {sub.title}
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
            <Link href="/care_and_tips" className="text-black hover:text-gray-900">
              Care & Tips
            </Link>
          </nav>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            <form onSubmit={handleSearch} className="relative border border-gray-300 p-2 rounded-lg hidden md:block">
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

            <Link href="/wishlist" className="relative">
              <Heart className="w-6 h-6 text-gray-600 cursor-pointer" />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full min-w-5 h-5 px-1 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link href="/cart" className="relative">
              <ShoppingCart className="w-6 h-6 text-gray-600 cursor-pointer" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full min-w-5 h-5 px-1 flex items-center justify-center">
                {totalItems}
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] md:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={closeMobileMenu}
          />

          {/* Slide-out panel */}
          <div className="absolute left-0 top-0 h-full w-80 max-w-[85vw] bg-white shadow-xl overflow-y-auto">
            {/* Close button */}
            <div className="flex items-center justify-between p-4 border-b">
              <span className="text-lg font-bold text-gray-900">Menu</span>
              <button
                onClick={closeMobileMenu}
                aria-label="Close menu"
                className="p-1"
              >
                <X className="w-6 h-6 text-gray-800" />
              </button>
            </div>

            {/* Mobile Search */}
            <div className="p-4 border-b">
              <form onSubmit={handleMobileSearch} className="relative">
                <input
                  type="text"
                  placeholder="Search Products"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 pr-10 text-sm outline-none"
                  value={mobileSearchTerm}
                  onChange={(e) => setMobileSearchTerm(e.target.value)}
                />
                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2">
                  <Search className="w-4 h-4 text-gray-400" />
                </button>
              </form>
            </div>

            {/* Mobile Nav Links */}
            <nav className="py-2">
              <Link
                href="/sale"
                onClick={closeMobileMenu}
                className="block px-6 py-3 text-base font-semibold text-black hover:bg-gray-100"
              >
                Sale
              </Link>

              {/* Men accordion */}
              <div>
                <div className="flex items-center justify-between px-6 py-3 hover:bg-gray-100">
                  <Link
                    href="/shop?categorySlug=men"
                    onClick={closeMobileMenu}
                    className="text-base font-semibold text-black"
                  >
                    Men
                  </Link>
                  {menCategory && menCategory.subcategories.length > 0 && (
                    <button
                      onClick={() => toggleMobileAccordion("men")}
                      className="p-1"
                      aria-label="Toggle men subcategories"
                    >
                      <ChevronDown
                        className={`w-5 h-5 text-gray-600 transition-transform ${
                          mobileAccordion === "men" ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>
                {mobileAccordion === "men" && menCategory && (
                  <div className="bg-gray-50">
                    {menCategory.subcategories.map((sub) => (
                      <Link
                        key={sub._id}
                        href={`/shop?subcategorySlug=${sub.slug.current}`}
                        onClick={closeMobileMenu}
                        className="block px-10 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        {sub.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Women accordion */}
              <div>
                <div className="flex items-center justify-between px-6 py-3 hover:bg-gray-100">
                  <Link
                    href="/shop?categorySlug=women"
                    onClick={closeMobileMenu}
                    className="text-base font-semibold text-black"
                  >
                    Women
                  </Link>
                  {womenCategory && womenCategory.subcategories.length > 0 && (
                    <button
                      onClick={() => toggleMobileAccordion("women")}
                      className="p-1"
                      aria-label="Toggle women subcategories"
                    >
                      <ChevronDown
                        className={`w-5 h-5 text-gray-600 transition-transform ${
                          mobileAccordion === "women" ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>
                {mobileAccordion === "women" && womenCategory && (
                  <div className="bg-gray-50">
                    {womenCategory.subcategories.map((sub) => (
                      <Link
                        key={sub._id}
                        href={`/shop?subcategorySlug=${sub.slug.current}`}
                        onClick={closeMobileMenu}
                        className="block px-10 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        {sub.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/new_arrivals"
                onClick={closeMobileMenu}
                className="block px-6 py-3 text-base font-semibold text-black hover:bg-gray-100"
              >
                New Arrivals
              </Link>
              <Link
                href="/best-seller"
                onClick={closeMobileMenu}
                className="block px-6 py-3 text-base font-semibold text-black hover:bg-gray-100"
              >
                Best Seller
              </Link>
              <Link
                href="/care_and_tips"
                onClick={closeMobileMenu}
                className="block px-6 py-3 text-base font-semibold text-black hover:bg-gray-100"
              >
                Care & Tips
              </Link>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
