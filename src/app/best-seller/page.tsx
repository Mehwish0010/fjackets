"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

interface Product {
  _id: string;
  name: string;
  slug: { current: string };
  image: { asset: { url: string } };
  price: number;
  originalPrice?: number;
  discount?: string;
}

export default function BestSellerPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products?bestSeller=true");
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setProducts(data.data.products);
      } catch (err) {
        console.error("Error fetching best sellers:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return <p className="p-6 text-center text-gray-600">Loading best sellers...</p>;
  }

  if (!products.length) {
    return <p className="p-6 text-red-600 text-center">No best seller products found.</p>;
  }

  return (
    <div className="bg-white">
      {/* Promo Bar */}
      <section className="w-full">
        <div className="bg-[#001B52] text-white flex flex-wrap items-center justify-center text-center font-semibold text-lg py-3 px-4">
          <span className="mr-6">LIMITED TIME SPECIAL</span>
          <span className="bg-[#D31E37] px-4 py-1 font-bold text-white text-xl">UPTO 47% OFF</span>
          <span className="ml-6">EXTRA $25 OFF + FREE SHIPPING, CODE: <span className="font-bold">WD25</span></span>
        </div>
      </section>

      {/* Page Title */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <h1 className="text-3xl text-center font-extrabold text-gray-800">Best Sellers</h1>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4 pb-12">
        {products.map((prod) => {
          const imgUrl = prod.image?.asset?.url || "/placeholder-image.jpg";
          return (
            <Link
              key={prod._id}
              href={`/products/${prod.slug.current}`}
              className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <div className="relative">
                <Image
                  src={imgUrl}
                  alt={prod.name}
                  width={300}
                  height={400}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {prod.discount && (
                  <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
                    {prod.discount}
                  </div>
                )}
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleItem({
                      productId: prod._id,
                      title: prod.name,
                      price: prod.price,
                      img: imgUrl,
                      slug: prod.slug.current,
                    });
                  }}
                  className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-md hover:scale-110 transition-transform"
                >
                  <Heart className={`w-4 h-4 ${isInWishlist(prod._id) ? "text-red-500 fill-current" : "text-gray-600"}`} />
                </button>
              </div>

              <div className="p-4">
                <h3 className="font-semibold text-gray-800 text-sm mb-2 line-clamp-2 group-hover:text-[#001B52]">
                  {prod.name}
                </h3>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg font-bold text-[#001B52]">${prod.price.toFixed(2)}</span>
                  {prod.originalPrice && prod.originalPrice > prod.price && (
                    <span className="text-sm text-gray-500 line-through">${prod.originalPrice.toFixed(2)}</span>
                  )}
                </div>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < 4 ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
                  ))}
                </div>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    addItem({ productId: prod._id, title: prod.name, price: prod.price, img: imgUrl }, 1);
                  }}
                  className="w-full bg-[#001B52] text-white py-2 rounded-md font-medium hover:bg-[#D31E37] transition-colors"
                >
                  Add to Cart
                </button>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
