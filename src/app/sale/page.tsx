"use client";
import { products } from "@/data/products";
import Image from "next/image";
import Link from "next/link";
import { Heart, Star } from "lucide-react";

export default function SalePage() {
  // Filter all products that have "sale" in their category
  const saleProducts = products.filter((p) =>
    p.category.includes("sale")
  );

  if (!saleProducts.length) {
    return (
      <p className="p-6 text-red-600 text-center">
        No sale products found.
      </p>
    );
  }

  return (
    <div className="bg-white">
      {/* Top Banner */}
      <div className="bg-gray-100 text-center py-2 font-semibold text-sm">
        Free Shipping + Free Return & Exchange
      </div>

      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-5">
        <div className="max-w-8xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Image
              src="/fjackets-d-logo.webp"
              alt="F Jackets Logo"
              width={120}
              height={60}
            />
          </div>
          <div className="flex items-center space-x-4">
            <Link
              href="/shop"
              className="text-gray-600 hover:text-gray-900 font-semibold"
            >
              Shop All
            </Link>
          </div>
        </div>
      </header>

      {/* Promo Bar */}
      <section className="w-full">
        <div className="bg-[#001B52] text-white flex flex-wrap items-center justify-center text-center font-semibold text-lg py-3 px-4">
          <span className="mr-6">LIMITED TIME SPECIAL</span>
          <span className="bg-[#D31E37] px-4 py-1 font-bold text-white text-xl">
            UPTO 47% OFF
          </span>
          <span className="ml-6">
            EXTRA $25 OFF + FREE SHIPPING, CODE:{" "}
            <span className="font-bold">WD25</span>
          </span>
        </div>
      </section>

      {/* Page Title */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <h1 className="text-3xl text-center font-extrabold text-gray-800">
          Sale Products
        </h1>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4 pb-12">
        {saleProducts.map((prod) => (
          <Link
            key={prod.id}
            href={`/products/${prod.id}`}
            className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
          >
            <div className="relative">
              <Image
                src={prod.img}
                alt={prod.title}
                width={300}
                height={400}
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
                {prod.discount}
              </div>
              <div className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-md">
                <Heart
                  className="w-4 h-4 text-gray-600"
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            </div>

            <div className="p-4">
              <h3 className="font-semibold text-gray-800 text-sm mb-2 line-clamp-2 group-hover:text-[#001B52]">
                {prod.title}
              </h3>

              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg font-bold text-[#001B52]">
                  ${prod.price}
                </span>
                <span className="text-sm text-gray-500 line-through">
                  ${prod.originalPrice}
                </span>
              </div>

              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < 4 ? "text-yellow-400 fill-current" : "text-gray-300"
                    }`}
                  />
                ))}
                <span className="text-sm text-gray-600 ml-1">(4.5)</span>
              </div>
            </div>
          </Link>
        ))}

        {saleProducts.length === 0 && (
          <div className="col-span-full text-center py-12">
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              No products found
            </h3>
            <p className="text-gray-500">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
