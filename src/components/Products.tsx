// app/products/page.tsx
'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { getAllProducts, Product } from '@/data/products';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { Star, Heart, ShoppingCart } from 'lucide-react';

export default function ProductsPages() {
  const [dynamicProducts, setDynamicProducts] = useState<Product[]>([]);
  const { addItem, items } = useCart();
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    setDynamicProducts(getAllProducts());
  }, []);

  return (
    <div className="py-4 px-4 sm:px-8 max-w-8xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-2">New Edits</h2>
      <p className="text-center text-blue-600 font-semibold mb-8 cursor-pointer text-xl">View More →</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1 ">
        {dynamicProducts.map((product) => (
          <div
            key={product.id}
            className="relative border-2 border-gray-200 shadow-sm p-4 rounded-lg hover:shadow-md transition"
          >
            <Link href={`/products/${product.id}`} className="block">
              {/* Discount Badge */}
              <div className="absolute top-2 right-2 bg-pink-600 text-white text-xs font-semibold px-2 py-1 rounded">
                {product.discount}
              </div>

              {/* Image */}
              <div className="w-full h-86 relative mt-4">
                <Image
                  src={product.img}
                  alt={product.title}
                  fill
                  className="object-contain max-w-full transition-transform duration-300 hover:scale-105"
                />
              </div>

              {/* Delivery Badge */}
              <div className="mt-2 ">
                <span className="bg-blue-950 text-white text-xs font-semibold px-2 py-1 rounded">
                  Fastest Delivery
                </span>
              </div>

              {/* Title */}
              <h3 className="text-sm font-medium mt-2">{product.title}</h3>
              <p className="text-gray-600 text-xs mb-1 line-clamp-2">
                {product.description || "No description available."}
              </p>

              {/* Price */}
              <div className="mt-1 text-sm">
                <span className="line-through text-gray-500">${product.originalPrice}</span>{' '}
                <span className="text-black font-semibold">${product.price}</span>
              </div>

              {/* Stars */}
              <div className="text-orange-500 text-sm flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < 4 ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                  />
                ))}
                <span className="text-black ml-1">32</span>
              </div>

              {/* Coupon Code */}
              <p className="text-red-700 text-sm font-semibold font-poppins">
                Get It For ${product.price - 25} Code: WD25
              </p>
            </Link>

            {/* Add to Cart Button */}
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                addItem({ productId: product.id, title: product.title, price: product.price, img: product.img }, 1);
              }}
              className="mt-2 w-full bg-[#001B52] text-white py-2 rounded-md font-medium hover:bg-[#D31E37] transition-colors"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}