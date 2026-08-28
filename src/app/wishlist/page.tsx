"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

export default function WishlistPage() {
  const { items, removeItem } = useWishlist();
  const { addItem: addToCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white p-4">
        <div className="text-center space-y-4">
          <Heart className="w-16 h-16 text-gray-300 mx-auto" />
          <h2 className="text-2xl font-bold text-gray-800">Your Wishlist is Empty</h2>
          <p className="text-gray-600">Save items you love to your wishlist.</p>
          <Link
            href="/shop"
            className="inline-block bg-[#001B52] text-white px-6 py-3 rounded-lg hover:bg-[#D31E37] transition-colors font-semibold"
          >
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          My Wishlist ({items.length} {items.length === 1 ? "item" : "items"})
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <div
              key={item.productId}
              className="bg-white rounded-lg shadow-md overflow-hidden group"
            >
              <Link href={`/products/${item.slug}`}>
                <div className="relative">
                  <Image
                    src={item.img || "/placeholder-image.jpg"}
                    alt={item.title}
                    width={300}
                    height={400}
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => { e.currentTarget.src = "/placeholder-image.jpg"; }}
                    unoptimized
                  />
                </div>
              </Link>

              <div className="p-4">
                <Link href={`/products/${item.slug}`}>
                  <h3 className="font-semibold text-gray-800 text-sm mb-2 line-clamp-2 hover:text-[#001B52]">
                    {item.title}
                  </h3>
                </Link>
                <p className="text-lg font-bold text-[#001B52] mb-3">${item.price.toFixed(2)}</p>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      addToCart({
                        productId: item.productId,
                        title: item.title,
                        price: item.price,
                        img: item.img,
                      });
                    }}
                    className="flex-1 flex items-center justify-center gap-2 bg-[#001B52] text-white py-2 rounded-md font-medium hover:bg-[#D31E37] transition-colors text-sm"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart
                  </button>
                  <button
                    onClick={() => removeItem(item.productId)}
                    className="p-2 border border-red-200 rounded-md text-red-500 hover:bg-red-50 transition-colors"
                  >
                    <Heart className="w-4 h-4 fill-current" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
